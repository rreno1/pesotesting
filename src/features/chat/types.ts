import type {Position} from '../../core/location/types';
import type {Reference} from '../library/references';
export type Message={role:'user'|'assistant';text:string;position?:Position;references?:Reference[];tool?:boolean};
