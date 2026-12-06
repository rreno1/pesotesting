import {lazy,Suspense,useEffect,useRef,useState} from 'react';
import {Menu,X,ArrowLeft} from 'lucide-react';
import {modules} from './modules';
import {useNavigation} from './navigation';
import {ErrorBoundary} from '../shared/ui/ErrorBoundary';
import {OfflineStatus} from '../core/offline/OfflineStatus';
import {APP_VERSION} from './version';
import {Spinner} from '../shared/ui/Spinner';
import {ChatView} from '../features/chat/ChatView';
import {useChat} from '../features/chat/useChat';
const SurvivalGuides=lazy(()=>import('../features/guides/SurvivalGuides').then(m=>({default:m.SurvivalGuides})));
const Agriculture=lazy(()=>import('../features/agriculture/Agriculture').then(m=>({default:m.Agriculture})));
const LibraryModule=lazy(()=>import('../features/library/LibraryModule').then(m=>({default:m.LibraryModule})));
const Encyclopedia=lazy(()=>import('../features/encyclopedia/Encyclopedia').then(m=>({default:m.Encyclopedia})));
const Documents=lazy(()=>import('../features/documents/Documents').then(m=>({default:m.Documents})));
const Utilities=lazy(()=>import('../features/utilities/Utilities').then(m=>({default:m.Utilities})));
const SettingsModule=lazy(()=>import('../features/settings/SettingsModule').then(m=>({default:m.SettingsModule})));
export function App(){
const {page,guideId,encyclopediaId,agricultureId,go:navigate}=useNavigation();
const [open,setOpen]=useState(false);
const drawer=useRef<HTMLDialogElement>(null);
const menu=useRef<HTMLButtonElement>(null);
function closeDrawer(){
 drawer.current?.close();
}
useEffect(()=>{
 const desktop=window.matchMedia('(min-width: 1024px)');
 const close=()=>drawer.current?.close();
 desktop.addEventListener('change',close);
 window.addEventListener('popstate',close);
 return()=>{desktop.removeEventListener('change',close);window.removeEventListener('popstate',close)};
},[]);
const chat=useChat();
useEffect(()=>{document.getElementById('boot-screen')?.remove()},[]);
function go(name:string){navigate(name);closeDrawer()}
const navigation=<><nav aria-label="Main navigation">{modules.map(({name,icon:Icon})=><button key={name} className={page===name?'selected':''} aria-current={page===name?'page':undefined} onClick={()=>go(name)}><Icon size={19}/>{name}</button>)}</nav><footer>Field Deck · v{APP_VERSION}</footer></>;
 return <div className="app">
 <aside className="app-sidebar desktop-sidebar"><div className="drawer-head"><img className="drawer-brand" src="/brand-horizontal.png" width={600} height={114} alt="RR: CyberScout Field Deck"/></div>{navigation}</aside>
 <dialog id="app-drawer" className="app-drawer" ref={drawer} aria-label="Navigation" onClose={()=>{setOpen(false);menu.current?.focus()}} onClick={e=>{if(e.target===e.currentTarget)closeDrawer()}}>
  <div className="app-sidebar"><div className="drawer-head"><img className="drawer-brand" src="/brand-horizontal.png" width={600} height={114} alt="RR: CyberScout Field Deck"/><button className="icon" aria-label="Close navigation" autoFocus onClick={closeDrawer}><X/></button></div>{navigation}</div>
 </dialog>
 <div className="app-workspace">
 <header><button ref={menu} className="icon app-menu" aria-label="Open navigation" aria-haspopup="dialog" aria-controls="app-drawer" aria-expanded={open} onClick={()=>{drawer.current?.showModal();setOpen(true)}}><Menu/></button>{page!=='AI Chat'&&<button className="icon" aria-label={guideId?"Back to survival guides":encyclopediaId?"Back to encyclopedia":agricultureId?"Back to agriculture":"Back to chat"} onClick={()=>go(guideId?'Survival Guides':encyclopediaId?'Encyclopedia':agricultureId?'Agriculture':'AI Chat')}><ArrowLeft size={20}/></button>}<div className="brand"><img src="/brand-horizontal.png" width={600} height={114} alt="RR: CyberScout Field Deck"/></div><div className="status"><span className="dot"/> WEB PROTOTYPE</div></header><OfflineStatus/>

<ErrorBoundary key={page} onBack={()=>go('AI Chat')}><Suspense fallback={<main className="module-loading"><Spinner label="Loading module"/></main>}>
{page==='AI Chat'?<ChatView chat={chat} go={go}/>:page==='Survival Guides'?<SurvivalGuides id={guideId}/>:page==='Encyclopedia'?<Encyclopedia id={encyclopediaId}/>:page==='Agriculture'?<Agriculture id={agricultureId}/>:page==='Personal Documents'?<Documents/>:page==='Utilities'?<Utilities/>:page==='Settings'?<SettingsModule/>:<LibraryModule key={page} name={page}/>}
</Suspense></ErrorBoundary></div></div>;
}
