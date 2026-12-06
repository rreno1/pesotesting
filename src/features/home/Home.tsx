import {ArrowUp, ArrowUpRight, BookOpen, Cross, Library, MessageCircle, Sprout, Wrench} from 'lucide-react';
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
    <section className="home-status" aria-labelledby="home-heading">
      <span className="home-chat-avatar"><MessageCircle size={19} aria-hidden="true"/></span>
      <div>
        <h1 id="home-heading">AI Chat is in development</h1>
        <p id="chat-unavailable">Chat isn’t available yet. You can still browse the Field Deck’s offline library.</p>
      </div>
    </section>

    <section aria-labelledby="home-library">
      <h2 id="home-library">Offline library</h2>
      <div className="home-references">
        {references.map(({title,href,icon:Icon,description})=><a key={href} href={href} className="home-reference">
          <Icon size={21} aria-hidden="true"/>
          <span><strong>{title}</strong><span>{description}</span></span>
          <ArrowUpRight className="home-arrow" size={16} aria-hidden="true"/>
        </a>)}
      </div>
    </section>
      </div>
    </div>

    <div className="home-composer" role="group" aria-label="Chat composer unavailable" aria-describedby="chat-unavailable">
      <input aria-label="Message" placeholder="Chat is unavailable for now" disabled/>
      <button type="button" aria-label="Send message" disabled><ArrowUp size={20} aria-hidden="true"/></button>
    </div>
  </main>
}
