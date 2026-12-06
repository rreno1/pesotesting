import treaty from './data/ph-id-eez.json';
export const maritimeLines=[{id:treaty.id,path:treaty.coordinates.map(([lon,lat],i)=>(i?'L':'M')+lon+' '+(-lat)).join(' ')}];
