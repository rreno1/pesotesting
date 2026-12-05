import type {Polygon,MultiPolygon} from 'geojson';
export type XY=[number,number];
export type Bounds=[number,number,number,number];
export function ringRelation(point:XY,ring:number[][]):0|1|2;
export function polygonContains(point:XY,polygon:number[][][]):boolean;
export function contains(point:XY,geometry:Polygon|MultiPolygon):boolean;
export function boundingBox(geometry:Polygon|MultiPolygon):Bounds;
export function interiorPoint(geometry:Polygon|MultiPolygon):XY|null;
