"""Build a conservative pedestrian-routing preview from a pinned OpenStreetMap snapshot.

OSM node IDs, not proximity, decide connections. Suspicious or unknown access
conditions are omitted rather than encoded as permission. Not an access survey.
"""
import argparse, gzip, hashlib, json, math
from pathlib import Path
import osmium

PILOTS={
    'janiuay': {
        'source':'https://api.openstreetmap.org/api/0.6/map?bbox=122.490,10.939,122.514,10.960',
        'sha':'d9e27810630f68dc4fb58cf4bc7875a58db82e1010e9800041c78437521bf46b',
        'date':'2026-12-06T20:24Z','bounds':(122.492,10.940,122.512,10.959),'name':'Central Janiuay, Iloilo',
    },
    'bontoc': {
        'source':'https://api.openstreetmap.org/api/0.6/map?bbox=120.966,17.077,120.988,17.098',
        'sha':'4df9f3634a1c1a0e7f9c8019f68915e103b62efcea8a6e817640fc5feb174d32',
        'date':'2026-12-06T20:24Z','bounds':(120.969,17.080,120.985,17.095),'name':'Central Bontoc, Mountain Province',
    },
    'talakag': {
        'source':'https://api.openstreetmap.org/api/0.6/map?bbox=124.587,8.219,124.615,8.244',
        'sha':'29e0250437dcc2b06f4f2e1051b1ba1c2bcbacd625b37b4efcc1a4b5da0ed020',
        'date':'2026-12-06T20:24Z','bounds':(124.590,8.222,124.612,8.241),'name':'Central Talakag, Bukidnon',
    },
}
EXPLICIT={'yes','designated'}
DEFAULT={'residential','living_street','pedestrian','footway','steps','unclassified'}
PROFILE='walk'
R=6371008.8
def distance(a,b):
    x,y=map(math.radians,a[:2]); X,Y=map(math.radians,b[:2])
    return R*2*math.asin(min(1,math.sqrt(math.sin((Y-y)/2)**2+math.cos(y)*math.cos(Y)*math.sin((X-x)/2)**2)))
def conditional(t):
    return any(k.endswith(':conditional') or k in ('opening_hours','access:seasonal','access:lanes','foot:lanes') for k in t)
def blocked(t):
    return conditional(t) or t.get('foot','') not in ('',*EXPLICIT) or t.get('access','') not in ('','yes','designated') or t.get('locked') not in (None,'no') or t.get('barrier','') not in ('','kerb','bollard') or t.get('ford') not in (None,'no') or t.get('highway')=='ford' or t.get('crossing') in ('no','unmarked')
def build(source,dest,key):
    pilot=PILOTS[key]
    w,s,e,n=pilot['bounds']
    def inside(p): return w<=p[0]<=e and s<=p[1]<=n
    with source.open('rb') as f:
        if hashlib.file_digest(f,'sha256').hexdigest()!=pilot['sha']: raise ValueError('Wrong source snapshot')
    blockers=set(); nodes={}; pending=[]; excluded=set(); restricted_ways=set()
    for item in osmium.FileProcessor(str(source)).with_locations('flex_mem').with_filter(osmium.filter.EmptyTagFilter()):
        t=dict(item.tags)
        if item.is_node():
            if (t and item.location.valid() and inside((item.location.lon,item.location.lat)) and blocked(t)): blockers.add(item.id)
        elif item.is_way():
            kind=t.get('highway',''); access=t.get('foot','')
            if kind not in DEFAULT and not (access in EXPLICIT and kind in ('path','track','service','tertiary','secondary','primary','cycleway','residential')): continue
            if blocked(t) or t.get('area') not in (None,'no') or t.get('route') or t.get('construction') or t.get('proposed') or t.get('smoothness')=='impassable' or t.get('informal')=='yes': continue
            direction=t.get('oneway:foot','')
            if direction not in ('','yes','no','-1'): continue
            # General vehicle oneway is not a walking rule on ordinary roads.
            # Explicit oneway on pedestrian way types is treated conservatively.
            if not direction and kind in ('footway','path','steps','pedestrian'):
                direction=t.get('oneway','')
                if direction not in ('','yes','no','-1'): continue
            seq=[(p.ref,p.location.lon,p.location.lat) if p.location.valid() and inside((p.location.lon,p.location.lat)) else None for p in item.nodes]
            if not any(a and b for a,b in zip(seq,seq[1:])): continue
            if t.get('name','').casefold()=='private road': continue
            for a,b in zip(seq,seq[1:]):
                if not a or not b or a[0]==b[0]: continue
                if direction!='-1': pending.append((a,b,item.id,t.get('name','')[:100],kind))
                if direction!='yes': pending.append((b,a,item.id,t.get('name','')[:100],kind))
        elif item.is_relation() and t.get('type')=='restriction':
            # Vehicle-only restrictions don't constrain pedestrians. For any
            # explicit foot restriction, block the uncertain transition area.
            if not any(k.startswith('restriction:foot') for k in t):
                continue
            for m in item.members:
                if m.role=='via' and m.type=='n': excluded.add(m.ref)
                if m.role=='via' and m.type=='w': restricted_ways.add(m.ref)
    edges=[]; seen=set()
    for a,b,way,name,kind in pending:
        u,x,y=a;v,X,Y=b
        if u in blockers or v in blockers or u in excluded or v in excluded or way in restricted_ways: continue
        meters=round(distance((x,y),(X,Y))*10)
        ident=(u,v,way)
        if not meters or ident in seen: continue
        seen.add(ident)
        nodes[u]=[round(x,7),round(y,7)];nodes[v]=[round(X,7),round(Y,7)]
        edges.append([u,v,way,name,kind,meters])
    data={'schema':1,'profile':PROFILE,'bounds':pilot['bounds'],'name':pilot['name'],'source':pilot['source'],'sourceDate':pilot['date'],'sourceSha256':pilot['sha'],'nodes':[[k,*v] for k,v in sorted(nodes.items())],'edges':sorted(edges)}
    if len(edges)<100: raise ValueError('Missing graph')
    raw=json.dumps(data,ensure_ascii=False,separators=(',',':')).encode()
    dest.parent.mkdir(parents=True,exist_ok=True)
    dest.write_bytes(gzip.compress(raw,mtime=0))
    meta={k:data[k] for k in ('name','bounds','source','sourceDate','sourceSha256')}
    meta.update(bytes=dest.stat().st_size,decodedBytes=len(raw),sha256=hashlib.sha256(dest.read_bytes()).hexdigest(),nodes=len(nodes),edges=len(edges))
    dest.with_name(dest.stem+'-manifest.json').write_text(json.dumps(meta,indent=2)+'\n')
    print(len(nodes),'nodes',len(edges),'directed edges',len(raw),'bytes decoded',dest.stat().st_size,'bundled bytes',hashlib.sha256(dest.read_bytes()).hexdigest())
if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('source',type=Path);p.add_argument('output',type=Path)
    p.add_argument('--pilot',choices=PILOTS,default='janiuay');a=p.parse_args();build(a.source,a.output,a.pilot)
