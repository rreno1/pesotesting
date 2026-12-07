import {Button,Card,CardGrid,ContentCard,PageHeading,SectionHeading,Input} from '../../shared/ui/SystemUI';
import {ArrowUp, BookOpen, Cross, Library, MessageCircle, Sprout, Wrench} from 'lucide-react';
import './home.css';

const references = [
  {title:'Survival Guides', href:'#/survival-guides', icon:BookOpen, description:'Practical steps for emergencies and the outdoors.'},
  {title:'Encyclopedia', href:'#/encyclopedia', icon:Library, description:'Explore the Field Deck’s reference articles.'},
  {title:'Agriculture', href:'#/agriculture', icon:Sprout, description:'Field notes for growing food and managing a farm.'},
  {title:'First Aid', href:'#/first-aid', icon:Cross, description:'Find first-aid references and training resources.'},
  {title:'Engineering & Repairs', href:'#/engineering-repairs', icon:Wrench, description:'Browse practical engineering and repair references.'}
];

export function Home() {
  return <main className="field-home" aria-label="AI Chats">
    <div className="home-chat-scroll">
      <div className="home-chat-thread">
    <Card className="home-status"><span className="home-chat-avatar"><MessageCircle size={19} aria-hidden="true"/></span><div><PageHeading title="AI Chat is in development"/><p id="chat-unavailable">Chat isn’t available yet. You can still browse the Field Deck’s offline library.</p></div></Card>

    <section aria-labelledby="home-library">
      <SectionHeading title={<span id="home-library">Offline library</span>}/><CardGrid>{references.map(({title,href,icon:Icon,description})=><ContentCard key={href} title={title} href={href} description={description} category={<Icon size={19} aria-hidden="true"/>} footer="Open module"/>)}</CardGrid>
    </section>
      </div>
    </div>

    <div className="home-composer" role="group" aria-label="Chat composer unavailable" aria-describedby="chat-unavailable">
      <Input aria-label="Message" placeholder="Chat is unavailable for now" disabled/>
      <Button variant="icon" aria-label="Send message" disabled><ArrowUp size={20} aria-hidden="true"/></Button>
    </div>
  </main>
}
