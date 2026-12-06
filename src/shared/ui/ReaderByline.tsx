export function ReaderByline({detail}:{detail:string}){
 return <div className="editorial-byline">
  <img src="/icon-192.png" width={34} height={34} alt=""/>
  <div><strong>RR:CyberScout Field Deck</strong><span>{detail}</span></div>
 </div>
}
