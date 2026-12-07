import {Button,LoadingState} from '../shared/ui/SystemUI';
import {lazy,Suspense,useEffect,useRef,useState} from 'react';
import {Menu,X} from 'lucide-react';
import {modules} from './modules';
import {useNavigation} from './navigation';
import {ErrorBoundary} from '../shared/ui/ErrorBoundary';
import {OfflineStatus} from '../core/offline/OfflineStatus';
import {APP_VERSION} from './version';
import {Home} from '../features/home/Home';
import {prepareMapStyle} from '../features/maps/providers';
const importMap=()=>import('../features/maps/OnlineMap');
const OnlineMap=lazy(()=>{if(navigator.onLine)void prepareMapStyle().catch(()=>{});return importMap().then(m=>({default:m.OnlineMap}));});
const SurvivalGuides=lazy(()=>import('../features/guides/SurvivalGuides').then(m=>({default:m.SurvivalGuides})));
const Agriculture=lazy(()=>import('../features/agriculture/Agriculture').then(m=>({default:m.Agriculture})));
const FirstAid=lazy(()=>import('../features/first-aid/FirstAid').then(m=>({default:m.FirstAid})));
const EngineeringRepairs=lazy(()=>import('../features/engineering/EngineeringRepairs').then(m=>({default:m.EngineeringRepairs})));
const Encyclopedia=lazy(()=>import('../features/encyclopedia/Encyclopedia').then(m=>({default:m.Encyclopedia})));
const Documents=lazy(()=>import('../features/documents/Documents').then(m=>({default:m.Documents})));
const Utilities=lazy(()=>import('../features/utilities/Utilities').then(m=>({default:m.Utilities})));
const SettingsModule=lazy(()=>import('../features/settings/SettingsModule').then(m=>({default:m.SettingsModule})));
export function App(){
const {page,guideId,encyclopediaId,agricultureId,aidId,repairId,go:navigate}=useNavigation();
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
useEffect(()=>{document.getElementById('boot-screen')?.remove()},[]);
function go(name:string){navigate(name);closeDrawer()}
const navigation=<><nav aria-label="Main navigation">{modules.map(({name,icon:Icon})=><Button variant="plain" key={name} className={page===name?'selected':''} aria-current={page===name?'page':undefined} onPointerEnter={name==='Maps'?()=>{void importMap().catch(()=>{})}:undefined} onFocus={name==='Maps'?()=>{void importMap().catch(()=>{})}:undefined} onClick={()=>go(name)}><Icon size={19}/>{name}</Button>)}</nav><footer>Field Deck · v{APP_VERSION}</footer></>;
 return <div className="app">
 <aside className="app-sidebar desktop-sidebar"><div className="drawer-head"><img className="drawer-brand" src="/brand-horizontal.png" width={600} height={114} alt="RR: CyberScout Field Deck"/></div>{navigation}</aside>
 <dialog id="app-drawer" className="app-drawer" ref={drawer} aria-label="Navigation" onClose={()=>{setOpen(false);menu.current?.focus()}} onClick={e=>{if(e.target===e.currentTarget)closeDrawer()}}>
  <div className="app-sidebar"><div className="drawer-head"><img className="drawer-brand" src="/brand-horizontal.png" width={600} height={114} alt="RR: CyberScout Field Deck"/><Button variant="icon" aria-label="Close navigation" autoFocus onClick={closeDrawer}><X/></Button></div>{navigation}</div>
 </dialog>
 <div className="app-workspace">
 <header><Button ref={menu} variant="icon" className="app-menu" aria-label="Open navigation" aria-haspopup="dialog" aria-controls="app-drawer" aria-expanded={open} onClick={()=>{drawer.current?.showModal();setOpen(true)}}><Menu/></Button><div className="brand"><img src="/brand-horizontal.png" width={600} height={114} alt="RR: CyberScout Field Deck"/></div><div className="status"><span className="dot"/> WEB PROTOTYPE</div></header><OfflineStatus/>

<ErrorBoundary key={page} onBack={()=>go('AI Chats')}><Suspense fallback={<main className="module-loading"><LoadingState label="Loading module"/></main>}>
{page==='AI Chats'?<Home/>:page==='Maps'?<OnlineMap/>:page==='Survival Guides'?<SurvivalGuides id={guideId}/>:page==='Encyclopedia'?<Encyclopedia id={encyclopediaId}/>:page==='Agriculture'?<Agriculture id={agricultureId}/>:page==='Personal Documents'?<Documents/>:page==='Utilities'?<Utilities/>:page==='Settings'?<SettingsModule/>:page==='First Aid'?<FirstAid id={aidId}/>:<EngineeringRepairs id={repairId}/>}
</Suspense></ErrorBoundary></div></div>;
}
