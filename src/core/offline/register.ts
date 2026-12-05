export function registerOfflineShell(){
 if(!('serviceWorker' in navigator)||location.protocol!=='https:')return;
 const register=()=>{navigator.serviceWorker.register('/sw.js').catch(()=>console.warn('Offline shell registration failed'))};
 if(document.readyState==='complete')register();else window.addEventListener('load',register,{once:true});
}
