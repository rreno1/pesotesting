import {scienceHistoryDiagrams} from './science-history';
import {coastalDiagrams} from './coastal-ecology';
import type {Entry} from './catalog';
const diagrams:Record<string,{title:string;caption:string;nodes:string[];colors:number[];comparison?:boolean}>={
  ...coastalDiagrams,
  ...scienceHistoryDiagrams,
  "human-heart": {
    "title": "Two connected circulation loops",
    "caption": "Simplified flow; the lungs and body are separate capillary beds. Blue and red indicate relative oxygenation, not literal blood colors.",
    "nodes": [
      "Body tissues",
      "Right atrium",
      "Right ventricle",
      "Lungs",
      "Left atrium",
      "Left ventricle",
      "Body tissues"
    ],
    "colors": [
      0,
      0,
      0,
      1,
      2,
      2,
      2
    ]
  },
  "human-lungs": {
    "title": "Air pathway and exchange",
    "caption": "Airway sequence, followed by exchange at the alveolar-capillary interface. Not to anatomical scale.",
    "nodes": [
      "Nose or mouth",
      "Trachea",
      "Bronchi",
      "Bronchioles",
      "Alveoli",
      "Capillary blood"
    ],
    "colors": [
      1,
      1,
      1,
      1,
      1,
      2
    ]
  },
  "human-kidneys": {
    "title": "Filtration and urine pathway",
    "caption": "Tubules reabsorb and secrete substances before urine enters the collecting system.",
    "nodes": [
      "Glomerular filtration",
      "Bowman’s capsule",
      "Renal tubules",
      "Collecting ducts",
      "Renal pelvis / ureter",
      "Bladder / urethra"
    ],
    "colors": [
      1,
      1,
      1,
      1,
      1,
      1
    ]
  },
  "human-digestion": {
    "title": "Journey of food",
    "caption": "Accessory organs deliver secretions to the digestive tract; food does not pass through them.",
    "nodes": [
      "Mouth / pharynx",
      "Esophagus",
      "Stomach",
      "Small intestine",
      "Large intestine",
      "Rectum / anus"
    ],
    "colors": [
      1,
      1,
      1,
      1,
      1,
      1
    ]
  },
  "human-nervous-system": {
    "title": "A simplified reflex pathway",
    "caption": "A sensory signal enters the spinal cord; motor output activates an effector. Actual circuits vary.",
    "nodes": [
      "Sensory receptor",
      "Sensory neuron",
      "Spinal cord circuit",
      "Motor neuron",
      "Muscle response"
    ],
    "colors": [
      1,
      1,
      1,
      1,
      1
    ]
  },
  "human-endocrine": {
    "title": "Example of negative feedback",
    "caption": "A simplified insulin response after eating; multiple hormones and tissues influence glucose regulation.",
    "nodes": [
      "Blood glucose rises",
      "Pancreatic beta cells",
      "Insulin release",
      "Glucose uptake / storage",
      "Blood glucose falls"
    ],
    "colors": [
      1,
      1,
      1,
      1,
      1
    ]
  },
  "human-immune": {
    "title": "Lymph drainage",
    "caption": "Simplified route returning excess tissue fluid to venous blood.",
    "nodes": [
      "Interstitial fluid",
      "Lymph capillaries",
      "Lymphatic vessels",
      "Lymph nodes",
      "Lymphatic ducts",
      "Venous blood"
    ],
    "colors": [
      1,
      1,
      1,
      1,
      1,
      1
    ]
  },
  "human-reproduction": {
    "title": "Chromosome-set cycle",
    "caption": "General human reproductive cycle; individual development and reproductive outcomes vary.",
    "nodes": [
      "Diploid germ cells",
      "Meiosis",
      "Haploid gametes",
      "Fertilization",
      "Diploid zygote",
      "Mitotic development"
    ],
    "colors": [
      1,
      1,
      1,
      1,
      1,
      1
    ]
  },
  "cell-biology": {
    "title": "Cell organization",
    "caption": "A simplified eukaryotic information pathway; many other cellular processes occur simultaneously.",
    "nodes": [
      "DNA in nucleus",
      "RNA transcript",
      "Ribosome",
      "Protein product"
    ],
    "colors": [
      1,
      1,
      1,
      1
    ]
  },
  "dna": {
    "title": "Information flow for protein-coding genes",
    "caption": "Transcription produces RNA; translation uses messenger RNA to assemble a polypeptide. Not all genes encode proteins.",
    "nodes": [
      "DNA sequence",
      "Transcription",
      "Messenger RNA",
      "Translation at ribosome",
      "Polypeptide"
    ],
    "colors": [
      1,
      1,
      1,
      1,
      1
    ]
  },
  "photosynthesis": {
    "title": "Light energy and carbon fixation",
    "caption": "Simplified oxygenic photosynthesis; light reactions supply energy carriers for carbon fixation.",
    "nodes": [
      "Light + water",
      "Light reactions",
      "ATP and NADPH",
      "Carbon fixation + CO₂",
      "Organic carbon compounds"
    ],
    "colors": [
      1,
      1,
      1,
      1,
      1
    ]
  },
  "mitosis": {
    "title": "One nuclear division",
    "caption": "Schematic sequence showing chromosome duplication before mitosis and two resulting daughter cells.",
    "nodes": [
      "Parent cell",
      "DNA replication (S phase)",
      "Prophase / metaphase",
      "Anaphase / telophase",
      "Cytokinesis",
      "Two daughter cells"
    ],
    "colors": [
      1,
      1,
      1,
      1,
      1,
      1
    ]
  },
  "meiosis": {
    "title": "Two nuclear divisions",
    "caption": "A typical diploid-to-haploid model; four products do not always become four functional gametes.",
    "nodes": [
      "Diploid cell",
      "DNA replication",
      "Meiosis I: homologs separate",
      "Meiosis II: chromatids separate",
      "Haploid products"
    ],
    "colors": [
      1,
      1,
      1,
      1,
      1
    ]
  },
  "food-webs": {
    "title": "An example energy pathway",
    "caption": "A simplified chain, not a complete food web. Decomposers act on organic remains at every level.",
    "nodes": [
      "Sunlight",
      "Primary producer",
      "Herbivore",
      "Predator"
    ],
    "colors": [
      1,
      1,
      1,
      1
    ]
  },
  "human-muscles": {
    "title": "From signal to contraction",
    "caption": "Simplified skeletal muscle activation pathway; calcium and ATP are essential to contraction.",
    "nodes": [
      "Motor neuron signal",
      "Muscle membrane excitation",
      "Calcium release",
      "Actin–myosin interaction",
      "Force generation"
    ],
    "colors": [
      1,
      1,
      1,
      1,
      1
    ]
  },
  "human-liver": {
    "title": "Portal circulation",
    "caption": "Absorbed substances from the gut travel to the liver before entering the general circulation.",
    "nodes": [
      "Intestinal capillaries",
      "Hepatic portal vein",
      "Liver sinusoids",
      "Hepatic veins",
      "General circulation"
    ],
    "colors": [
      1,
      1,
      1,
      1,
      1
    ]
  },
  "plant-cells": {
    "title": "Water transport",
    "caption": "Water typically moves from soil through roots and xylem, then evaporates from leaves.",
    "nodes": [
      "Soil water",
      "Root uptake",
      "Root xylem",
      "Stem xylem",
      "Leaf veins",
      "Transpiration"
    ],
    "colors": [
      1,
      1,
      1,
      1,
      1,
      1
    ]
  }
};
export function hasDiagram(id:string){return Object.hasOwn(diagrams,id)}
export function EntryDiagram({entry,compact=false}:{entry:Entry;compact?:boolean}){const d=diagrams[entry.id];if(!d)return null;const height=d.nodes.length*47+12;return <figure className={'ency-diagram'+(compact?' compact':'')}><svg viewBox={'0 0 360 '+height} role="img" aria-label={d.title+': '+d.nodes.join(d.comparison?'; ':' → ')}><title>{d.title}</title>{d.nodes.map((n,i)=>{const y=8+i*47;const c=d.colors[i]===0?'#80b5e5':d.colors[i]===2?'#e79c9c':'#8bcea0';return <g key={i}><rect x="16" y={y} width="328" height="32" rx="7" fill="#151b18" stroke={c} strokeOpacity=".72"/><text x="180" y={y+20} fill="#e8eee9" textAnchor="middle" fontSize="12" fontFamily="inherit">{n}</text>{!d.comparison&&i<d.nodes.length-1&&<path d={'M180 '+(y+32)+' v10 m-4 -4 l4 4 4 -4'} fill="none" stroke={c} strokeWidth="1.5"/>}</g>})}</svg>{!compact&&<figcaption><strong>{d.title}</strong><span>{d.caption} Original CyberScout schematic; educational, not to scale.</span></figcaption>}</figure>}
