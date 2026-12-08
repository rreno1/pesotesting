import {Card,CardGrid,PageHeading} from '../../shared/ui/SystemUI';
import {Info} from 'lucide-react';
import {DataManager} from './DataManager';
import {APP_VERSION} from '../../app/version';
export function SettingsModule(){return <main className="module"><PageHeading title="Settings" kicker="System configuration"/><CardGrid><Card><h3><Info size={18}/> System</h3><p>RR: CyberScout Field Deck · v{APP_VERSION}</p><p>Chat is in development and is unavailable in this release.</p></Card><Card><h3>Local data</h3><p>Documents use IndexedDB. Encyclopedia bookmarks, reading history and checklists use browser storage. Keep backups.</p></Card><Card><h3>Offline readiness</h3><p>The app automatically caches its reference library and application assets during first online setup. Encyclopedia searches use the offline library. External source links may require internet.</p></Card></CardGrid><DataManager/></main>}
