const files=import.meta.glob('./data/*.pack',{eager:true,import:'default',query:'?url'}) as Record<string,string>;
export async function unpack<T>(prefix:string):Promise<T>{
 const urls=Object.keys(files).filter(k=>k.startsWith('./data/'+prefix+'-')).sort().map(k=>files[k]);
 if(!urls.length)throw Error('Map data not bundled');
 const parts=await Promise.all(urls.map(async url=>{
  const reply=await fetch(url);
  if(!reply.ok)throw Error('Bundled map data is unavailable');
  return reply.arrayBuffer();
 }));
 return await new Response(new Blob(parts).stream().pipeThrough(new DecompressionStream('gzip'))).json() as T;
}
