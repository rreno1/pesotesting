"""Use the pinned raw OSM extract to audit pedestrian graph edges and route fixtures."""
import gzip, hashlib, json, math, sys, xml.etree.ElementTree as ET
from collections import defaultdict, deque
from pathlib import Path

source, pack, fixtures = map(Path, sys.argv[1:4])
data = json.loads(gzip.decompress(pack.read_bytes()))
assert hashlib.sha256(source.read_bytes()).hexdigest() == data['sourceSha256']
root = ET.parse(source).getroot()
def tags(item): return {v.get('k'):v.get('v') for v in item.findall('tag')}
coords = {int(n.get('id')):(float(n.get('lon')),float(n.get('lat'))) for n in root.findall('node')}
positions = {k:(x,y) for k,x,y in data['nodes']}
ways = {int(w.get('id')): (tags(w), [int(n.get('ref')) for n in w.findall('nd')]) for w in root.findall('way')}
assert all(coords[k] == at for k,at in positions.items())
undirected=defaultdict(set)
for u,v,w,name,kind,dm in data['edges']:
    t,seq=ways[w]
    assert any((a,b) in ((u,v),(v,u)) for a,b in zip(seq,seq[1:])),(u,v,w)
    assert t['highway']==kind and t.get('name','')[:100]==name
    assert not any(k.endswith(':conditional') for k in t)
    assert t.get('access','') in ('','yes','designated') and t.get('foot','') in ('','yes','designated')
    one=t.get('oneway:foot') or (t.get('oneway') if kind in ('footway','path','steps','pedestrian') else '')
    if one=='yes': assert (u,v) in zip(seq,seq[1:])
    if one=='-1': assert (v,u) in zip(seq,seq[1:])
    undirected[u].add(v);undirected[v].add(u)
components=[]
todo=set(positions)
while todo:
    origin=min(todo);todo.remove(origin);q=deque([origin]);size=0
    while q:
        u=q.popleft();size+=1
        linked=undirected[u]&todo;todo.difference_update(linked);q.extend(linked)
    components.append(size)
def distance(a,b):
    x,y=map(math.radians,a);xx,yy=map(math.radians,b)
    return 6371008.8*2*math.asin(math.hypot(math.sin((yy-y)/2),math.sqrt(math.cos(y)*math.cos(yy))*math.sin((xx-x)/2)))
def shortest(a,b):
    d={a:0}
    for _ in positions:
        before=d.copy()
        for u,v,_,_,_,dm in data['edges']:
            if d.get(u,10**15)+dm < d.get(v,10**15):d[v]=d[u]+dm
        if d==before:break
    return d.get(b)
cases=json.loads(fixtures.read_text())
for case in cases:
    a,b=[min(positions,key=lambda k:distance(case[label],positions[k])) for label in ('start','end')]
    assert (a,b)==(case['startId'],case['endId'])
    assert all(distance(case[label],positions[k])<35 for label,k in [('start',a),('end',b)])
    assert shortest(a,b)==round(10*case['meters'])
if len(sys.argv)>4:
    gap=json.loads(Path(sys.argv[4]).read_text())
    a,b=[min(positions,key=lambda k:distance(gap[label],positions[k])) for label in ('start','end')]
    assert (a,b)==(gap['startId'],gap['endId'])
    assert all(distance(gap[label],positions[k])<35 for label,k in [('start',a),('end',b)])
    assert shortest(a,b) is None
else:
    assert shortest(cases[0]['startId'],cases[1]['endId']) is None
print(json.dumps({'verifiedSourceNodes':len(positions),'verifiedDirectedEdges':len(data['edges']),
 'weakComponentCount':len(components),'largestWeakComponent':max(components),'testedMeters':[x['meters'] for x in cases],
 'documentedDisconnectedCase':True}))
