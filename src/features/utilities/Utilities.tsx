import {Button,Card,CardGrid,PageHeading,Input,Select,Notice} from '../../shared/ui/SystemUI';
import {useState} from 'react';
import {ArrowLeftRight,Delete} from 'lucide-react';
import {readLocal,writeLocal} from '../../core/storage/localStorage';
import {units,convert,calculate,formatNumber} from './math';
import './utilities.css';

const supplies=['Drinking water','Nonperishable food','Essential medication','First aid kit','Flashlight and spare batteries','Radio','Power bank and cables','Copies of important documents','Emergency contact list','Whistle','Basic hygiene supplies'];
const categories=Object.keys(units);
function Calculator(){
 const [expression,setExpression]=useState(''),[error,setError]=useState(''),[answered,setAnswered]=useState(false);
 function input(value:string){setError('');setExpression(previous=>(answered&&/^[0-9.(]$/.test(value)?value:previous+value).slice(0,256));setAnswered(false)}
 function solve(){try{setExpression(formatNumber(calculate(expression)));setError('');setAnswered(true)}catch(e){setError(e instanceof Error?e.message:'Invalid expression.');setAnswered(false)}}
 const keys=['AC','⌫','(',')','7','8','9','÷','4','5','6','×','1','2','3','−','%','0','.','+'];
 return <Card><h3>Calculator</h3><form onSubmit={e=>{e.preventDefault();solve()}}><Input className="calculator-display" aria-label="Calculator expression" value={expression} placeholder="0" inputMode="text" maxLength={256} onChange={e=>{setExpression(e.target.value);setError('');setAnswered(false)}}/><div className="calculator-keys">{keys.map(key=><Button key={key} aria-label={key==='⌫'?'Delete last character':key==='AC'?'Clear':undefined} onClick={()=>{if(key==='AC'){setExpression('');setError('');setAnswered(false)}else if(key==='⌫'){setExpression(v=>v.slice(0,-1));setError('');setAnswered(false)}else input(key)}}>{key==='⌫'?<Delete size={18}/>:key}</Button>)}<Button type="submit" variant="primary" className="calculator-equals">=</Button></div></form><p className="ui-meta">Percent means divide by 100. Example: 200 × 15% = 30.</p>{error&&<Notice tone="error">{error}</Notice>}</Card>
}
function Converter(){
 const [category,setCategory]=useState(categories[0]),[from,setFrom]=useState(0),[to,setTo]=useState(1),[value,setValue]=useState('1');
 const options=units[category];let output='',error='';
 if(value.trim())try{output=formatNumber(convert(Number(value),options[from],options[to],category))}catch(e){error=e instanceof Error?e.message:'Invalid value.'}
 return <Card><h3>Unit converter</h3><label>Measurement<Select value={category} onChange={e=>{setCategory(e.target.value);setFrom(0);setTo(1)}}>{categories.map(c=><option key={c}>{c}</option>)}</Select></label><label>Value<Input type="number" step="any" inputMode="decimal" value={value} onChange={e=>setValue(e.target.value)}/></label><label>From<Select value={from} onChange={e=>setFrom(Number(e.target.value))}>{options.map((unit,i)=><option key={unit[0]} value={i}>{unit[0]}</option>)}</Select></label><Button className="conversion-swap" aria-label="Swap units" onClick={()=>{setFrom(to);setTo(from)}}><ArrowLeftRight size={18}/> Swap</Button><label>To<Select value={to} onChange={e=>setTo(Number(e.target.value))}>{options.map((unit,i)=><option key={unit[0]} value={i}>{unit[0]}</option>)}</Select></label><output className="conversion-result" aria-live="polite">{output||'—'}</output><p className="ui-meta">{options[to][0]}</p>{error&&<Notice tone="error">{error}</Notice>}<p className="ui-meta">Offline fixed-unit conversions. Calendar months, exchange rates, and substance-specific or contextual conversions are not included.</p></Card>
}
export function Utilities(){
 const [checked,setChecked]=useState<string[]>(()=>readLocal('checklist',[])),[error,setError]=useState(false);
 function flip(s:string){const next=checked.includes(s)?checked.filter(x=>x!==s):[...checked,s];setChecked(next);setError(!writeLocal('checklist',next))}
 return <main className="module"><PageHeading title="Utilities" kicker="Field tools" description="Offline field tools."/><CardGrid><Calculator/><Converter/><Card><h3>Emergency kit</h3><p>{checked.length} of {supplies.length} checked · starter checklist</p><div className="checklist">{supplies.map(s=><label key={s}><input type="checkbox" checked={checked.includes(s)} onChange={()=>flip(s)}/>{s}</label>)}</div>{error&&<Notice tone="error">Checklist could not be saved.</Notice>}</Card></CardGrid></main>
}
