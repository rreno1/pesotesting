export const firstAidSources={
 ifrc:{name:'IFRC · International First Aid Guidelines 2025, General approach',url:'https://www.ifrc.org/document/ifrc-international-first-aid-resuscitation-and-education-guidelines-2025'},
 redcross:{name:'American Red Cross · First aid steps',url:'https://www.redcross.org/take-a-class/first-aid/performing-first-aid/first-aid-steps'},
 dilg:{name:'Philippine DILG · Unified 911 emergency response',url:'https://pia.gov.ph/press-release/dilgs-unified-911-saves-lives-through-faster-emergency-response/'},
 leyte:{name:'Philippine Information Agency · Leyte emergency dispatch reporting',url:'https://pia.gov.ph/news/leyte-police-tells-public-report-criminal-activities-immediately-to-authorities/'},
 dispatch:{name:'U.S. National 911 Program · What to tell a call-taker',url:'https://www.911.gov/calling-911/'},
 strokeIfRc:{name:'IFRC · International First Aid Guidelines 2025, Stroke',url:'https://www.ifrc.org/sites/default/files/2026-03/IFRC%20International%20First%20Aid%2C%20Resuscitation%20and%20Education%20Guidelines%202025.pdf#page=366'},
 strokeRc:{name:'American Red Cross · Stroke',url:'https://www.redcross.org/take-a-class/resources/learn-first-aid/stroke'},
 strokePh:{name:'DOH Bicol Medical Center · Emergency department FAQs',url:'https://bmc.doh.gov.ph/patient-care/emergency-department/faqs'},
} as const;

export type AidSource=keyof typeof firstAidSources;
export type AidStep={
 id:string;
 title:string;
 body:string;
 visual:{heading:string;items:readonly string[];alt:string};
 sources:readonly AidSource[];
};
export type AidArticle={id:string;title:string;summary:string;reviewed:string;steps:readonly AidStep[]};

export const firstAidArticles:readonly AidArticle[]=[
 {id:'recognize-an-emergency',title:'Recognizing an emergency',summary:'Check for danger and recognize when to get emergency help.',reviewed:'2026-12-07',steps:[
  {id:'check-scene',title:'Look for danger before approaching',body:'Look for moving traffic, fire or other dangers before approaching. If the area is unsafe, do not enter it. Call for help from a safe place.',visual:{heading:'Unsafe scene',items:['Stop outside the danger','Call from a safe place'],alt:'Decision diagram: when the scene is unsafe, stay outside the danger and make the emergency call from a safe place.'},sources:['ifrc','redcross']},
  {id:'get-help-now',title:'Get help for immediate warning signs',body:'Call 911 in the Philippines if someone does not respond, is not breathing normally (gasping is not normal breathing), or is bleeding severely. These are examples, not a complete list. Do not delay the call to try to determine the cause.',visual:{heading:'Emergency warning signs',items:['No response','No normal breathing','Severe bleeding','Call 911 immediately'],alt:'Any one of these warning signs calls for immediate emergency help: no response, no normal breathing or severe bleeding.'},sources:['ifrc','redcross','dilg']},
 ]},
 {id:'calling-for-emergency-help',title:'Calling for emergency help in the Philippines',summary:'Know which number to call and what information to give the dispatcher.',reviewed:'2026-12-07',steps:[
  {id:'dial-emergency',title:'Dial the national emergency number',body:'For an immediate emergency in the Philippines, dial 911 on your phone. Opening this page does not connect you to emergency services. This reference works offline, but a call is a separate service.',visual:{heading:'Philippines · Emergency call',items:['Phone dialer','911'],alt:'Phone dialer diagram displaying 911, the Philippine national emergency number.'},sources:['dilg','leyte']},
  {id:'tell-dispatch',title:'Tell the dispatcher where help is needed',body:'Give the exact incident location, including the barangay, municipality or city, and a nearby landmark if helpful. Describe what happened, how many people are affected if you know, and any ongoing hazards. Give your callback number when asked. Answer the dispatcher’s questions, follow their instructions and stay on the line until they tell you to hang up.',visual:{heading:'What to report',items:['Exact location and landmark','What happened and who needs help','Ongoing dangers and callback number','Stay on the line'],alt:'Dispatcher report diagram: state the exact location and nearby landmark, describe the emergency and affected people, report dangers, give a callback number when asked and stay on the line.'},sources:['leyte','dispatch']},
 ]},
 {id:'possible-stroke',title:'Recognizing a possible stroke',summary:'Spot common FAST warning signs and call 911 right away. Do not wait for all the signs.',reviewed:'2026-12-07',steps:[
  {id:'stroke-signs',title:'Watch for sudden warning signs',body:'FAST helps you remember face droop on one side, weakness in one arm, and slurred speech or trouble speaking. Sudden problems with vision, walking or balance can also be warning signs. One sign can be enough to suspect a stroke. FAST cannot rule it out.',visual:{heading:'FAST: one sign can be enough',items:['Face: one side droops','Arm: one arm is weak','Speech: words are unclear','Time: call 911 immediately'],alt:'FAST diagram: sudden droop on one side of the face, weakness in one arm or speech trouble can indicate a stroke. Call 911 immediately if you suspect a stroke.'},sources:['strokeIfRc','strokeRc','strokePh']},
  {id:'stroke-call',title:'Call 911 and report when it started',body:'If you suspect a stroke, call 911 immediately in the Philippines, even if the signs have gone away. Do not delay the call to complete a check or find the exact time. Tell dispatch that you suspect a stroke, what you noticed, and when the signs started if you know. If you do not know, say so. Follow the dispatcher’s instructions.',visual:{heading:'Possible stroke: call first',items:['Call 911 now','Describe the warning signs','Say when they started, if known','Follow the dispatcher'],alt:'Call 911 immediately for a possible stroke. Report the signs and when they started if known, and follow dispatcher instructions. Do not wait for symptoms to return.'},sources:['strokeIfRc','strokeRc','dilg','dispatch']},
 ]},

];
