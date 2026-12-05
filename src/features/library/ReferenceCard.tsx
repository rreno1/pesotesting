import {ExternalLink} from 'lucide-react';
import type {Reference} from './references';
export function ReferenceCard({item:r}:{item:Reference}){return <article className="resource-card"><div className="resource-meta">{r.publisher} · ONLINE</div><h3>{r.title}</h3><p>{r.description}</p><a href={r.url} target="_blank" rel="noopener noreferrer">Open official source <ExternalLink size={14}/></a></article>}
