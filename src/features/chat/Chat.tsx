import {Button,Card,CardGrid,ContentCard,PageHeading,SectionHeading,Input} from '../../shared/ui/SystemUI';
import {ArrowUp, BookOpen, Cross, Library, Map, Construction, Sprout, Wrench} from 'lucide-react';
import './chat.css';

const references = [
  {title:'Maps', href:'#/maps', icon:Map, description:'Explore online maps, GPS positioning and geographic references.'},
  {title:'Survival Guides', href:'#/survival-guides', icon:BookOpen, description:'Practical steps for emergencies and the outdoors.'},
  {title:'Encyclopedia', href:'#/encyclopedia', icon:Library, description:'Explore the Field Deck’s reference articles.'},
  {title:'Agriculture', href:'#/agriculture', icon:Sprout, description:'Field notes for growing food and managing a farm.'},
  {title:'First Aid', href:'#/first-aid', icon:Cross, description:'Find first-aid references and training resources.'},
  {title:'Handyman', href:'#/handyman', icon:Wrench, description:'Browse practical engineering and repair references.'}
];

export function Chat() {
  return <main className="field-chat" aria-label="Chat">
    <div className="chat-chat-scroll">
      <div className="chat-chat-thread">
    <Card className="chat-status"><span className="chat-chat-avatar"><Construction size={20} aria-hidden="true"/></span><div><PageHeading title="We’ll be changing soon" kicker="Field Deck update"/><p id="chat-unavailable">A new CyberScout Field Deck is in development. The current Field Deck remains available while we build the next version.</p></div></Card>

    <section aria-labelledby="chat-library">
      <SectionHeading title={<span id="chat-library">Field Deck resources</span>}/><CardGrid>{references.map(({title,href,icon:Icon,description})=><ContentCard key={href} title={title} href={href} description={description} category={<Icon size={19} aria-hidden="true"/>} footer="Open module"/>)}</CardGrid>
    </section>
      </div>
    </div>

    <div className="chat-composer" role="group" aria-label="Chat composer unavailable" aria-describedby="chat-unavailable">
      <Input aria-label="Message" placeholder="Chat is unavailable for now" disabled/>
      <Button variant="icon" aria-label="Send message" disabled><ArrowUp size={20} aria-hidden="true"/></Button>
    </div>
  </main>
}
