import {Info} from 'lucide-react';
import {AISettings} from './AISettings';
import {DataManager} from './DataManager';
import {APP_VERSION} from '../../app/version';
export function SettingsModule(){return <main className="module"><h1>Settings</h1><div className="resource-grid"><AISettings/><article className="resource-card"><h3><Info size={18}/> System</h3><p>RR: CyberScout Field Deck · v{APP_VERSION}</p><p>Web prototype. Connect a compatible AI provider below. Native integration is planned.</p></article><article className="resource-card"><h3>Local data</h3><p>Documents use IndexedDB. Saved introductions, chat history and checklists use browser storage. Keep backups.</p></article><article className="resource-card"><h3>Offline readiness</h3><p>The app automatically caches its reference library and application assets during first online setup. New encyclopedia searches and official source links require internet.</p></article></div><DataManager/></main>}
