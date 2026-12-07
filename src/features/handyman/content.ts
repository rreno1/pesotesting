import drivers from './photos/drivers.webp';
import wrenches from './photos/wrenches.webp';
import caliper from './photos/caliper.webp';
import chisels from './photos/chisels.webp';
import adjustable from './photos/adjustable.webp';

type Reference = {label:string;url:string};
type Photograph = {src:string;alt:string;title:string;credit:string;source:string;license:Reference;width:number;height:number};
type HandymanEntry = {id:string;title:string;category:string;description:string;sections:{title:string;body:string}[];sources:Reference[];photo:Photograph};

const commons='https://commons.wikimedia.org/wiki/File:';
const cc0={label:'CC0 1.0',url:'https://creativecommons.org/publicdomain/zero/1.0/'};
const ccBySa={label:'CC BY-SA 3.0',url:'https://creativecommons.org/licenses/by-sa/3.0/'};
export const handymanReviewed='2026-12-07';
export const handymanEntries:HandymanEntry[]=[
 {
  id:'cross-head-screwdrivers',title:'Phillips and Pozidriv',category:'Hand tools',description:'Two cross-head profiles that look alike but do not seat the same way.',
  photo:{src:drivers,width:800,height:600,alt:'Phillips tip and screw on the left; Pozidriv tip and screw with four diagonal marks on the right.',title:'PHILLIPS and POZIDRIV screwdrivers and screw',credit:'Bronzaclose',source:commons+'PHILLIPS_and_POZIDRIV_screwdrivers_and_screw.JPG',license:cc0},
  sections:[
   {title:'What the names mean',body:'Phillips and Pozidriv refer to the mating shapes of the driver and the recess in the screw head. A typical Pozidriv head has four smaller diagonal marks between its main cross slots. An ordinary Phillips recess does not use those identification marks.'},
   {title:'Why fit matters',body:'Both systems come in multiple sizes. Similar appearance does not prove fit: a mismatched or poorly seated tip can slip and damage the recess. Worn tips and damaged heads make visual identification less reliable.'},
   {title:'Scope of this reference',body:'This is a profile comparison, not removal advice for a stuck or damaged screw. Safety-critical assemblies and electrical equipment require the manufacturer’s guidance and qualified service when appropriate.'}
  ],sources:[{label:'CCOHS · Hand Tools: Screwdrivers',url:'https://www.ccohs.ca/oshanswers/safety_haz/hand_tools/screwdrivers.html'},{label:'Phillips Screw Company · Pozidriv Technical Manual',url:'https://phillips-screw.com/wp-content/uploads/2020/09/POZIDRIV-Technical-Manual-V5B-4_18_17.pdf#page=51'}]
 },
 {
  id:'combination-wrenches',title:'Combination wrench anatomy',category:'Hand tools',description:'The open jaw, closed ring and the size they share.',
  photo:{src:wrenches,width:800,height:532,alt:'A fan of combination wrenches with open jaws and closed rings.',title:'Combination wrenches',credit:'Ocdp',source:commons+'Combination_wrenches.jpg',license:ccBySa},
  sections:[
   {title:'Open end and ring end',body:'A combination wrench has an open jaw at one end and a closed ring at the other. The open jaw can approach from the side; the ring surrounds a fastener head and needs access over it. A standard combination wrench generally has the same nominal size at both ends.'},
   {title:'What the stamped size describes',body:'The wrench size describes how it fits the head of the bolt or nut, not the diameter of the threaded shaft. Metric and inch-based tools can look almost identical despite having different opening sizes.'},
   {title:'When a fit is not reliable',body:'A spread jaw or a worn opening can slip. Rusted, rounded or unusually tight fasteners may need professional service, especially where the fastener is part of a brake, structural connection or other safety-critical assembly.'}
  ],sources:[{label:'CCOHS · Hand Tools: Wrenches',url:'https://www.ccohs.ca/oshanswers/safety_haz/hand_tools/wrenches.html'},{label:'OSHA · Hand tool condition',url:'https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.301'}]
 },
 {
  id:'digital-caliper-anatomy',title:'Digital caliper anatomy',category:'Measuring & fit',description:'Outside jaws, inside jaws and the depth rod have different jobs.',
  photo:{src:caliper,width:800,height:267,alt:'A digital caliper with its large outside jaws, smaller inside jaws and scale beam.',title:'Caliper1',credit:'Hardyplants',source:commons+'Caliper1.jpg',license:cc0},
  sections:[
   {title:'Three distinct surfaces',body:'Outside jaws span the outer surfaces of a part. The smaller inside jaws contact the interior of a gap or opening. A depth rod, where fitted, measures from a reference surface down into a recess. Those measurements answer different questions and are not interchangeable.'},
   {title:'Resolution is not accuracy',body:'A screen with many decimal places shows fine display resolution. It does not guarantee that the actual measurement is correct to that many places. Instrument accuracy depends on the model and its condition; the manufacturer’s specifications state the relevant limits.'},
   {title:'Where this reference stops',body:'This article explains the tool’s parts, not calibration or fit acceptance. Critical tolerances belong in the applicable specification and may need calibrated instruments and trained inspection.'}
  ],sources:[{label:'Mitutoyo · Calipers: Digital, Dial, and Vernier',url:'https://www.mitutoyo.com/metrology-insights/mitutoyo-calipers-digital-dial-and-vernier-calipers-precision-measurement-tools-for-manufacturing/'}]
 },
 {
  id:'impact-tool-damage',title:'Mushroomed impact-tool heads',category:'Tool condition',description:'Recognize the flared metal that makes a struck tool unsafe to use.',
  photo:{src:chisels,width:800,height:310,alt:'Side and top views of two steel cold chisels showing flared, peened striking ends.',title:'ColdChisels',credit:'Glenn McKechnie (Graibeard)',source:commons+'ColdChisels.jpg',license:ccBySa},
  sections:[
   {title:'Recognizing a mushroomed head',body:'Repeated blows can deform the striking end of a chisel or punch outward. A flared lip at the struck end is called mushrooming. The photograph shows this deformation on two cold chisels; it does not show safe working condition.'},
   {title:'Why it is unsafe',body:'A damaged striking end can release fragments when hit. Eye protection does not make a damaged tool acceptable. OSHA treats mushroomed heads as a defect to keep out of service.'},
   {title:'Other hard stops',body:'Loose tool heads, split handles and spread wrench jaws are other reasons to stop using a hand tool. This reference does not cover grinding, reshaping or repairing hardened tools.'}
  ],sources:[{label:'OSHA · Hand tools, 29 CFR 1926.301',url:'https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.301'},{label:'OSHA · Hand and Power Tools',url:'https://www.osha.gov/sites/default/files/publications/OSHA3080.pdf'}]
 },
 {
  id:'adjustable-wrench-jaws',title:'Adjustable wrench jaws',category:'Hand tools',description:'Tell tool length apart from jaw capacity, and spot when a wrench is no longer fit for use.',
  photo:{src:adjustable,width:800,height:450,alt:'Adjustable wrench with one movable jaw, the knurled adjustment wheel, and a 150 mm marking on the handle.',title:'Adjustable spanner',credit:'Mike Peel (www.mikepeel.net)',source:commons+'Adjustable_spanner.jpg',license:{label:'CC BY-SA 4.0',url:'https://creativecommons.org/licenses/by-sa/4.0/'}},
  sections:[
   {title:'One fixed jaw, one moving jaw',body:'The open head grips across the flat sides of a fastener. The fixed jaw stays in place; the small knurled wheel shifts the moving jaw. Unlike a fixed-size open end, the same adjustable head can fit a range of widths.'},
   {title:'Length is not capacity',body:'The handle in the photo is marked 150 mm. That is the nominal wrench length, not the largest nut it can grip. A separate manufacturer specification gives maximum jaw opening. For example, Bahco lists its 8070 as a nominal 150 mm wrench with a 20 mm jaw opening. That specification is for the 8070, not an identification of the photographed tool.'},
   {title:'When the wrench is unfit',body:'A spread, cracked or visibly damaged jaw can slip; keep the tool out of service. An adjustable wrench is not a torque-measuring tool or a substitute for the specified tooling on a safety-critical assembly.'}
  ],sources:[{label:'CCOHS · Hand Tools: Wrenches',url:'https://www.ccohs.ca/oshanswers/safety_haz/hand_tools/wrenches.html'},{label:'Bahco · Wrench length and jaw opening, model 8070',url:'https://media.bahco.com/media/media-download/catalogue/2020%20AUS%20Catalogue.pdf#page=145'},{label:'OSHA · Hand tool condition',url:'https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.301'}]
 }
];
