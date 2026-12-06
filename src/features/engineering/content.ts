import drivers from './photos/drivers.webp';
import wrenches from './photos/wrenches.webp';
import caliper from './photos/caliper.webp';
import chisels from './photos/chisels.webp';

type Reference = {label:string;url:string};
type Photograph = {src:string;alt:string;title:string;credit:string;source:string;license:Reference;width:number;height:number};
type RepairEntry = {id:string;title:string;category:string;description:string;sections:{title:string;body:string}[];sources:Reference[];photo:Photograph};

const commons='https://commons.wikimedia.org/wiki/File:';
const cc0={label:'CC0 1.0',url:'https://creativecommons.org/publicdomain/zero/1.0/'};
const ccBySa={label:'CC BY-SA 3.0',url:'https://creativecommons.org/licenses/by-sa/3.0/'};
export const repairsReviewed='2026-12-07';
export const repairEntries:RepairEntry[]=[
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
 }
];
