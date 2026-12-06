// Decimal degrees only, explicitly latitude then longitude (WGS84).
export function parseCoordinate(value:string):[number,number]|undefined{
 const m=value.trim().match(/^([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))$/);
 if(!m)return;
 const lat=Number(m[1]),lon=Number(m[2]);
 if(!Number.isFinite(lat)||!Number.isFinite(lon)||Math.abs(lat)>90||Math.abs(lon)>180)return;
 return [lat,lon];
}
