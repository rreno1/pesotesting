import type {Position} from '../../core/location/types';
import type {Polygon} from 'geojson';
// The misplaced Marangog label is near Hilongos town proper, not the inland barangay.
// This correction targets only that name in the documented erroneous area. Other features and maritime boundaries are unchanged.
export const incorrectMarangogArea:Polygon={type:'Polygon',coordinates:[[[124.73,10.35],[124.77,10.35],[124.77,10.40],[124.73,10.40],[124.73,10.35]]]};
export function isMisplacedMarangog(name:string,p:Position){return /^marangog(?:\s*,|\s*$)/i.test(name.trim())&&p.lon>124.73&&p.lon<124.77&&p.lat>10.35&&p.lat<10.40}
