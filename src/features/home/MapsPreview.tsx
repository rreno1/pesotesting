import {ArrowUpRight, Map} from 'lucide-react';
import './home.css';

export function MapsPreview() {
  return <main className="module maps-preview" aria-labelledby="maps-preview-title">
    <div className="home-status">
      <span className="home-chat-avatar"><Map size={19} aria-hidden="true"/></span>
      <div>
        <h1 id="maps-preview-title">Maps are in development</h1>
        <p>Maps aren’t available yet. In the meantime, you can still use the Field Deck’s offline guides.</p>
        <a className="maps-preview-link" href="#/survival-guides">Browse Survival Guides <ArrowUpRight size={15} aria-hidden="true"/></a>
      </div>
    </div>
  </main>;
}
