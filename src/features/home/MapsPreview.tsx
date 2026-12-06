import {ArrowUpRight, MapPinOff} from 'lucide-react';
import './home.css';

export function MapsPreview() {
  return <main className="module maps-preview" aria-labelledby="maps-preview-title">
    <svg className="maps-preview-art" viewBox="0 0 1000 650" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <pattern id="preview-grid" width="42" height="42" patternUnits="userSpaceOnUse">
          <path d="M42 0H0V42" fill="none" stroke="currentColor" strokeOpacity=".14"/>
        </pattern>
      </defs>
      <rect width="1000" height="650" fill="url(#preview-grid)"/>
      <path d="M-25 55C85 62 120 33 203 69S317 179 282 260s9 122 84 166 72 119 40 191l-6 62H-25Z" fill="currentColor" fillOpacity=".09" stroke="currentColor" strokeOpacity=".24" strokeWidth="2"/>
      <path d="M1040 315c-108-23-154 42-222 25s-103-3-128 36 9 109-53 146-117 19-151 77l-22 75h576Z" fill="currentColor" fillOpacity=".08" stroke="currentColor" strokeOpacity=".24" strokeWidth="2"/>
      <g fill="none" stroke="currentColor" strokeOpacity=".25" strokeWidth="2">
        <path d="M-20 141c160 30 183-8 247 86s36 122 102 185 39 118 28 183M80-10c-10 70 19 113 74 167s49 119 34 146M-12 294c118-72 188-9 236 32M696 650c8-77 57-104 96-146s48-73 64-148M967 376c-44 64-120 91-134 143s-46 78-109 104"/>
      </g>
      <g fill="none" stroke="currentColor" strokeOpacity=".18" strokeWidth="1.5" strokeDasharray="5 8">
        <path d="M299 218C448 211 528 328 695 395M305 376c128-47 251 18 336 94"/>
      </g>
    </svg>
    <section className="maps-status">
      <span className="home-chat-avatar"><MapPinOff size={22} aria-hidden="true"/></span>
      <h1 id="maps-preview-title">Maps are currently unavailable</h1>
      <p>Maps are still in development. The Field Deck’s offline guides are ready to use in the meantime.</p>
      <a className="maps-preview-link" href="#/survival-guides">Browse Survival Guides <ArrowUpRight size={15} aria-hidden="true"/></a>
    </section>
    <span className="maps-preview-note">Illustration only · No map data</span>
  </main>;
}
