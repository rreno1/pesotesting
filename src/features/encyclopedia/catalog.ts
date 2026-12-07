import {catchUp1429} from './catch-up-1429';
import {catchUp1329} from './catch-up-1329';
import {catchUp1229} from './catch-up-1229';
import {catchUp1129} from './catch-up-1129';
import {catchUp1029} from './catch-up-1029';
import {catchUp0829} from './catch-up-0829';
import {catchUp0429} from './catch-up-0429';
import {catchUp0329} from './catch-up-0329';
import {catchUp0129} from './catch-up-0129';
import {catchUp2329} from './catch-up-2329';
import {chapterHistory2325} from './chapter-history-2325';
import {catchUp2129} from './catch-up-2129';
import {catchUp1929} from './catch-up-1929';
import {coreSubjects} from './core-subjects';
import { scienceHistory } from './science-history';
import { coastalEcology } from './coastal-ecology';
import { marineAnimals } from './marine-animals';

export type Entry={id:string;title:string;scientific:string;category:string;group:string;aliases:string[];summary:string;classification:string;safety:string;food:'food'|'conditional'|'not-for-consumption'|'not-applicable'|'toxic'|'unknown';sections:{title:string;body:string}[];facts:string[];sources:{url:string;label:string}[];photo:string|null;related:string[]};
export const categories=["Biology","Earth science","Physics","Chemistry","Meteorology","Astronomy","Knots & Lashings","Navigation","Tools & Equipment","Engineering","Mathematics","History & Civilization"];
export const entries:Entry[]=[
  ...catchUp1429,
  ...catchUp1329,
  ...catchUp1229,
  ...catchUp1129,
  ...catchUp1029,
  ...catchUp0829,
  ...catchUp0429,
  ...catchUp0329,
  ...catchUp0129,
  ...catchUp2329,
  ...chapterHistory2325,
  ...catchUp2129,
  ...catchUp1929,
  {
    "id": "philippine-eagle",
    "title": "Philippine eagle",
    "scientific": "Pithecophaga jefferyi",
    "category": "Biology",
    "group": "Birds",
    "aliases": [
      "haribon",
      "banog",
      "monkey-eating eagle"
    ],
    "summary": "An endemic forest raptor and the national bird of the Philippines.",
    "classification": "Animalia · Aves · Accipitriformes · Accipitridae",
    "safety": "Protected wildlife; observe without disturbance.",
    "food": "not-for-consumption",
    "sections": [
      {
        "title": "Description and identification",
        "body": "A large forest eagle with a prominent crest, powerful talons, dark upperparts and pale underparts. Its broad wings and strong feet suit hunting in forest environments. Do not identify a large flying raptor solely by apparent size; distance can be misleading."
      },
      {
        "title": "Habitat and ecology",
        "body": "The species is associated with forest landscapes in the Philippines, including historical habitat in Leyte. It occupies large territories and preys on a variety of forest animals rather than only monkeys. Forest loss fragments the habitat required for breeding and hunting."
      },
      {
        "title": "Reproduction and conservation",
        "body": "Eagles reproduce slowly and invest heavily in raising young. The species is critically endangered, and habitat protection, rescue, breeding and carefully managed reintroductions are important conservation efforts. Do not publish precise nest locations or disturb birds for photographs."
      },
      {
        "title": "Human interaction",
        "body": "Observe from established locations with binoculars. Do not capture, feed, trade or consume wildlife. Report injured birds to competent wildlife authorities rather than attempting capture."
      }
    ],
    "facts": [
      "Its former name, monkey-eating eagle, does not describe its entire diet.",
      "It is the Philippine national bird.",
      "Conservation organizations have worked to restore eagle populations in Leyte."
    ],
    "sources": [
      {
        "url": "https://www.philippineeaglefoundation.org/philippine-eagle",
        "label": "Philippine Eagle Foundation"
      },
      {
        "url": "https://www.philippineeaglefoundation.org/post/philippine-eagles-carlito-and-uswag-released-in-leyte",
        "label": "PEF · Leyte reintroduction"
      }
    ],
    "photo": "Philippine eagle.jpg",
    "related": [
      "philippine-tarsier",
      "forest-ecosystems"
    ]
  },
  {
    "id": "philippine-tarsier",
    "title": "Philippine tarsier",
    "scientific": "Carlito syrichta",
    "category": "Biology",
    "group": "Mammals",
    "aliases": [
      "mamag",
      "tarsier",
      "Tarsius syrichta"
    ],
    "summary": "A small nocturnal primate adapted for leaping and hunting in the dark.",
    "classification": "Animalia · Mammalia · Primates · Tarsiidae",
    "safety": "Wildlife; do not handle or consume.",
    "food": "not-for-consumption",
    "sections": [
      {
        "title": "Description and identification",
        "body": "A small primate with very large forward-facing eyes, long fingers and elongated hind limbs. Its tail helps balance while moving among branches. Tarsiers are not monkeys; they belong to a separate primate lineage."
      },
      {
        "title": "Habitat and behavior",
        "body": "Philippine tarsiers occur in parts of the central and southern Philippines, including Bohol and the eastern Visayas. They hunt small animals, especially arthropods, primarily at night. Vegetation structure provides perches and cover."
      },
      {
        "title": "Adaptations",
        "body": "Large eyes improve light gathering. The elongated bones of the hind foot and muscular legs allow rapid leaps. Their eyes have limited movement in the sockets, so turning the head is important when scanning their surroundings."
      },
      {
        "title": "Conservation and observation",
        "body": "Habitat disturbance and inappropriate captive conditions threaten welfare. Observe quietly at authorized sites, avoid flash photography and never attempt to handle a wild tarsier."
      }
    ],
    "facts": [
      "The name tarsier refers to its unusually elongated ankle bones.",
      "Unlike many primates, tarsiers are predatory rather than fruit-eating.",
      "Their large eyes are adapted to low-light hunting."
    ],
    "sources": [
      {
        "url": "https://www.fpe.ph/biodiversity.html/view/hit-list-philippine-biodiversity-icons-at-risk/all/0",
        "label": "Foundation for the Philippine Environment"
      },
      {
        "url": "https://www.gbif.org/species/search",
        "label": "GBIF · Taxonomic and occurrence search"
      }
    ],
    "photo": "Philippine Tarsier.jpg",
    "related": [
      "philippine-eagle",
      "golden-flying-fox"
    ]
  },
  {
    "id": "golden-flying-fox",
    "title": "Giant golden-crowned flying fox",
    "scientific": "Acerodon jubatus",
    "category": "Biology",
    "group": "Mammals",
    "aliases": [
      "fruit bat",
      "flying fox",
      "paniki"
    ],
    "summary": "A large Philippine-endemic fruit bat that helps sustain forest regeneration.",
    "classification": "Animalia · Mammalia · Chiroptera · Pteropodidae",
    "safety": "Protected wildlife; avoid contact.",
    "food": "not-for-consumption",
    "sections": [
      {
        "title": "Description",
        "body": "A large fruit bat with dark wings and a contrasting golden or yellowish area on the head and neck. Size and coloration alone do not reliably distinguish it from all other flying foxes."
      },
      {
        "title": "Ecology",
        "body": "Fruit bats consume plant material and can disperse seeds between forest patches. They rest in roosting groups and travel to feeding areas. This movement connects trees and helps natural regeneration."
      },
      {
        "title": "Safety and conservation",
        "body": "Habitat destruction and hunting threaten this Philippine-endemic species. Never touch a bat, even if it appears injured. Bat bites and scratches require prompt medical evaluation. Contact wildlife authorities for an animal in distress."
      },
      {
        "title": "Observation",
        "body": "Use distant viewing and avoid disturbing roosts. Never share exact sensitive roost locations publicly."
      }
    ],
    "facts": [
      "Bats are mammals capable of sustained powered flight.",
      "Fruit bats can transport seeds away from parent trees.",
      "Flying foxes do not resemble foxes because of a close evolutionary relationship; the name refers to their face."
    ],
    "sources": [
      {
        "url": "https://whc.unesco.org/en/tentativelists/6719/",
        "label": "UNESCO · Samar Island Natural Park"
      },
      {
        "url": "https://www.gbif.org/species/search",
        "label": "GBIF · Species search"
      }
    ],
    "photo": "A Giant Golden-Crowned Flying Fox (Acerodon jubatus) spreading its wings in the Philippines.jpg",
    "related": [
      "philippine-tarsier",
      "forest-ecosystems"
    ]
  },
  {
    "id": "philippine-crocodile",
    "title": "Philippine crocodile",
    "scientific": "Crocodylus mindorensis",
    "category": "Biology",
    "group": "Reptiles",
    "aliases": [
      "buwaya",
      "Mindoro crocodile"
    ],
    "summary": "A threatened freshwater crocodile found only in the Philippines.",
    "classification": "Animalia · Reptilia · Crocodylia · Crocodylidae",
    "safety": "Dangerous wild animal; maintain distance.",
    "food": "not-for-consumption",
    "sections": [
      {
        "title": "Identification",
        "body": "A freshwater crocodilian with a broad snout, armored back and strong muscular tail. Identification from a distance can be difficult and should never require approaching a crocodile."
      },
      {
        "title": "Habitat and diet",
        "body": "Associated with freshwater environments such as rivers, marshes and lakes. As an opportunistic predator it is part of aquatic food webs. Suitable nesting and freshwater habitat are important for survival."
      },
      {
        "title": "Reproduction and conservation",
        "body": "Females lay eggs in nests and may guard young. This species is critically endangered. Habitat degradation and human conflict are major concerns."
      },
      {
        "title": "Human safety",
        "body": "Never approach a crocodile, its nest or an unfamiliar waterway to photograph it. Follow local access restrictions and report sightings to relevant wildlife authorities. Do not swim in known crocodile habitat."
      }
    ],
    "facts": [
      "Crocodilians breathe air despite spending much of their time in water.",
      "The tail is a major source of propulsion during swimming.",
      "Philippine crocodiles are distinct from saltwater crocodiles."
    ],
    "sources": [
      {
        "url": "https://whc.unesco.org/en/tentativelists/6719/",
        "label": "UNESCO · Samar Island Natural Park"
      },
      {
        "url": "https://www.fpe.ph/biodiversity.html/view/hit-list-philippine-biodiversity-icons-at-risk/all/0",
        "label": "FPE · Biodiversity icons"
      }
    ],
    "photo": "Philippine Crocodile (Crocodylus mindorensis).jpg",
    "related": [
      "sailfin-lizard",
      "forest-ecosystems"
    ]
  },
  {
    "id": "sailfin-lizard",
    "title": "Philippine sailfin lizard",
    "scientific": "Hydrosaurus pustulatus",
    "category": "Biology",
    "group": "Reptiles",
    "aliases": [
      "sailfin dragon",
      "ibid"
    ],
    "summary": "A semiaquatic lizard associated with Philippine waterways and vegetation.",
    "classification": "Animalia · Reptilia · Squamata · Agamidae",
    "safety": "Observe wildlife without handling.",
    "food": "not-for-consumption",
    "sections": [
      {
        "title": "Identification",
        "body": "A large agamid lizard with a long tail and conspicuous crest, particularly in mature males. The sail-like structure contributes to its distinctive silhouette. Young animals may have a different appearance."
      },
      {
        "title": "Habitat and behavior",
        "body": "Often associated with vegetation near freshwater. It can swim and uses branches or other elevated perches. Its diet can include plant material and small animals."
      },
      {
        "title": "Ecology and protection",
        "body": "Riparian vegetation connects water and forest habitat. Habitat degradation and wildlife collection can harm populations. Do not attempt to catch specimens or assume that an online image establishes the precise species."
      },
      {
        "title": "Observation",
        "body": "Observe quietly from a safe bank without entering unfamiliar water. Record general habitat and visible features for a naturalist rather than disturbing the animal."
      }
    ],
    "facts": [
      "The conspicuous sail is especially developed in mature males.",
      "Its long tail helps with movement in water.",
      "Lizards in the same genus can look similar."
    ],
    "sources": [
      {
        "url": "https://whc.unesco.org/en/tentativelists/6719/",
        "label": "UNESCO · Samar Island Natural Park"
      },
      {
        "url": "https://commons.wikimedia.org/wiki/Category:Hydrosaurus_pustulatus",
        "label": "Wikimedia Commons · Taxon media"
      }
    ],
    "photo": "Blijdorp - Hydrosaurus pustulatus.jpg",
    "related": [
      "philippine-crocodile",
      "forest-ecosystems"
    ]
  },
  {
    "id": "malunggay",
    "title": "Malunggay",
    "scientific": "Moringa oleifera",
    "category": "Biology",
    "group": "Plants",
    "aliases": [
      "kalamunggay",
      "moringa",
      "drumstick tree"
    ],
    "summary": "A cultivated tropical tree with leaves and immature pods used as food.",
    "classification": "Plantae · Brassicales · Moringaceae",
    "safety": "Documented food use: known cultivated leaves and young pods; other parts are not covered.",
    "food": "food",
    "sections": [
      {
        "title": "Identification",
        "body": "A small to medium tree with compound leaves composed of many rounded leaflets, pale flowers and long slender seed pods. Branches and foliage may vary with pruning and growing conditions. Confirm identity through multiple features and a reliable botanical source."
      },
      {
        "title": "Habitat and growth",
        "body": "Cultivated widely in tropical regions, including Philippine home gardens. It favors warm conditions and well-drained soil. Pruning can encourage accessible new growth."
      },
      {
        "title": "Food use",
        "body": "Leaves and immature pods from a known cultivated food plant are used in meals. Wash using safe water and prepare according to familiar food-safe practices. This does not establish that roots, bark, concentrated extracts or unknown wild specimens are safe."
      },
      {
        "title": "Nutrition and limitations",
        "body": "Leaves contain nutrients, but composition depends on growing and preparation conditions. Do not treat the plant as a cure for disease or a substitute for prescribed medication. People with specific dietary restrictions should seek individualized advice."
      },
      {
        "title": "Cultivation",
        "body": "Grow from appropriate planting material in suitable soil with adequate light. Avoid contaminated soil, untreated wastewater and unapproved pesticides. Seek local agricultural guidance for crop-specific questions."
      }
    ],
    "facts": [
      "The long pods give the plant its English name, drumstick tree.",
      "Its leaves are compound rather than a single large blade.",
      "The species is grown in home gardens across many tropical countries."
    ],
    "sources": [
      {
        "url": "https://powo.science.kew.org/",
        "label": "Kew · Plants of the World Online"
      },
      {
        "url": "https://ati.da.gov.ph/",
        "label": "DA Agricultural Training Institute"
      }
    ],
    "photo": "Kalamunggay (Moringa oleifera), Philippines.jpg",
    "related": [
      "coconut",
      "cassava",
      "taro"
    ]
  },
  {
    "id": "coconut",
    "title": "Coconut palm",
    "scientific": "Cocos nucifera",
    "category": "Biology",
    "group": "Plants",
    "aliases": [
      "lubi",
      "niyog",
      "coconut"
    ],
    "summary": "A tropical palm whose fruit, fibers and other parts have many documented uses.",
    "classification": "Plantae · Arecales · Arecaceae",
    "safety": "Documented food use: properly sourced coconut water and kernel.",
    "food": "food",
    "sections": [
      {
        "title": "Identification",
        "body": "A tall palm with a single trunk, long feather-like leaves and large fruits borne in clusters beneath the crown. The fruit has a fibrous outer layer and a hard inner shell."
      },
      {
        "title": "Botany and reproduction",
        "body": "The coconut is botanically a drupe rather than a true nut. Its fibrous husk helps protect the seed. The white kernel and liquid are forms of endosperm that support the developing plant."
      },
      {
        "title": "Food and practical uses",
        "body": "Known safe coconut water and kernel are used as food. Mature kernel is processed into coconut milk and oil, while husk fibers can be used for coir products. Do not consume spoiled or contaminated fruits, or rely on coconut water as a replacement for a medically appropriate rehydration plan."
      },
      {
        "title": "Hazards",
        "body": "Falling coconuts and fronds can cause serious injury. Do not climb palms or stand beneath damaged trees in strong winds. Use safely harvested produce and appropriate tools."
      }
    ],
    "facts": [
      "The edible white flesh is seed endosperm.",
      "The fibrous fruit can float.",
      "Coir is made from the husk rather than the hard inner shell."
    ],
    "sources": [
      {
        "url": "https://powo.science.kew.org/",
        "label": "Kew · Botanical taxonomy"
      },
      {
        "url": "https://www.pca.gov.ph/",
        "label": "Philippine Coconut Authority"
      }
    ],
    "photo": "Cocosnucifera.jpg",
    "related": [
      "malunggay",
      "taro",
      "cassava"
    ]
  },
  {
    "id": "cassava",
    "title": "Cassava",
    "scientific": "Manihot esculenta",
    "category": "Biology",
    "group": "Plants",
    "aliases": [
      "kamoteng kahoy",
      "balanghoy",
      "yuca"
    ],
    "summary": "A tropical root crop that requires validated food processing to reduce naturally occurring toxins.",
    "classification": "Plantae · Malpighiales · Euphorbiaceae",
    "safety": "Conditional food use; raw or inadequately processed cassava can cause cyanide poisoning.",
    "food": "conditional",
    "sections": [
      {
        "title": "Description",
        "body": "A cultivated shrub with palmately divided leaves and enlarged starch-rich storage roots. Appearance varies among cultivars. The common name and leaf shape are not enough to establish a safe food variety."
      },
      {
        "title": "Food safety",
        "body": "Cassava contains cyanogenic compounds that can release cyanide. The amount differs by variety and growing conditions. Do not eat raw cassava, taste an unidentified root to test safety, or assume ordinary boiling alone makes every variety safe. Use known food-grade varieties and locally validated processing guidance."
      },
      {
        "title": "Agriculture and uses",
        "body": "The roots supply starch for many staple foods and processed products. Food-grade commercial products are prepared using appropriate processing standards. Leaves also contain potentially harmful compounds; they are not covered by the root preparation guidance."
      },
      {
        "title": "If poisoning is suspected",
        "body": "Seek emergency medical care promptly for symptoms after consumption such as severe weakness, vomiting, breathing difficulty or altered consciousness. Inform clinicians of the food and timing. Do not induce vomiting or try improvised antidotes."
      }
    ],
    "facts": [
      "Cassava stores carbohydrates in enlarged roots, not a stem tuber.",
      "Its starch is used to make tapioca.",
      "A familiar crop can contain natural toxins even when it looks healthy."
    ],
    "sources": [
      {
        "url": "https://nnc.gov.ph/mindanao-region/natural-toxins-found-in-foods-and-how-to-avoid-intake/",
        "label": "Philippine National Nutrition Council"
      },
      {
        "url": "https://www.who.int/news-room/fact-sheets/detail/natural-toxins-in-food",
        "label": "WHO · Natural toxins in food"
      },
      {
        "url": "https://nnc.gov.ph/mindanao-region/the-poisonous-side-of-cassava/",
        "label": "NNC · Cassava safety"
      }
    ],
    "photo": "Cassava (Manihot esculenta).jpg",
    "related": [
      "taro",
      "malunggay"
    ]
  },
  {
    "id": "taro",
    "title": "Taro",
    "scientific": "Colocasia esculenta",
    "category": "Biology",
    "group": "Plants",
    "aliases": [
      "gabi",
      "taro"
    ],
    "summary": "A cultivated aroid with starchy corms and some traditionally used leaves.",
    "classification": "Plantae · Alismatales · Araceae",
    "safety": "Conditional food use; raw or improperly prepared material can irritate tissues.",
    "food": "conditional",
    "sections": [
      {
        "title": "Identification",
        "body": "A large-leaved herb with a shield-like leaf blade and long petiole. A swollen underground corm stores energy. Other aroids can resemble taro, including plants not suitable for food."
      },
      {
        "title": "Growth and ecology",
        "body": "Cultivated in warm regions in wet or suitably irrigated conditions depending on variety. Corms and vegetative planting material can produce new plants."
      },
      {
        "title": "Food safety",
        "body": "Known edible cultivars have documented food uses, but raw or underprepared tissues contain irritating calcium oxalate crystals. Use identified cultivated food-grade produce and established safe preparation methods. Do not use wild elephant-ear plants as substitutes or rely on taste to identify them."
      },
      {
        "title": "Practical distinction",
        "body": "Taro is a corm crop; the underground storage organ is a modified stem rather than a root like cassava. Cultivation and drainage requirements depend on variety and local conditions."
      }
    ],
    "facts": [
      "A taro corm is a modified underground stem.",
      "Some taro leaves shed water readily.",
      "Several related aroids have large superficially similar leaves."
    ],
    "sources": [
      {
        "url": "https://powo.science.kew.org/",
        "label": "Kew · Botanical taxonomy"
      },
      {
        "url": "https://www.who.int/news-room/fact-sheets/detail/natural-toxins-in-food",
        "label": "WHO · Natural toxins in food"
      },
      {
        "url": "https://ati.da.gov.ph/",
        "label": "DA Agricultural Training Institute"
      }
    ],
    "photo": "Taro (Colocasia esculenta).jpg",
    "related": [
      "cassava",
      "coconut"
    ]
  },
  {
    "id": "octopuses",
    "title": "Octopuses",
    "scientific": "Octopoda",
    "category": "Biology",
    "group": "Marine life",
    "aliases": [
      "octopus",
      "pugita",
      "cephalopod"
    ],
    "summary": "Marine mollusks with eight arms, complex nervous systems and remarkable camouflage.",
    "classification": "Animalia · Mollusca · Cephalopoda · Octopoda",
    "safety": "Food use varies by species and supply; never handle unidentified marine animals.",
    "food": "conditional",
    "sections": [
      {
        "title": "Anatomy",
        "body": "Octopuses have eight muscular arms with suckers, a soft mantle, a beak and a siphon. Most lack a rigid external skeleton. This body plan allows flexible movement and manipulation of objects."
      },
      {
        "title": "Circulation and respiration",
        "body": "Three hearts move blood through the gills and the rest of the body. Hemocyanin is a copper-containing oxygen-carrying protein. Octopuses can move by crawling or by expelling water through the siphon."
      },
      {
        "title": "Behavior and ecology",
        "body": "Many species use camouflage, changing color and sometimes skin texture. They hunt prey and can hide in crevices. Species vary in habitat, size and behavior."
      },
      {
        "title": "Human safety",
        "body": "Some octopuses are consumed from regulated food supplies, but this group includes highly venomous species. Do not handle an unidentified octopus or treat a photograph as a food-safety assessment. A suspected marine envenomation requires emergency medical care."
      }
    ],
    "facts": [
      "An octopus has three hearts.",
      "Many neurons are located in the arms.",
      "Copper-containing hemocyanin can make oxygenated blood appear blue."
    ],
    "sources": [
      {
        "url": "https://www.noaa.gov/stories/love-is-in-air-and-sea-5-facts-about-the-affections-of-marine-creatures",
        "label": "NOAA · Octopus circulation"
      },
      {
        "url": "https://oceanservice.noaa.gov/",
        "label": "NOAA Ocean Service"
      }
    ],
    "photo": "Octopus vulgaris close up.jpg",
    "related": [
      "forest-ecosystems",
      "taxonomy"
    ]
  },
  {
    "id": "oyster-mushroom",
    "title": "Oyster mushroom",
    "scientific": "Pleurotus ostreatus",
    "category": "Biology",
    "group": "Fungi",
    "aliases": [
      "oyster fungus",
      "mushroom",
      "kabute"
    ],
    "summary": "A wood-decomposing fungus widely cultivated as a food mushroom.",
    "classification": "Fungi · Basidiomycota · Agaricales · Pleurotaceae",
    "safety": "Food use limited to reliably identified cultivated food-grade mushrooms.",
    "food": "conditional",
    "sections": [
      {
        "title": "Description",
        "body": "Oyster mushrooms often form overlapping fan-shaped caps with gills running toward an off-center or lateral attachment. Color and form vary with growing conditions. Similar-looking wild fungi may not be safe."
      },
      {
        "title": "Life cycle",
        "body": "The visible mushroom is a reproductive structure. Much of the organism exists as a network of microscopic filaments called mycelium within suitable material. Spores are produced on the fruiting body."
      },
      {
        "title": "Ecology and cultivation",
        "body": "This fungus decomposes wood and other plant material, returning nutrients to ecosystems. Commercial cultivation uses known strains and controlled substrates. Obtain planting material from reliable sources and follow hygienic growing instructions."
      },
      {
        "title": "Food safety",
        "body": "Use cultivated mushrooms from known safe food sources. Do not eat wild mushrooms based on an app, picture, odor or informal edibility test. Many toxic fungi look similar to edible species. Seek medical advice promptly after suspected mushroom poisoning."
      }
    ],
    "facts": [
      "The mushroom is only part of the organism.",
      "Fungi are more closely related to animals than plants in evolutionary history.",
      "Oyster mushrooms help decompose plant fibers."
    ],
    "sources": [
      {
        "url": "https://www.who.int/news-room/fact-sheets/detail/natural-toxins-in-food",
        "label": "WHO · Natural toxins in food"
      },
      {
        "url": "https://www.fao.org/",
        "label": "FAO · Agriculture and food resources"
      },
      {
        "url": "https://www.gbif.org/species/search",
        "label": "GBIF · Species search"
      }
    ],
    "photo": "20210719 Pleurotus ostreatus 025-047.jpg",
    "related": [
      "taxonomy",
      "forest-ecosystems"
    ]
  },
  {
    "id": "taxonomy",
    "title": "Biological classification",
    "scientific": "Taxonomy",
    "category": "Biology",
    "group": "Foundations",
    "aliases": [
      "kingdom",
      "genus",
      "species",
      "scientific name"
    ],
    "summary": "The system biologists use to name and organize living organisms.",
    "classification": "Domain → Kingdom → Phylum → Class → Order → Family → Genus → Species",
    "safety": "Not an edibility or identification guarantee.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "Why classification matters",
        "body": "A common name can refer to several organisms. Scientific names provide a more precise means of referring to a taxon. Biological classification organizes organisms into groups based on shared features and evolutionary relationships."
      },
      {
        "title": "How to read a name",
        "body": "A species binomial has a genus name with an initial capital letter followed by a specific epithet in lowercase, conventionally italicized. Names can change when taxonomic evidence changes; older synonyms may remain in books and databases."
      },
      {
        "title": "Example",
        "body": "The Philippine eagle belongs to genus Pithecophaga, family Accipitridae and class Aves. The family also contains other hawks and eagles, but this does not mean all its members have identical behavior or habitats."
      },
      {
        "title": "Field application",
        "body": "Record multiple identification features, general location, habitat and the date of observation. Compare a specimen with trusted references and obtain expert confirmation for important decisions. Taxonomic names do not establish edibility or legal permission."
      }
    ],
    "facts": [
      "The two-part scientific naming convention is called binomial nomenclature.",
      "Taxonomy changes when scientists discover new evolutionary relationships.",
      "A single species may have many local common names."
    ],
    "sources": [
      {
        "url": "https://www.gbif.org/species/search",
        "label": "GBIF · Taxonomic backbone"
      },
      {
        "url": "https://powo.science.kew.org/",
        "label": "Kew · Plant taxonomy"
      }
    ],
    "photo": null,
    "related": [
      "philippine-eagle",
      "malunggay",
      "oyster-mushroom"
    ]
  },
  {
    "id": "forest-ecosystems",
    "title": "Forest ecosystems",
    "scientific": "Ecology",
    "category": "Biology",
    "group": "Foundations",
    "aliases": [
      "biodiversity",
      "food web",
      "forest",
      "endemism"
    ],
    "summary": "A network of organisms and physical conditions connected by energy and nutrient flows.",
    "classification": "Ecology · Ecosystems",
    "safety": "Observe and protect habitat.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "What is an ecosystem?",
        "body": "An ecosystem includes living organisms and their nonliving environment. Forests depend on light, water, soil, climate and interactions among producers, consumers and decomposers."
      },
      {
        "title": "Energy and nutrient flow",
        "body": "Plants convert sunlight into stored chemical energy. Herbivores and predators obtain energy through food. Fungi and other decomposers break down organic matter and release nutrients back into the environment."
      },
      {
        "title": "Philippine biodiversity",
        "body": "Island geography can isolate populations and allow distinctive lineages to evolve. Samar Island Natural Park protects extensive forest and habitat important to many endemic animals. Fragmentation can separate populations and reduce access to resources."
      },
      {
        "title": "Practical observation",
        "body": "Observe layers of vegetation, animal activity and signs of decomposition without disturbing habitat. Record general locations; avoid revealing sensitive nest or roost locations. Do not take plants or wildlife from protected sites."
      }
    ],
    "facts": [
      "Decomposers recycle nutrients rather than creating new energy.",
      "A forest food web has many interconnected feeding relationships.",
      "Endemic means naturally restricted to a particular geographic area."
    ],
    "sources": [
      {
        "url": "https://whc.unesco.org/en/tentativelists/6719/",
        "label": "UNESCO · Samar Island Natural Park"
      }
    ],
    "photo": null,
    "related": [
      "golden-flying-fox",
      "philippine-eagle",
      "oyster-mushroom"
    ]
  },
  {
    "id": "bowline",
    "title": "Bowline knot",
    "scientific": "Fixed-loop knot",
    "category": "Knots & Lashings",
    "group": "Knots",
    "aliases": [
      "bowline",
      "fixed loop",
      "rope"
    ],
    "summary": "A utility knot that creates a fixed loop at the end of a rope.",
    "classification": "Loop knot · Utility ropework",
    "safety": "Ordinary utility practice only; not life-support rigging.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "Purpose and limitations",
        "body": "A bowline forms a loop that does not normally shrink when the standing part is pulled. It can be useful for noncritical camp tasks. Security depends on rope material, correct dressing and loading; it may loosen with cyclic or unusual loading."
      },
      {
        "title": "How to tie a basic bowline",
        "body": "1. Form a small loop in the standing part, leaving enough working end.\n2. Pass the working end up through the small loop.\n3. Bring it around the standing part.\n4. Pass the working end back down through the small loop.\n5. Dress the knot, remove slack and inspect the resulting fixed loop under a light test load."
      },
      {
        "title": "Checks and mistakes",
        "body": "A finished knot should have a consistent shape and enough free tail. If you cannot verify it against an authoritative illustration, untie and practise again. Do not use this basic educational entry to support people, climb, tow vehicles or suspend heavy loads."
      }
    ],
    "facts": [
      "A bowline is often called a fixed-loop knot.",
      "The working end is the end actively moved while tying.",
      "A correctly dressed knot is easier to inspect than a tangled one."
    ],
    "sources": [
      {
        "url": "https://troopleader.scouting.org/rank-advancement-skills/campcraft/basic-knots/",
        "label": "Scouting America · Basic knots"
      }
    ],
    "photo": null,
    "related": [
      "clove-hitch",
      "square-knot"
    ]
  },
  {
    "id": "clove-hitch",
    "title": "Clove hitch",
    "scientific": "Utility hitch",
    "category": "Knots & Lashings",
    "group": "Knots",
    "aliases": [
      "clove hitch",
      "pole",
      "hitch"
    ],
    "summary": "A hitch used to attach a rope to a suitable post for ordinary noncritical tasks.",
    "classification": "Hitch · Utility ropework",
    "safety": "Not for life safety or unsupported critical loads.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "Purpose",
        "body": "A clove hitch consists of two turns around an object that cross in the middle. It can be used to start or finish certain camp lashings. It can slip, loosen or bind depending on rope, surface and loading."
      },
      {
        "title": "How to tie it around a practice post",
        "body": "1. Take the working end around a stable practice post.\n2. Cross over the standing part and take another turn around the post.\n3. Tuck the working end beneath the second turn at the crossing.\n4. Dress the turns neatly and check the hitch with gentle hand tension."
      },
      {
        "title": "Limitations",
        "body": "Do not use this as a sole critical anchor. A shifting or slippery load can change how the hitch behaves. Practise on a stationary object at ground level and compare with an authoritative illustration."
      }
    ],
    "facts": [
      "A hitch is tied to an object rather than simply joining two rope ends.",
      "The clove hitch is commonly used in camp lashings.",
      "A knot can behave differently on smooth and rough surfaces."
    ],
    "sources": [
      {
        "url": "https://troopleader.scouting.org/rank-advancement-skills/campcraft/basic-knots/",
        "label": "Scouting America · Basic knots"
      }
    ],
    "photo": null,
    "related": [
      "bowline",
      "square-knot"
    ]
  },
  {
    "id": "square-knot",
    "title": "Square knot",
    "scientific": "Reef knot",
    "category": "Knots & Lashings",
    "group": "Knots",
    "aliases": [
      "reef knot",
      "square knot",
      "binding"
    ],
    "summary": "A simple binding knot used for light, noncritical bundles.",
    "classification": "Binding knot · Utility ropework",
    "safety": "Not for joining ropes under significant or critical loads.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "Purpose",
        "body": "The square knot uses two opposite half knots. It is appropriate for binding light material in ordinary practice, not for making a reliable load-bearing bend between ropes."
      },
      {
        "title": "How to tie it",
        "body": "1. Hold one end in each hand and cross the right end over the left, then tuck it underneath.\n2. Cross the end now on the left over the one on the right, then tuck underneath.\n3. Pull gently on the ends to dress the knot symmetrically.\n4. Compare the finished knot with a reliable illustration; undo and repeat if it is not correct."
      },
      {
        "title": "Common errors",
        "body": "Repeating the same crossing direction produces a granny knot. A square knot may capsize or slip, particularly with unequal rope sizes, slippery rope or variable loading. Never use it for climbing, rescue, towing or heavy loads."
      }
    ],
    "facts": [
      "The square knot is also called a reef knot.",
      "The two crossings have opposite handedness.",
      "Its appearance can resemble an incorrectly tied granny knot."
    ],
    "sources": [
      {
        "url": "https://troopleader.scouting.org/rank-advancement-skills/campcraft/basic-knots/",
        "label": "Scouting America · Basic knots"
      }
    ],
    "photo": null,
    "related": [
      "bowline",
      "clove-hitch"
    ]
  },
  {
    "id": "tree-sparrow",
    "title": "Eurasian tree sparrow",
    "scientific": "Passer montanus",
    "category": "Biology",
    "group": "Birds",
    "aliases": [
      "maya",
      "sparrow"
    ],
    "summary": "A familiar small bird of Philippine towns, gardens and farms.",
    "classification": "Animalia · Aves · Passeriformes · Passeridae",
    "food": "not-for-consumption",
    "safety": "Observe freely living birds without capture or feeding.",
    "sections": [
      {
        "title": "Identification",
        "body": "Look for a chestnut cap, pale cheeks with a dark spot and a small dark throat patch. The short conical bill is suited to handling seeds. Male and female plumage is broadly similar, and young birds may be less sharply marked. The local name maya is applied to multiple small birds, so the name alone is not a reliable species identification."
      },
      {
        "title": "Habitat and feeding",
        "body": "Often encountered in settlements, agricultural areas and open habitats. Small seeds and grains are important foods, while insects and other small invertebrates may be taken, particularly during breeding. Birds use cavities and sheltered structures for nesting."
      },
      {
        "title": "Field observation",
        "body": "Watch from a distance and note the head pattern, bill shape and flock behavior. Compare the cheek markings with other sparrows. Keep pet cats away from wild birds, avoid touching sick birds and report unusual bird deaths to animal-health authorities."
      }
    ],
    "facts": [
      "Both sexes have very similar adult plumage.",
      "Its cheek spot is a useful distinction from many other small urban birds.",
      "The term maya does not always refer to this species."
    ],
    "sources": [
      {
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12329429/",
        "label": "Philippine bird occurrence study"
      },
      {
        "url": "https://www.gbif.org/species/search",
        "label": "GBIF · Species taxonomy and records"
      }
    ],
    "photo": "Eurasian Tree Sparrow in the Philippines.jpg",
    "related": [
      "philippine-eagle",
      "collared-kingfisher"
    ]
  },
  {
    "id": "collared-kingfisher",
    "title": "Collared kingfisher",
    "scientific": "Todiramphus chloris",
    "category": "Biology",
    "group": "Birds",
    "aliases": [
      "kingfisher",
      "collared kingfisher"
    ],
    "summary": "A blue-green and white kingfisher found in coastal and other open habitats.",
    "classification": "Animalia · Aves · Coraciiformes · Alcedinidae",
    "food": "not-for-consumption",
    "safety": "Wild bird; observe without disturbing nesting sites.",
    "sections": [
      {
        "title": "Identification",
        "body": "The broad head, strong pointed bill, contrasting pale underside and white neck collar are useful field features. Upperparts can look turquoise or greenish depending on lighting. Other kingfishers may share some of these colors; use the complete pattern and location."
      },
      {
        "title": "Habitat and diet",
        "body": "Often occurs around mangroves, coasts and suitable trees in open landscapes. It takes small animals, including crustaceans and insects, and is not restricted to catching fish. It often watches from a perch before descending toward prey."
      },
      {
        "title": "Breeding and ecological role",
        "body": "Kingfishers can use cavities for nesting, depending on the species and habitat. Protect coastal trees and natural feeding areas. Never approach a nest or play recorded calls repeatedly to attract birds for a photograph."
      }
    ],
    "facts": [
      "Not all kingfishers specialize in fish.",
      "The prominent bill is useful for capturing several kinds of prey.",
      "A white collar is a memorable field mark."
    ],
    "sources": [
      {
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12329429/",
        "label": "Philippine bird occurrence study"
      },
      {
        "url": "https://www.gbif.org/species/search",
        "label": "GBIF · Species taxonomy and records"
      }
    ],
    "photo": "Todiramphus chloris, collared kingfisher.jpg",
    "related": [
      "tree-sparrow",
      "mangroves"
    ]
  },
  {
    "id": "dugong",
    "title": "Dugong",
    "scientific": "Dugong dugon",
    "category": "Biology",
    "group": "Mammals",
    "aliases": [
      "sea cow",
      "dugong"
    ],
    "summary": "A marine mammal that depends strongly on seagrass habitats.",
    "classification": "Animalia · Mammalia · Sirenia · Dugongidae",
    "food": "not-for-consumption",
    "safety": "Protected marine wildlife; do not approach, capture or consume.",
    "sections": [
      {
        "title": "Identification and anatomy",
        "body": "A large streamlined mammal with paddle-like forelimbs, a downward-facing mouth and a broad tail with two flukes. Unlike fish, dugongs breathe air through lungs and surface regularly. The tail shape distinguishes them from the paddle-shaped tails of manatees."
      },
      {
        "title": "Habitat and diet",
        "body": "Dugongs feed mainly on seagrasses in suitable shallow coastal habitats. Healthy seagrass meadows provide feeding grounds and support many other organisms. Turbidity, coastal disturbance and damage to seagrass can reduce usable habitat."
      },
      {
        "title": "Conservation and encounters",
        "body": "Dugongs reproduce slowly and can be affected by entanglement, vessel collisions and habitat loss. Observe according to authorized local wildlife rules; never chase, feed, touch or block a surfacing animal. Report a stranded individual to competent marine authorities."
      }
    ],
    "facts": [
      "Dugongs are related to manatees.",
      "Their closest living land relatives include elephants.",
      "They are mammals despite spending their entire lives in water."
    ],
    "sources": [
      {
        "url": "https://www.cms.int/country/philippines",
        "label": "Convention on Migratory Species · Philippines"
      },
      {
        "url": "https://www.gbif.org/species/search",
        "label": "GBIF · Species taxonomy and records"
      }
    ],
    "photo": null,
    "related": [
      "green-turtle",
      "mangroves"
    ]
  },
  {
    "id": "green-turtle",
    "title": "Green sea turtle",
    "scientific": "Chelonia mydas",
    "category": "Biology",
    "group": "Reptiles",
    "aliases": [
      "pawikan",
      "green turtle"
    ],
    "summary": "A migratory marine reptile whose adults often graze seagrasses and algae.",
    "classification": "Animalia · Reptilia · Testudines · Cheloniidae",
    "food": "not-for-consumption",
    "safety": "Protected wildlife; do not collect eggs, turtles or shell material.",
    "sections": [
      {
        "title": "Identification",
        "body": "A smooth oval carapace, blunt head and paddle-like flippers suit marine swimming. The arrangement of head scales and shell scutes can help distinguish species when examined by trained observers. The name does not mean that the shell must be green."
      },
      {
        "title": "Life cycle",
        "body": "Females come ashore to lay eggs. Hatchlings enter the sea and later occupy different habitats as they grow. Adults in many populations consume substantial amounts of marine plant material, though diet varies with life stage and region."
      },
      {
        "title": "Responsible encounters",
        "body": "Keep clear of nesting turtles, hatchlings and their path to the sea. Avoid flash photography, touching, feeding and blocking surfacing turtles. Report stranded or injured animals through local wildlife authorities. Artificial lights, plastics and fishing gear can threaten turtles."
      }
    ],
    "facts": [
      "The common name refers to the color of body fat rather than the shell.",
      "Sea turtles must surface to breathe air.",
      "Nest temperatures influence offspring sex in sea turtles."
    ],
    "sources": [
      {
        "url": "https://www.cms.int/country/philippines",
        "label": "Convention on Migratory Species · Philippines"
      },
      {
        "url": "https://www.fisheries.noaa.gov/species/green-turtle",
        "label": "NOAA Fisheries · Green turtle"
      }
    ],
    "photo": "Green-sea-turtle.jpg",
    "related": [
      "dugong",
      "mangroves"
    ]
  },
  {
    "id": "whale-shark",
    "title": "Whale shark",
    "scientific": "Rhincodon typus",
    "category": "Biology",
    "group": "Fish",
    "aliases": [
      "butanding",
      "whale shark"
    ],
    "summary": "The largest living fish, feeding by filtering small organisms from seawater.",
    "classification": "Animalia · Chondrichthyes · Orectolobiformes · Rhincodontidae",
    "food": "not-for-consumption",
    "safety": "Protected wildlife; follow authorized observation rules.",
    "sections": [
      {
        "title": "Identification",
        "body": "A large broad-headed shark with white spots and stripes against a darker background. Its skeleton is largely cartilaginous, and its broad mouth lies toward the front of the head. Pattern and body form help trained observers distinguish it from other sharks."
      },
      {
        "title": "Feeding and migration",
        "body": "Whale sharks filter small organisms and other particles from the water. Feeding aggregations can occur when suitable prey is concentrated. Individuals travel across wide marine areas; observations alone do not establish where they breed."
      },
      {
        "title": "Human interaction",
        "body": "The large body and tail can injure people accidentally even though the species is a filter feeder. Do not touch, ride, chase or obstruct the animal. Avoid feeding or other activities that alter natural behavior, and follow applicable local regulations."
      }
    ],
    "facts": [
      "Whale sharks are fish, not whales.",
      "They filter food through specialized structures associated with the gills.",
      "Spot patterns are useful in individual photo-identification studies."
    ],
    "sources": [
      {
        "url": "https://www.cms.int/country/philippines",
        "label": "Convention on Migratory Species · Philippines"
      },
      {
        "url": "https://www.gbif.org/species/search",
        "label": "GBIF · Species taxonomy and records"
      }
    ],
    "photo": "Rhincodon typus.jpg",
    "related": [
      "milkfish",
      "octopuses"
    ]
  },
  {
    "id": "tree-frog",
    "title": "Common Southeast Asian tree frog",
    "scientific": "Polypedates leucomystax",
    "category": "Biology",
    "group": "Amphibians",
    "aliases": [
      "common tree frog",
      "Asiatic tree frog",
      "palaka"
    ],
    "summary": "A climbing frog encountered in suitable Philippine lowland habitats.",
    "classification": "Animalia · Amphibia · Anura · Rhacophoridae",
    "food": "not-for-consumption",
    "safety": "Do not consume or handle unidentified frogs.",
    "sections": [
      {
        "title": "Identification",
        "body": "Typically a slender frog with elongated limbs, enlarged toe pads and variable brown coloration, sometimes with longitudinal markings. Similar species and distinct lineages can be difficult to separate using appearance alone. Calls, geography and expert examination can be relevant."
      },
      {
        "title": "Habitat and behavior",
        "body": "The Philippine literature records frogs under this name in agricultural and disturbed habitats as well as forest and wetlands. They often climb vegetation and become active at night, feeding on small invertebrates."
      },
      {
        "title": "Reproduction",
        "body": "Tree frogs in this group can produce foam nests in association with water. Eggs and tadpoles develop through stages before metamorphosis into frogs. Protect breeding sites and avoid transferring frogs between habitats; this can spread pathogens."
      }
    ],
    "facts": [
      "Toe pads help the frog grip surfaces.",
      "The foam nest helps protect developing eggs.",
      "A tadpole and adult frog have very different body forms."
    ],
    "sources": [
      {
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5096358/",
        "label": "Philippine amphibians and reptiles · Mindanao survey"
      },
      {
        "url": "https://www.gbif.org/species/search",
        "label": "GBIF · Species taxonomy and records"
      }
    ],
    "photo": "Polypedates leucomystax 211967600.jpg",
    "related": [
      "banded-bullfrog",
      "forest-ecosystems"
    ]
  },
  {
    "id": "banded-bullfrog",
    "title": "Banded bullfrog",
    "scientific": "Kaloula pulchra",
    "category": "Biology",
    "group": "Amphibians",
    "aliases": [
      "Asian painted frog",
      "chubby frog"
    ],
    "summary": "A stout burrowing frog introduced to parts of the Philippines.",
    "classification": "Animalia · Amphibia · Anura · Microhylidae",
    "food": "not-for-consumption",
    "safety": "Avoid handling or eating unfamiliar amphibians.",
    "sections": [
      {
        "title": "Identification",
        "body": "A round-bodied frog with a narrow head, short limbs and contrasting pale or brownish side bands. Color and pattern vary with age and lighting. Observe its body shape and calling behavior rather than treating one marking as definitive."
      },
      {
        "title": "Ecology",
        "body": "It often shelters in soil or moist cover and can emerge after rain. It consumes small invertebrates. Introduced populations have been reported in disturbed Philippine habitats; impacts on native communities vary and require monitoring."
      },
      {
        "title": "Responsible observation",
        "body": "Do not release captive frogs, transport them to new sites or attempt to control populations without authorized guidance. Maintain basic hygiene after contact with amphibian habitat. Report observations to local biodiversity specialists when useful."
      }
    ],
    "facts": [
      "Its rounded body gives it the nickname chubby frog.",
      "The narrowmouth frog family includes many small-bodied species.",
      "Many frogs are especially active when moisture conditions improve."
    ],
    "sources": [
      {
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3591760/",
        "label": "Philippine amphibians and reptiles · Luzon survey"
      },
      {
        "url": "https://www.gbif.org/species/search",
        "label": "GBIF · Species taxonomy and records"
      }
    ],
    "photo": "Kaloula pulchra 1.jpg",
    "related": [
      "tree-frog",
      "forest-ecosystems"
    ]
  },
  {
    "id": "asian-honeybee",
    "title": "Asian honey bee",
    "scientific": "Apis cerana",
    "category": "Biology",
    "group": "Insects & Invertebrates",
    "aliases": [
      "honeybee",
      "putyokan",
      "bubuyog"
    ],
    "summary": "A social bee that visits flowers, collects nectar and pollen, and pollinates plants.",
    "classification": "Animalia · Arthropoda · Insecta · Hymenoptera · Apidae",
    "food": "not-applicable",
    "safety": "Do not disturb colonies; stings can cause severe allergic reactions.",
    "sections": [
      {
        "title": "Identification",
        "body": "A compact hairy bee with patterned abdominal bands and two pairs of wings. Pollen carried on the legs may be visible. Several bee species have similar appearances, so color alone does not confirm the species."
      },
      {
        "title": "Colony life",
        "body": "Colonies contain a reproductive queen, workers and males. Workers perform tasks including feeding larvae, gathering resources and maintaining the nest. Honey is stored carbohydrate-rich food for the colony."
      },
      {
        "title": "Pollination and safety",
        "body": "As bees move among flowers they can transfer pollen and help plants reproduce. Protect flowering habitat and avoid spraying pesticides unnecessarily. Never open an unfamiliar nest. Severe breathing problems or collapse after a sting require emergency help. Honey from a known safe food supply is distinct from collecting wild nests; honey must not be given to infants under one year."
      }
    ],
    "facts": [
      "Honey bees communicate information about food sources through movement.",
      "Worker bees are female.",
      "Pollination helps many crops produce fruit and seeds."
    ],
    "sources": [
      {
        "url": "https://www.gbif.org/species/search",
        "label": "GBIF · Species taxonomy and records"
      },
      {
        "url": "https://ati.da.gov.ph/",
        "label": "Philippine Agricultural Training Institute"
      },
      {
        "url": "https://www.cdc.gov/botulism/prevention/index.html",
        "label": "CDC · Botulism prevention"
      }
    ],
    "photo": "Apiscerana.jpg",
    "related": [
      "malunggay",
      "forest-ecosystems"
    ]
  },
  {
    "id": "aedes-mosquito",
    "title": "Yellow fever mosquito",
    "scientific": "Aedes aegypti",
    "category": "Biology",
    "group": "Insects & Invertebrates",
    "aliases": [
      "dengue mosquito",
      "lamok"
    ],
    "summary": "A container-breeding mosquito capable of transmitting dengue and other viruses.",
    "classification": "Animalia · Arthropoda · Insecta · Diptera · Culicidae",
    "food": "not-applicable",
    "safety": "Avoid bites; seek medical care for concerning illness.",
    "sections": [
      {
        "title": "Identification",
        "body": "Adults often appear dark with pale leg bands and a characteristic pale lyre-like pattern on the thorax. Related species may resemble it, and very small mosquitoes are difficult to identify without expertise."
      },
      {
        "title": "Life cycle",
        "body": "Eggs, larvae, pupae and flying adults are distinct stages. Water-holding containers can support immature stages. Females may take blood meals, while mosquitoes also use plant sugars. Infection risk cannot be judged from the appearance of a mosquito."
      },
      {
        "title": "Prevention",
        "body": "Remove unnecessary standing-water containers, cover water storage and clean containers regularly. Use effective repellents according to the label, protective clothing and screens. If fever occurs, seek clinical advice, especially for severe abdominal pain, persistent vomiting, bleeding or unusual lethargy."
      }
    ],
    "facts": [
      "Mosquito larvae and pupae develop in water.",
      "Aedes aegypti often bites during daylight hours.",
      "Only some mosquitoes carry a particular pathogen."
    ],
    "sources": [
      {
        "url": "https://www.who.int/news-room/fact-sheets/detail/dengue-and-severe-dengue",
        "label": "WHO · Dengue"
      },
      {
        "url": "https://www.gbif.org/species/search",
        "label": "GBIF · Species taxonomy and records"
      }
    ],
    "photo": "Aedes aegypti mosquito.jpg",
    "related": [
      "viruses",
      "asian-honeybee"
    ]
  },
  {
    "id": "milkfish",
    "title": "Milkfish",
    "scientific": "Chanos chanos",
    "category": "Biology",
    "group": "Fish",
    "aliases": [
      "bangus"
    ],
    "summary": "A widely cultivated food fish adapted to coastal and brackish environments.",
    "classification": "Animalia · Actinopterygii · Gonorynchiformes · Chanidae",
    "food": "food",
    "safety": "Documented food use: obtain fish from a reputable food supply; cook and store safely.",
    "sections": [
      {
        "title": "Identification",
        "body": "An elongated silvery fish with a deeply forked tail and relatively small mouth. The streamlined body is suited to sustained swimming. The species is the only living member of its family, Chanidae."
      },
      {
        "title": "Ecology and aquaculture",
        "body": "Milkfish occur in tropical marine and coastal waters. Juveniles can use suitable shallow and brackish habitats; fish farming relies on appropriate water quality and feeding. They consume small food particles and organisms rather than having the large jaws of a major fish predator."
      },
      {
        "title": "Food handling",
        "body": "Milkfish is a familiar Philippine food fish with many fine bones. Buy from reliable suppliers, maintain the cold chain, prepare on clean surfaces and cook thoroughly. Do not eat fish from polluted water or fish whose species and storage history are uncertain."
      }
    ],
    "facts": [
      "Bangus has numerous fine intermuscular bones.",
      "Its forked tail helps efficient swimming.",
      "Milkfish can tolerate a range of salinities."
    ],
    "sources": [
      {
        "url": "https://www.who.int/news-room/fact-sheets/detail/food-safety",
        "label": "WHO · Food safety"
      },
      {
        "url": "https://www.bfar.da.gov.ph/",
        "label": "Philippine Bureau of Fisheries and Aquatic Resources"
      },
      {
        "url": "https://www.gbif.org/species/search",
        "label": "GBIF · Species taxonomy and records"
      }
    ],
    "photo": "Milkfish.jpg",
    "related": [
      "whale-shark",
      "octopuses"
    ]
  },
  {
    "id": "banana",
    "title": "Cultivated bananas",
    "scientific": "Musa cultivars",
    "category": "Biology",
    "group": "Plants",
    "aliases": [
      "saging",
      "saba",
      "banana"
    ],
    "summary": "Large tropical herbs producing fruits grown for eating or cooking.",
    "classification": "Plantae · Zingiberales · Musaceae",
    "food": "food",
    "safety": "Documented food use: fruit of known cultivated food varieties.",
    "sections": [
      {
        "title": "Identification",
        "body": "Bananas look tree-like but their upright pseudostem consists of tightly overlapping leaf bases. Large elongated leaves arise from this structure. Fruit develops in clusters on a flowering stalk; cultivars differ substantially in size, seed content and color."
      },
      {
        "title": "Domestication",
        "body": "Many cultivated bananas derive from Musa acuminata and hybrids involving Musa balbisiana. Cultivated fruits are often seedless or nearly seedless, and growers propagate selected varieties vegetatively. Wild relatives may have numerous hard seeds."
      },
      {
        "title": "Food and cultivation",
        "body": "Known dessert cultivars are eaten ripe, while cooking cultivars such as saba are commonly cooked. Use food-grade produce and suitable planting material. Other tissues have different uses and are not automatically edible. Keep diseased planting material from spreading between gardens and follow agricultural advice."
      }
    ],
    "facts": [
      "A banana plant is a giant herb, not a woody tree.",
      "Botanically, a banana fruit is a berry.",
      "A fruiting pseudostem dies back and the underground plant can produce new shoots."
    ],
    "sources": [
      {
        "url": "https://powo.science.kew.org/taxon/urn%3Alsid%3Aipni.org%3Anames%3A797527-1/general-information",
        "label": "Kew · Musa acuminata"
      },
      {
        "url": "https://ati.da.gov.ph/",
        "label": "Philippine Agricultural Training Institute"
      }
    ],
    "photo": null,
    "related": [
      "sweet-potato",
      "coconut"
    ]
  },
  {
    "id": "sweet-potato",
    "title": "Sweet potato",
    "scientific": "Ipomoea batatas",
    "category": "Biology",
    "group": "Plants",
    "aliases": [
      "kamote",
      "camote",
      "talbos ng kamote"
    ],
    "summary": "A cultivated creeping plant with edible storage roots and commonly used young leaves.",
    "classification": "Plantae · Solanales · Convolvulaceae",
    "food": "food",
    "safety": "Documented food use: known cultivated roots and young leaves.",
    "sections": [
      {
        "title": "Identification",
        "body": "A trailing or creeping plant with variable heart-shaped to lobed leaves, and funnel-shaped flowers when present. The swollen storage roots may have different skin and flesh colors. Leaf appearance overlaps with other morning glories and is not sufficient to establish safe consumption."
      },
      {
        "title": "Plant structure and growth",
        "body": "The crop stores carbohydrate in enlarged roots. Many cultivated varieties are propagated from stem cuttings under suitable conditions. Growth depends on drainage, light and cultivar."
      },
      {
        "title": "Food safety",
        "body": "Use identified cultivated produce. Roots are commonly cooked; known food-grade young leaves are also prepared as vegetables. Wash with safe water, remove damaged or spoiled material and follow appropriate food preparation. Do not substitute unidentified vines or use plants exposed to floodwater or unsafe chemicals."
      }
    ],
    "facts": [
      "Sweet potato is in the morning glory family.",
      "Its storage organ is a root, unlike a potato tuber.",
      "Leaf shapes can vary even within this species."
    ],
    "sources": [
      {
        "url": "https://powo.science.kew.org/taxon/urn%3Alsid%3Aipni.org%3Anames%3A1101088-2/general-information",
        "label": "Kew · Ipomoea batatas"
      },
      {
        "url": "https://ati.da.gov.ph/",
        "label": "Philippine Agricultural Training Institute"
      }
    ],
    "photo": "Leaves of Ipomoea batatas.jpg",
    "related": [
      "cassava",
      "taro"
    ]
  },
  {
    "id": "papaya",
    "title": "Papaya",
    "scientific": "Carica papaya",
    "category": "Biology",
    "group": "Plants",
    "aliases": [
      "kapayas",
      "papaya"
    ],
    "summary": "A tropical fruit plant with large divided leaves and fruits borne along its trunk.",
    "classification": "Plantae · Brassicales · Caricaceae",
    "food": "food",
    "safety": "Documented food use: ripe fruit and known culinary preparations of food-grade unripe fruit.",
    "sections": [
      {
        "title": "Identification",
        "body": "A fast-growing plant with a largely unbranched trunk, prominent leaf scars and large deeply divided leaves on long stalks. The fruits contain numerous dark seeds in a central cavity; flesh color varies with cultivar and maturity."
      },
      {
        "title": "Growth and reproduction",
        "body": "Papaya flowers vary with plant sex and reproductive form. Fruit production depends on cultivar, pollination and growing conditions. The plant favors warmth and drainage and can suffer from waterlogging and disease."
      },
      {
        "title": "Food use and precautions",
        "body": "Ripe papaya flesh is commonly eaten and green papaya is used in established cooked dishes. Use known food-grade produce, clean preparation surfaces and safe water. Latex and concentrated preparations can irritate or cause allergic reactions; do not infer medicinal benefits from traditional use."
      }
    ],
    "facts": [
      "Papaya contains enzymes that break down proteins.",
      "Its fruit has many seeds in a hollow central cavity.",
      "Leaf scars remain visible along the trunk."
    ],
    "sources": [
      {
        "url": "https://powo.science.kew.org/",
        "label": "Royal Botanic Gardens, Kew · Plant taxonomy"
      },
      {
        "url": "https://ati.da.gov.ph/",
        "label": "Philippine Agricultural Training Institute"
      }
    ],
    "photo": "Papaya Plant.jpg",
    "related": [
      "banana",
      "malunggay"
    ]
  },
  {
    "id": "oleander",
    "title": "Oleander",
    "scientific": "Nerium oleander",
    "category": "Biology",
    "group": "Plants",
    "aliases": [
      "adelfa",
      "oleander"
    ],
    "summary": "An ornamental shrub with attractive flowers but significant poisoning risk.",
    "classification": "Plantae · Gentianales · Apocynaceae",
    "food": "toxic",
    "safety": "Do not eat any part; suspected ingestion requires urgent medical assessment.",
    "sections": [
      {
        "title": "Identification",
        "body": "An evergreen shrub with narrow leathery leaves, commonly arranged opposite or in whorls, and clusters of showy flowers. Flowers may be pink, white or other cultivated colors. Related ornamentals can look similar; do not touch or taste a plant to establish its identity."
      },
      {
        "title": "Habitat and garden use",
        "body": "Oleander is grown as a decorative shrub in warm climates. Ornamental value is unrelated to edibility. Keep children and pets from accessing plant material and seek safe local garden management guidance."
      },
      {
        "title": "Toxicity and response",
        "body": "Oleander contains compounds that can affect heart function. No part should be treated as food or a home remedy. If ingestion is suspected, obtain emergency or poison-information assistance promptly and provide the name or existing photograph if known. Do not induce vomiting or experiment with home antidotes."
      }
    ],
    "facts": [
      "An attractive flower does not establish a plant's safety.",
      "Toxic ornamental plants can remain hazardous even when plant material has dried.",
      "Oleander belongs to the dogbane family."
    ],
    "sources": [
      {
        "url": "https://www.poison.org/articles/plant",
        "label": "Poison Control · Plant safety"
      },
      {
        "url": "https://powo.science.kew.org/",
        "label": "Royal Botanic Gardens, Kew · Plant taxonomy"
      }
    ],
    "photo": "Oleander (Nerium oleander) flowers.jpg",
    "related": [
      "cassava",
      "taxonomy"
    ]
  },
  {
    "id": "castor-oil-plant",
    "title": "Castor oil plant",
    "scientific": "Ricinus communis",
    "category": "Biology",
    "group": "Plants",
    "aliases": [
      "castor bean",
      "tangan-tangan"
    ],
    "summary": "A conspicuous shrub or small tree with lobed leaves and hazardous seeds.",
    "classification": "Plantae · Malpighiales · Euphorbiaceae",
    "food": "toxic",
    "safety": "Do not ingest seeds or attempt home processing; seek urgent advice after ingestion.",
    "sections": [
      {
        "title": "Identification",
        "body": "The plant has large palmately lobed leaves, upright flower clusters and distinctive seed capsules, which can be spiny or smooth. Cultivars vary in color. Observation from a safe position is preferable to collecting unfamiliar seeds."
      },
      {
        "title": "Uses and distinction",
        "body": "Castor oil is a regulated processed product used in various industries and some commercial formulations. The unprocessed plant and its seeds are not equivalent to approved finished products. Do not attempt home extraction or use plant material as a remedy."
      },
      {
        "title": "Poisoning prevention",
        "body": "Keep seeds away from children and pets. Suspected ingestion requires prompt professional poison or medical assessment even before severe symptoms appear. Do not induce vomiting, handle damaged material unnecessarily or use improvised treatments."
      }
    ],
    "facts": [
      "The common name castor bean does not make it a culinary bean.",
      "The species is in the same plant family as cassava.",
      "Its large star-shaped leaves are a striking garden feature."
    ],
    "sources": [
      {
        "url": "https://www.poison.org/articles/what-happens-if-i-eat-castor-beans-222",
        "label": "Poison Control · Castor bean poisoning"
      },
      {
        "url": "https://powo.science.kew.org/",
        "label": "Royal Botanic Gardens, Kew · Plant taxonomy"
      }
    ],
    "photo": null,
    "related": [
      "oleander",
      "cassava"
    ]
  },
  {
    "id": "mangroves",
    "title": "Mangrove ecosystems",
    "scientific": "Intertidal woody plants",
    "category": "Biology",
    "group": "Foundations",
    "aliases": [
      "bakawan",
      "mangrove",
      "coastal forest"
    ],
    "summary": "Coastal forests adapted to tidal conditions and saline or brackish water.",
    "classification": "Ecology · Intertidal ecosystems",
    "food": "not-applicable",
    "safety": "Observe without damaging habitat; not a food-identification reference.",
    "sections": [
      {
        "title": "What makes a mangrove?",
        "body": "Mangroves are an ecological group of trees and shrubs rather than a single botanical family. They tolerate coastal conditions using different adaptations, including salt management, specialized roots and reproductive strategies. Not every coastal tree is a mangrove."
      },
      {
        "title": "Roots and coastal ecology",
        "body": "Some mangroves develop prop roots, others have upward-growing breathing roots, and some use other root forms. Roots trap sediment and provide complex habitat for small animals. Vegetation can reduce wave energy in suitable conditions, but does not eliminate storm surge risk."
      },
      {
        "title": "Philippine relevance",
        "body": "Mangroves support coastal fisheries, carbon storage and biodiversity. Protecting existing diverse habitat and suitable tidal flows is important; planting in the wrong place may damage other ecosystems. Follow local conservation rules and never treat mangroves as a substitute for evacuation during a coastal hazard."
      }
    ],
    "facts": [
      "Mangroves belong to multiple plant families.",
      "Some species develop propagules that begin growing while attached to the parent.",
      "Coastal wetlands can store large amounts of carbon in their soils."
    ],
    "sources": [
      {
        "url": "https://oceanservice.noaa.gov/facts/mangroves.html",
        "label": "NOAA · Mangroves"
      },
      {
        "url": "https://www.bmb.gov.ph/",
        "label": "DENR Biodiversity Management Bureau"
      }
    ],
    "photo": null,
    "related": [
      "forest-ecosystems",
      "dugong"
    ]
  },
  {
    "id": "bread-mold",
    "title": "Food molds",
    "scientific": "Filamentous fungi",
    "category": "Biology",
    "group": "Fungi",
    "aliases": [
      "amag",
      "mold",
      "mould"
    ],
    "summary": "Microscopic fungal growth that may become visible as patches on stored food.",
    "classification": "Fungi · Multiple lineages",
    "food": "unknown",
    "safety": "Do not consume visibly moldy soft foods or unidentified molds.",
    "sections": [
      {
        "title": "Structure and growth",
        "body": "Molds grow as networks of filaments called hyphae. Visible fuzzy or colored patches can represent reproductive structures. Much of the growth can be hidden within a food item, especially in porous or moist food."
      },
      {
        "title": "Food spoilage",
        "body": "Warmth and moisture may promote mold growth. Some species produce harmful substances, and color alone cannot determine which mold is present or whether toxins have formed. Ordinary cooking does not reliably remove every toxin."
      },
      {
        "title": "Prevention and safety",
        "body": "Store food according to its label, keep storage clean and dry, and discard visibly moldy soft foods such as bread. Do not sniff mold closely. Consult food-specific safety guidance for exceptions involving intentionally cultured or certain hard foods rather than applying a blanket salvage rule."
      }
    ],
    "facts": [
      "A visible mold patch can be only part of the growth.",
      "Not all molds make the same toxins.",
      "Some fungi are deliberately used in controlled food production."
    ],
    "sources": [
      {
        "url": "https://www.who.int/news-room/fact-sheets/detail/mycotoxins",
        "label": "WHO · Mycotoxins"
      },
      {
        "url": "https://www.who.int/news-room/fact-sheets/detail/natural-toxins-in-food",
        "label": "WHO · Natural toxins in food"
      }
    ],
    "photo": null,
    "related": [
      "oyster-mushroom",
      "yeast"
    ]
  },
  {
    "id": "yeast",
    "title": "Baker's yeast",
    "scientific": "Saccharomyces cerevisiae",
    "category": "Biology",
    "group": "Fungi",
    "aliases": [
      "yeast",
      "lebadura",
      "fermentation"
    ],
    "summary": "A single-celled fungus used in controlled bread-making and other fermentation.",
    "classification": "Fungi · Ascomycota · Saccharomycetales · Saccharomycetaceae",
    "food": "food",
    "safety": "Documented food use: commercially produced food-grade yeast used as instructed.",
    "sections": [
      {
        "title": "Structure",
        "body": "Yeast cells are microscopic and have a nucleus and cellular structures typical of eukaryotes. Many cells reproduce by budding, in which a new cell develops from a parent cell."
      },
      {
        "title": "Fermentation",
        "body": "Under appropriate conditions, yeast metabolizes sugars and can release carbon dioxide and ethanol. In bread dough, trapped carbon dioxide expands the dough. The balance of nutrients, temperature and time influences the activity."
      },
      {
        "title": "Food preparation",
        "body": "Use known food-grade yeast and established recipes. Spontaneous growth of unidentified microbes in food is not equivalent to controlled fermentation. Keep utensils clean and avoid consuming food that has unexpected spoilage."
      }
    ],
    "facts": [
      "Yeast is a fungus, not a bacterium.",
      "Carbon dioxide from yeast helps dough rise.",
      "The same species has important uses in scientific research."
    ],
    "sources": [
      {
        "url": "https://www.yeastgenome.org/",
        "label": "Saccharomyces Genome Database"
      },
      {
        "url": "https://www.who.int/news-room/fact-sheets/detail/food-safety",
        "label": "WHO · Food safety"
      }
    ],
    "photo": null,
    "related": [
      "bread-mold",
      "bacteria"
    ]
  },
  {
    "id": "bacteria",
    "title": "Bacteria",
    "scientific": "Domain Bacteria",
    "category": "Biology",
    "group": "Microbiology",
    "aliases": [
      "microbes",
      "bacterium",
      "germs"
    ],
    "summary": "Microscopic single-celled organisms with enormous ecological and biological diversity.",
    "classification": "Domain Bacteria",
    "food": "not-applicable",
    "safety": "Do not culture unknown environmental or clinical organisms outside suitable supervised facilities.",
    "sections": [
      {
        "title": "Cell structure",
        "body": "Bacterial cells lack a membrane-bound nucleus. Their DNA, ribosomes and cell membranes support growth and metabolism. Cell walls and external structures vary. Shapes such as rods, spheres and spirals are useful descriptions but not reliable species identifications."
      },
      {
        "title": "Beneficial and harmful roles",
        "body": "Bacteria recycle nutrients, live in and on organisms, and participate in controlled fermentation. Some cause disease, but the majority of interactions cannot be summarized as harmful. Conditions, organism identity and host health all matter."
      },
      {
        "title": "Public health",
        "body": "Handwashing, safe water, appropriate cooking, sanitation and vaccination where available reduce specific infection risks. Antibiotics treat certain bacterial infections only when appropriately prescribed; unnecessary use can contribute to resistance. Do not use an encyclopedia article to diagnose an infection."
      }
    ],
    "facts": [
      "Bacteria have inhabited Earth for billions of years.",
      "Some bacteria can exchange genetic material.",
      "Many bacteria participate in nutrient cycling."
    ],
    "sources": [
      {
        "url": "https://www.who.int/news-room/fact-sheets/detail/antimicrobial-resistance",
        "label": "WHO · Antimicrobial resistance"
      },
      {
        "url": "https://www.who.int/news-room/fact-sheets/detail/food-safety",
        "label": "WHO · Food safety"
      }
    ],
    "photo": null,
    "related": [
      "viruses",
      "yeast"
    ]
  },
  {
    "id": "viruses",
    "title": "Viruses",
    "scientific": "Acellular infectious agents",
    "category": "Biology",
    "group": "Microbiology",
    "aliases": [
      "virus",
      "viral infection"
    ],
    "summary": "Genetic material packaged in protective structures that replicates using host cells.",
    "classification": "Virology · Acellular biological entities",
    "food": "not-applicable",
    "safety": "Health information only; do not attempt to culture viruses.",
    "sections": [
      {
        "title": "Structure",
        "body": "A virus contains genetic material, DNA or RNA, and protective protein structures; some also have a lipid envelope. Viruses do not have the complete machinery needed to reproduce independently. Replication depends on susceptible host cells."
      },
      {
        "title": "Diversity",
        "body": "Viruses infect animals, plants, fungi and microorganisms. Bacteriophages infect bacteria. The ways viruses move between hosts differ; respiratory droplets, contaminated food, contact and vectors are examples for particular viruses, not universal routes."
      },
      {
        "title": "Prevention and care",
        "body": "Protective measures depend on the disease. Vaccination, hygiene, ventilation, safe water or vector control may be useful as recommended by health authorities. Antibiotics do not treat viral infections. Seek medical advice for severe symptoms and follow disease-specific guidance."
      }
    ],
    "facts": [
      "Viruses can infect bacteria as well as animals and plants.",
      "Some viruses have RNA genomes and others have DNA genomes.",
      "A mosquito can transmit particular viruses without being a virus itself."
    ],
    "sources": [
      {
        "url": "https://www.who.int/news-room/fact-sheets/detail/dengue-and-severe-dengue",
        "label": "WHO · Dengue and viral transmission"
      },
      {
        "url": "https://www.who.int/news-room/fact-sheets/detail/antimicrobial-resistance",
        "label": "WHO · Antimicrobial resistance"
      }
    ],
    "photo": null,
    "related": [
      "bacteria",
      "aedes-mosquito"
    ]
  },
  {
    "id": "photosynthesis",
    "title": "Photosynthesis",
    "scientific": "Light-driven energy conversion",
    "category": "Biology",
    "group": "Foundations",
    "aliases": [
      "chlorophyll",
      "plant energy",
      "carbon fixation"
    ],
    "summary": "A biological process by which plants, algae and some bacteria convert light energy into chemical energy.",
    "classification": "Biology · Biochemistry · Plant physiology",
    "food": "not-applicable",
    "safety": "Educational reference.",
    "sections": [
      {
        "title": "The basic process",
        "body": "In oxygen-producing photosynthesis, light energy powers reactions that help form energy-rich compounds using carbon dioxide and water. Oxygen is released from water. Green plants carry out these reactions primarily in chloroplasts, which contain pigments including chlorophyll."
      },
      {
        "title": "A useful analogy",
        "body": "A solar-powered factory captures sunlight to run equipment, but it still needs raw materials. Similarly, plants need light, water, carbon dioxide and nutrients. The analogy is limited: a leaf is a living chemical system, not a simple electrical panel."
      },
      {
        "title": "Ecological importance",
        "body": "Photosynthesis forms the basis of many food webs by converting energy into organic matter. Plants also respire, using chemical energy for cellular activity. The balance between photosynthesis and respiration changes with light, temperature and other conditions."
      }
    ],
    "facts": [
      "The oxygen released in oxygenic photosynthesis originates from water.",
      "Plants respire both day and night.",
      "Some photosynthetic bacteria do not release oxygen."
    ],
    "sources": [
      {
        "url": "https://openstax.org/books/biology-2e/pages/8-introduction",
        "label": "OpenStax Biology 2e · Photosynthesis"
      }
    ],
    "photo": null,
    "related": [
      "forest-ecosystems",
      "mangroves"
    ]
  },
  {
    "id": "animal-classification",
    "title": "Vertebrates and invertebrates",
    "scientific": "Animalia",
    "category": "Biology",
    "group": "Foundations",
    "aliases": [
      "animals",
      "backbone",
      "vertebrate",
      "invertebrate"
    ],
    "summary": "A broad distinction between animals with vertebral columns and those without.",
    "classification": "Animalia · Comparative zoology",
    "food": "not-applicable",
    "safety": "Classification does not indicate safe handling or food use.",
    "sections": [
      {
        "title": "Vertebrates",
        "body": "Vertebrate animals include fishes, amphibians, reptiles, birds and mammals. Their body plans share evolutionary ancestry involving a supporting internal skeleton and nervous system. Individual groups have specialized adaptations for different environments."
      },
      {
        "title": "Invertebrates",
        "body": "Invertebrates include arthropods, mollusks, annelids, cnidarians and many other groups. They do not form one single evolutionary lineage separate from every vertebrate ancestor. Many have exoskeletons, shells or hydrostatic support instead of a vertebral column."
      },
      {
        "title": "How to compare",
        "body": "Compare anatomical features, reproductive strategies and ecology rather than ranking organisms as more or less advanced. An octopus, bee and earthworm are all invertebrates but have profoundly different anatomy. Classification is useful for organizing observations, not for inferring food safety."
      }
    ],
    "facts": [
      "Most described animal species are invertebrates.",
      "Birds are vertebrates with feathers.",
      "Octopuses are mollusks despite having no prominent external shell."
    ],
    "sources": [
      {
        "url": "https://openstax.org/books/biology-2e/pages/28-introduction",
        "label": "OpenStax Biology 2e · Invertebrates"
      },
      {
        "url": "https://openstax.org/books/biology-2e/pages/29-introduction",
        "label": "OpenStax Biology 2e · Vertebrates"
      }
    ],
    "photo": null,
    "related": [
      "taxonomy",
      "octopuses",
      "asian-honeybee"
    ]
  },
  {
    "id": "brown-shrike",
    "title": "Brown shrike",
    "scientific": "Lanius cristatus",
    "category": "Biology",
    "group": "Birds",
    "aliases": [
      "shrike",
      "brown shrike"
    ],
    "summary": "A small predatory songbird frequently seen on exposed perches during migration and wintering in the Philippines.",
    "classification": "Animalia · Aves · Passeriformes · Laniidae",
    "food": "not-for-consumption",
    "safety": "Observe from a distance; do not capture birds.",
    "sections": [
      {
        "title": "Identification",
        "body": "A brown-backed bird with a dark eye mask, relatively long tail and slightly hooked bill. The mask and pale underside vary by age, sex and population. Young birds can show barring. A single field mark is insufficient to separate every shrike."
      },
      {
        "title": "Feeding and migration",
        "body": "Shrikes often scan the ground from exposed perches before taking insects and other small prey. Many brown shrikes breed farther north in Asia and spend the nonbreeding season in tropical regions, including the Philippines. Seasonal movements affect when they are observed."
      },
      {
        "title": "Ecological role",
        "body": "Shrikes are predators of small animals and part of open-habitat food webs. Preserve vegetation and safe perches, observe quietly and avoid disturbing nests or using playback to repeatedly attract birds."
      }
    ],
    "facts": [
      "Despite its predatory behavior, a shrike is a songbird.",
      "Its hooked bill helps it handle prey.",
      "Migration can bring birds from temperate Asia to tropical islands."
    ],
    "sources": [
      {
        "url": "https://www.gbif.org/species/search",
        "label": "GBIF · Taxonomy and occurrence records"
      },
      {
        "url": "https://www.birdquest-tours.com/birding-tour-reports/philippines-classic-2026/",
        "label": "BirdQuest · Philippine field observations"
      }
    ],
    "photo": "Brown Shrike in the Philippines.jpg",
    "related": [
      "tree-sparrow",
      "collared-kingfisher"
    ]
  },
  {
    "id": "red-junglefowl",
    "title": "Red junglefowl",
    "scientific": "Gallus gallus",
    "category": "Biology",
    "group": "Birds",
    "aliases": [
      "labuyo",
      "junglefowl"
    ],
    "summary": "A forest-associated bird closely related to the ancestry of domestic chickens.",
    "classification": "Animalia · Aves · Galliformes · Phasianidae",
    "food": "not-for-consumption",
    "safety": "Wildlife entry; domestic poultry is a separate regulated food source.",
    "sections": [
      {
        "title": "Appearance",
        "body": "Adult males commonly have golden-red neck feathers, a red comb and curved dark tail feathers; females are more cryptically colored. Domestic and feral chickens may resemble wild junglefowl and hybridization complicates identification."
      },
      {
        "title": "Ecology",
        "body": "Junglefowl forage on the ground for plant material and invertebrates and may roost in trees. They use cover to escape predators. Habitat and behavior differ among local populations."
      },
      {
        "title": "Domestication",
        "body": "Domestic chickens descend primarily from red junglefowl, with complex domestication and genetic exchange histories. Do not infer that every free-ranging chicken is wild or that a wild bird may legally be collected. Observe without trapping or feeding."
      }
    ],
    "facts": [
      "Chickens are living birds within the dinosaur lineage.",
      "Junglefowl can fly short distances.",
      "Males and females often differ markedly in plumage."
    ],
    "sources": [
      {
        "url": "https://www.gbif.org/species/search",
        "label": "GBIF · Taxonomy and occurrence records"
      },
      {
        "url": "https://openstax.org/details/books/biology-2e",
        "label": "OpenStax · Biology 2e"
      }
    ],
    "photo": "Red Junglefowl.jpg",
    "related": [
      "brown-shrike",
      "animal-classification"
    ]
  },
  {
    "id": "long-tailed-macaque",
    "title": "Long-tailed macaque",
    "scientific": "Macaca fascicularis",
    "category": "Biology",
    "group": "Mammals",
    "aliases": [
      "unggoy",
      "crab-eating macaque"
    ],
    "summary": "A social primate found in parts of Southeast Asia, including the Philippines.",
    "classification": "Animalia · Mammalia · Primates · Cercopithecidae",
    "food": "not-for-consumption",
    "safety": "Do not feed or touch; bites and scratches require prompt medical assessment.",
    "sections": [
      {
        "title": "Identification",
        "body": "A medium-sized monkey with a long tail, grasping hands and forward-facing eyes. Fur color varies. Age, sex and local population affect appearance. It is distinct from the much smaller tarsier."
      },
      {
        "title": "Social life and feeding",
        "body": "Macaques live in groups with complex social relationships. Their adaptable diet can include fruits, seeds, invertebrates and other foods. They occupy diverse habitats, including some coastal and human-modified areas."
      },
      {
        "title": "Safe observation",
        "body": "Keep food secured and give animals room to move away. Feeding encourages human-animal conflict. Do not handle or corner a macaque; if bitten or scratched, wash the wound promptly with soap and running water and seek urgent medical advice about infection and rabies risk."
      }
    ],
    "facts": [
      "A macaque is an Old World monkey.",
      "Its hands can manipulate food and other objects.",
      "The name crab-eating macaque does not mean crabs are its only food."
    ],
    "sources": [
      {
        "url": "https://www.gbif.org/species/search",
        "label": "GBIF · Taxonomy and occurrence records"
      },
      {
        "url": "https://www.who.int/news-room/fact-sheets/detail/animal-bites",
        "label": "WHO · Animal bites"
      }
    ],
    "photo": "Long-tailed Macaque of the Philippines.jpg",
    "related": [
      "philippine-tarsier",
      "forest-ecosystems"
    ]
  },
  {
    "id": "palawan-pangolin",
    "title": "Philippine pangolin",
    "scientific": "Manis culionensis",
    "category": "Biology",
    "group": "Mammals",
    "aliases": [
      "balintong",
      "Palawan pangolin"
    ],
    "summary": "An endemic scale-covered mammal associated with Palawan and nearby islands.",
    "classification": "Animalia · Mammalia · Pholidota · Manidae",
    "food": "not-for-consumption",
    "safety": "Protected wildlife; never collect, trade or consume.",
    "sections": [
      {
        "title": "Body and adaptations",
        "body": "Overlapping keratin scales cover much of the body. Pangolins have strong claws, a long tongue and a specialized feeding system adapted to ants and termites. They are mammals, not reptiles."
      },
      {
        "title": "Ecology and conservation",
        "body": "This Philippine endemic is threatened by illegal wildlife trade and habitat loss. Its largely nocturnal habits make observations difficult. Do not share precise locations of animals or shelters publicly."
      },
      {
        "title": "Field encounters",
        "body": "Observe without touching and report animals in distress or suspected illegal trade to competent authorities. Never attempt to unroll a defensive pangolin. Conservation records are not instructions for finding or capturing wildlife."
      }
    ],
    "facts": [
      "Pangolin scales are made of keratin, like human nails.",
      "Pangolins have no teeth.",
      "A defensive pangolin can curl into a ball."
    ],
    "sources": [
      {
        "url": "https://www.gbif.org/species/search",
        "label": "GBIF · Taxonomy and occurrence records"
      },
      {
        "url": "https://www.bmb.gov.ph/",
        "label": "DENR Biodiversity Management Bureau"
      }
    ],
    "photo": null,
    "related": [
      "long-tailed-macaque",
      "forest-ecosystems"
    ]
  },
  {
    "id": "samar-cobra",
    "title": "Samar cobra",
    "scientific": "Naja samarensis",
    "category": "Biology",
    "group": "Reptiles",
    "aliases": [
      "southern Philippine cobra",
      "ibingan",
      "cobra"
    ],
    "summary": "A medically important venomous cobra native to the southern Philippines, including Samar and Leyte.",
    "classification": "Animalia · Reptilia · Squamata · Elapidae",
    "food": "not-for-consumption",
    "safety": "Venomous; never approach or handle. Suspected bite is an emergency.",
    "sections": [
      {
        "title": "Recognition and distribution",
        "body": "This cobra occurs in the southern Philippine islands, with documented records in Samar. Its hood and coloration may be noticeable, but appearance varies and many snakes are misidentified. Do not move closer to establish a species or assume a snake without an expanded hood is safe."
      },
      {
        "title": "Ecology",
        "body": "Cobras are predators and can occur in habitats where prey and shelter are available. Encounters around houses or agricultural areas call for distance and qualified assistance rather than attempts to catch or kill the animal."
      },
      {
        "title": "Safety and emergency response",
        "body": "Move away without approaching the snake and keep others clear. For any suspected venomous snakebite, seek emergency transport immediately, keep the person as still as possible and remove constricting jewelry if safe. Do not cut, suck, apply ice or use an arterial tourniquet. Do not delay care to photograph or identify the snake. Venom in the eyes requires immediate irrigation with plenty of clean water and urgent medical assessment."
      }
    ],
    "facts": [
      "Samar and northern Philippine cobras are distinct species.",
      "A hood is not a reliable universal test of venom risk.",
      "Snakes contribute to ecological food webs."
    ],
    "sources": [
      {
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12933187/",
        "label": "Amphibians and reptiles of Samar Island Natural Park"
      },
      {
        "url": "https://www.who.int/news-room/questions-and-answers/item/snakebite-envenoming",
        "label": "WHO · Snakebite envenoming"
      },
      {
        "url": "https://www.who.int/teams/control-of-neglected-tropical-diseases/snakebite-envenoming/treatment",
        "label": "WHO · Treatment"
      }
    ],
    "photo": null,
    "related": [
      "reticulated-python",
      "waray-monitor"
    ]
  },
  {
    "id": "reticulated-python",
    "title": "Reticulated python",
    "scientific": "Malayopython reticulatus",
    "category": "Biology",
    "group": "Reptiles",
    "aliases": [
      "sawa",
      "reticulated python",
      "Python reticulatus"
    ],
    "summary": "A large nonvenomous constricting snake distributed across Southeast Asia.",
    "classification": "Animalia · Reptilia · Squamata · Pythonidae",
    "food": "not-for-consumption",
    "safety": "Large snakes can cause serious injuries; never handle wild specimens.",
    "sections": [
      {
        "title": "Appearance",
        "body": "The body commonly bears a complex net-like pattern of dark outlines and pale markings. The specific pattern varies with individual and population. Size and pattern should be observed only at a safe distance."
      },
      {
        "title": "Biology",
        "body": "Pythons capture prey using muscular constriction rather than venom delivery. They are ectothermic and depend on environmental temperatures to regulate many bodily functions. The species occupies a variety of tropical habitats."
      },
      {
        "title": "Encounter safety",
        "body": "Nonvenomous does not mean harmless. Large snakes can bite and constrict; keep children and pets away. Arrange trained wildlife assistance for a snake in a building. Any bite needs appropriate medical assessment, and uncertain identification should be treated conservatively."
      }
    ],
    "facts": [
      "Reticulated refers to a net-like pattern.",
      "Pythons lay eggs.",
      "A snake can swallow prey wider than its head through specialized skull mobility."
    ],
    "sources": [
      {
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12933187/",
        "label": "Amphibians and reptiles of Samar Island Natural Park"
      },
      {
        "url": "https://www.gbif.org/species/search",
        "label": "GBIF · Taxonomy and occurrence records"
      },
      {
        "url": "https://www.who.int/news-room/questions-and-answers/item/snakebite-envenoming",
        "label": "WHO · Snakebite envenoming"
      }
    ],
    "photo": null,
    "related": [
      "samar-cobra",
      "waray-monitor"
    ]
  },
  {
    "id": "waray-monitor",
    "title": "Waray water monitor",
    "scientific": "Varanus samarensis",
    "category": "Biology",
    "group": "Reptiles",
    "aliases": [
      "bayawak",
      "halo",
      "Samar monitor lizard"
    ],
    "summary": "A Philippine water monitor documented in Samar and Leyte.",
    "classification": "Animalia · Reptilia · Squamata · Varanidae",
    "food": "not-for-consumption",
    "safety": "Wildlife; do not corner, capture or handle.",
    "sections": [
      {
        "title": "Recognition",
        "body": "A large elongated lizard with a long muscular tail, strong limbs, claws and forked tongue. Closely related monitor species can be difficult to distinguish visually. Local names may refer to multiple species."
      },
      {
        "title": "Habitat and feeding",
        "body": "Water monitors use suitable terrestrial and aquatic habitats and may eat a wide range of animal material. Their swimming ability and scavenging behavior link land and water food webs. Samar field surveys record this species in several habitat types."
      },
      {
        "title": "Observation and safety",
        "body": "Maintain distance and secure household food and waste. If an animal enters a residence, isolate people and pets from it and contact qualified wildlife assistance. Bites and scratches can cause serious injury."
      }
    ],
    "facts": [
      "Monitor lizards use their forked tongues in chemical sensing.",
      "The long tail assists swimming.",
      "Waray water monitors are distinct from several other Philippine monitor species."
    ],
    "sources": [
      {
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12933187/",
        "label": "Amphibians and reptiles of Samar Island Natural Park"
      },
      {
        "url": "https://www.gbif.org/species/search",
        "label": "GBIF · Taxonomy and occurrence records"
      }
    ],
    "photo": null,
    "related": [
      "sailfin-lizard",
      "reticulated-python"
    ]
  },
  {
    "id": "nile-tilapia",
    "title": "Nile tilapia",
    "scientific": "Oreochromis niloticus",
    "category": "Biology",
    "group": "Fish",
    "aliases": [
      "tilapia",
      "Nile tilapia"
    ],
    "summary": "A widely farmed freshwater cichlid originally native to parts of Africa and the Middle East.",
    "classification": "Animalia · Actinopterygii · Cichliformes · Cichlidae",
    "food": "food",
    "safety": "Known food-grade fish; keep chilled and cook thoroughly.",
    "sections": [
      {
        "title": "Identification",
        "body": "A laterally compressed fish with a long dorsal fin and often patterned tail. Color, stripes and body shape vary by life stage and aquaculture strain. Farmed hybrids can be difficult to distinguish visually."
      },
      {
        "title": "Reproduction and farming",
        "body": "Nile tilapia are maternal mouthbrooders: females carry fertilized eggs and young in the mouth during early development. They tolerate a range of conditions but require suitable water quality for healthy growth. Introductions can affect native aquatic communities."
      },
      {
        "title": "Food safety",
        "body": "Purchase from reliable suppliers rather than harvesting from polluted waterways. Keep raw fish separate from cooked foods, maintain refrigeration and cook appropriately. Do not release live farmed fish into natural waters without authorization."
      }
    ],
    "facts": [
      "Mouthbrooding protects early offspring.",
      "Tilapia is a common name for several related fish.",
      "Aquaculture strains may differ in coloration."
    ],
    "sources": [
      {
        "url": "https://www.seafdec.org/fisheries-country-profile-philippines/",
        "label": "SEAFDEC · Philippine fisheries profile"
      },
      {
        "url": "https://www.who.int/news-room/fact-sheets/detail/food-safety",
        "label": "WHO · Food safety"
      },
      {
        "url": "https://www.gbif.org/species/search",
        "label": "GBIF · Taxonomy and occurrence records"
      }
    ],
    "photo": "Tilapia oreochromis niloticus fish.jpg",
    "related": [
      "milkfish",
      "mud-crabs"
    ]
  },
  {
    "id": "mud-crabs",
    "title": "Mud crabs",
    "scientific": "Scylla spp.",
    "category": "Biology",
    "group": "Marine life",
    "aliases": [
      "alimango",
      "mangrove crab"
    ],
    "summary": "Large swimming crabs associated with coastal wetlands and brackish habitats.",
    "classification": "Animalia · Arthropoda · Malacostraca · Decapoda · Portunidae",
    "food": "conditional",
    "safety": "Food-grade crabs only; avoid unknown harvest areas and unsafe handling.",
    "sections": [
      {
        "title": "Anatomy",
        "body": "Mud crabs have a broad protective carapace, powerful claws and flattened hind legs adapted for swimming. Several Scylla species are commercially important and can be difficult to separate by casual inspection."
      },
      {
        "title": "Habitat and life cycle",
        "body": "Coastal wetlands, tidal channels and estuaries provide feeding and shelter. Crabs undergo a series of molts as they grow, and their larvae develop through distinct aquatic stages. Sustainable fisheries depend on suitable habitat and reproductive populations."
      },
      {
        "title": "Food and safety",
        "body": "Use responsibly sourced food-grade crabs. Follow local shellfish and seafood advisories, maintain cold storage and cook appropriately. Powerful claws can injure hands; do not attempt to capture unknown crabs. Shellfish allergies are independent of cooking."
      }
    ],
    "facts": [
      "Crabs shed their exoskeleton to grow.",
      "Mud crabs are crustaceans, not mollusks.",
      "Their last pair of legs is adapted for swimming."
    ],
    "sources": [
      {
        "url": "https://www.seafdec.org/fisheries-country-profile-philippines/",
        "label": "SEAFDEC · Philippine fisheries profile"
      },
      {
        "url": "https://www.who.int/news-room/fact-sheets/detail/food-safety",
        "label": "WHO · Food safety"
      },
      {
        "url": "https://www.gbif.org/species/search",
        "label": "GBIF · Taxonomy and occurrence records"
      }
    ],
    "photo": null,
    "related": [
      "mangroves",
      "giant-clam"
    ]
  },
  {
    "id": "giant-clam",
    "title": "True giant clam",
    "scientific": "Tridacna gigas",
    "category": "Biology",
    "group": "Marine life",
    "aliases": [
      "taklobo",
      "giant clam"
    ],
    "summary": "A large reef-associated bivalve that lives with photosynthetic symbionts.",
    "classification": "Animalia · Mollusca · Bivalvia · Cardiidae",
    "food": "not-for-consumption",
    "safety": "Conservation-sensitive wildlife; never collect live clams or shells without lawful authorization.",
    "sections": [
      {
        "title": "Structure",
        "body": "Two large hinged shell valves protect soft tissues. The exposed mantle can contain brightly colored patterns, but color does not reliably identify every giant clam species. The clam obtains nutrients through both filter feeding and its symbiotic association with algae."
      },
      {
        "title": "Reef ecology",
        "body": "Giant clams occupy suitable shallow tropical marine habitats with adequate light. Their photosynthetic partners benefit from light reaching the mantle. Reef disturbance, sedimentation and harvest threaten populations."
      },
      {
        "title": "Conservation",
        "body": "Observe without touching, forcing the shell or standing on the reef. Clam shells and meat have historically been harvested, contributing to conservation concerns. Do not treat this article as permission to collect or consume wildlife."
      }
    ],
    "facts": [
      "Giant clams are among the largest living bivalves.",
      "They contain photosynthetic symbionts.",
      "Bivalves have two shell valves."
    ],
    "sources": [
      {
        "url": "https://cd2-www.fisheries.noaa.gov/species/true-giant-clam/overview",
        "label": "NOAA Fisheries · True giant clam"
      },
      {
        "url": "https://www.gbif.org/species/search",
        "label": "GBIF · Taxonomy and occurrence records"
      }
    ],
    "photo": "Tridacna gigas.jpg",
    "related": [
      "coral-reefs",
      "mud-crabs"
    ]
  },
  {
    "id": "coral-reefs",
    "title": "Reef-building corals",
    "scientific": "Scleractinia",
    "category": "Biology",
    "group": "Marine life",
    "aliases": [
      "coral",
      "coral reef",
      "bahura"
    ],
    "summary": "Colonial and solitary marine animals that can build calcium-carbonate skeletons.",
    "classification": "Animalia · Cnidaria · Anthozoa · Scleractinia",
    "food": "not-applicable",
    "safety": "Avoid touching, standing on or collecting corals.",
    "sections": [
      {
        "title": "Animal, not rock",
        "body": "Coral polyps are animals with tentacles around a mouth. Many reef-building corals secrete calcium carbonate, and repeated growth contributes to reef structure. Numerous species contain photosynthetic symbiotic organisms that supply some of their energy."
      },
      {
        "title": "Reef ecosystems",
        "body": "Reefs provide complex habitats for fish, mollusks and crustaceans. Light, water quality, temperature and carbonate chemistry affect coral growth. Reef-building processes occur over generations and interact with erosion and sediment movement."
      },
      {
        "title": "Bleaching and protection",
        "body": "Heat stress and other disturbances can disrupt the coral-symbiont relationship, producing bleaching. A bleached coral is not necessarily dead but is stressed. Avoid contact, anchor damage and pollution; follow local marine protected-area rules."
      }
    ],
    "facts": [
      "Coral polyps are relatives of sea anemones.",
      "A reef can contain skeletons accumulated over many generations.",
      "Bleaching refers to a change in the living coral's pigmentation and symbionts."
    ],
    "sources": [
      {
        "url": "https://oceanservice.noaa.gov/facts/coral.html",
        "label": "NOAA · Corals"
      },
      {
        "url": "https://oceanservice.noaa.gov/facts/coral_bleach.html",
        "label": "NOAA · Coral bleaching"
      }
    ],
    "photo": null,
    "related": [
      "giant-clam",
      "whale-shark",
      "mangroves"
    ]
  },
  {
    "id": "sea-cucumbers",
    "title": "Sea cucumbers",
    "scientific": "Holothuroidea",
    "category": "Biology",
    "group": "Marine life",
    "aliases": [
      "balat",
      "sea cucumber"
    ],
    "summary": "Marine echinoderms with elongated bodies and important sediment-processing roles.",
    "classification": "Animalia · Echinodermata · Holothuroidea",
    "food": "conditional",
    "safety": "Some are food species, but unknown animals and unauthorized collection are unsafe.",
    "sections": [
      {
        "title": "Anatomy",
        "body": "Sea cucumbers have soft elongated bodies with modified tube feet and feeding tentacles. They are echinoderms, related to sea stars and sea urchins. Different species vary greatly in form, color and feeding behavior."
      },
      {
        "title": "Ecology",
        "body": "Many ingest sediment or suspended organic particles, helping redistribute nutrients. Their activity can influence seabed conditions. Species differ in habitat, from shallow tropical reefs to the deep sea."
      },
      {
        "title": "Food use and conservation",
        "body": "Certain species enter regulated seafood markets after specialized processing. Others are unsuitable or conservation-sensitive. Never handle unidentified specimens or rely on a general category to establish edibility. Follow applicable harvest rules and food-safety advisories."
      }
    ],
    "facts": [
      "Sea cucumbers are relatives of sea stars.",
      "Some species process sediment as they feed.",
      "They are animals, not marine vegetables."
    ],
    "sources": [
      {
        "url": "https://www.seafdec.org/fisheries-country-profile-philippines/",
        "label": "SEAFDEC · Philippine fisheries profile"
      },
      {
        "url": "https://openstax.org/details/books/biology-2e",
        "label": "OpenStax · Biology 2e"
      },
      {
        "url": "https://www.gbif.org/species/search",
        "label": "GBIF · Taxonomy and occurrence records"
      }
    ],
    "photo": null,
    "related": [
      "coral-reefs",
      "giant-clam"
    ]
  },
  {
    "id": "guava",
    "title": "Guava",
    "scientific": "Psidium guajava",
    "category": "Biology",
    "group": "Plants",
    "aliases": [
      "bayabas",
      "guava"
    ],
    "summary": "A tropical fruit tree also recognized in Philippine traditional medicinal-plant references.",
    "classification": "Plantae · Myrtales · Myrtaceae",
    "food": "food",
    "safety": "Food use: known cultivated ripe fruit. Medicinal leaves are a separate topic.",
    "sections": [
      {
        "title": "Identification",
        "body": "A small tree with opposite leaves, prominent veins, white flowers with many stamens and rounded or pear-shaped fruit. Flesh can be white or pink. Confirm identity using several features rather than a fruit image alone."
      },
      {
        "title": "Growth and food",
        "body": "Guava grows in many tropical and subtropical landscapes. Ripe food-grade fruit is eaten fresh or processed. Wash with safe water and discard spoiled fruit. The seeds are surrounded by edible fruit flesh."
      },
      {
        "title": "Traditional medicine",
        "body": "PITAHC lists bayabas among selected Philippine medicinal plants. Historical use and evidence for particular preparations must be distinguished from general claims of efficacy. Do not replace prescribed treatment or use an unknown concentrated leaf extract. Seek professional advice for medicinal use."
      }
    ],
    "facts": [
      "Guava is in the myrtle family.",
      "The conspicuous stamens give its flowers a fluffy appearance.",
      "Fruit use and medicinal use require separate safety assessments."
    ],
    "sources": [
      {
        "url": "https://pitahc.gov.ph/herbs-directory/",
        "label": "PITAHC · Philippine directory of herbs"
      },
      {
        "url": "https://powo.science.kew.org/",
        "label": "Kew · Plants of the World Online"
      }
    ],
    "photo": "Psidium guajava fruits.jpg",
    "related": [
      "papaya",
      "lagundi"
    ]
  },
  {
    "id": "lagundi",
    "title": "Lagundi",
    "scientific": "Vitex negundo",
    "category": "Biology",
    "group": "Plants",
    "aliases": [
      "five-leaved chaste tree",
      "lagundi"
    ],
    "summary": "A shrub recognized in Philippine medicinal-plant resources.",
    "classification": "Plantae · Lamiales · Lamiaceae",
    "food": "unknown",
    "safety": "Medicinal reference only; not a general edible plant or dosing guide.",
    "sections": [
      {
        "title": "Identification",
        "body": "Lagundi commonly has palmately compound leaves with several leaflets and small bluish or purple flowers. Related species and growing conditions can produce similar appearances. Use verified botanical material rather than gathering plants based on a photograph."
      },
      {
        "title": "Traditional and clinical context",
        "body": "PITAHC includes lagundi in its directory and discusses selected respiratory uses and evidence. Approved formulations have defined ingredients and instructions. These are not interchangeable with arbitrary homemade concentrations or unknown wild plants."
      },
      {
        "title": "Precautions",
        "body": "Do not treat serious breathing problems with herbal experiments. Seek medical assessment for respiratory distress, severe illness or persistent symptoms. People taking medicines, pregnant people and children should obtain appropriate professional advice before medicinal use."
      }
    ],
    "facts": [
      "The leaves often have five leaflets.",
      "Lagundi is in the mint family.",
      "A recognized medicinal plant is not automatically safe as ordinary food."
    ],
    "sources": [
      {
        "url": "https://pitahc.gov.ph/herbs-directory/",
        "label": "PITAHC · Philippine directory of herbs"
      },
      {
        "url": "https://powo.science.kew.org/",
        "label": "Kew · Plants of the World Online"
      }
    ],
    "photo": null,
    "related": [
      "guava",
      "sambong"
    ]
  },
  {
    "id": "sambong",
    "title": "Sambong",
    "scientific": "Blumea balsamifera",
    "category": "Biology",
    "group": "Plants",
    "aliases": [
      "sambong",
      "ngai camphor"
    ],
    "summary": "An aromatic herb or shrub listed in Philippine medicinal-plant references.",
    "classification": "Plantae · Asterales · Asteraceae",
    "food": "unknown",
    "safety": "Medicinal reference only; do not self-prescribe for kidney or urinary conditions.",
    "sections": [
      {
        "title": "Appearance",
        "body": "The plant has aromatic foliage, often with a hairy surface, and clusters of small yellowish flower heads. As a member of the daisy family, what looks like a single flower head is composed of small florets. Several unrelated plants can be superficially similar."
      },
      {
        "title": "Medicinal context",
        "body": "The PITAHC directory discusses traditional and studied uses of sambong, including urinary-related applications. The identity, preparation and clinical context are important. Evidence for a specific product does not establish that all home preparations are equivalent."
      },
      {
        "title": "Safety",
        "body": "Do not use sambong as a substitute for diagnosis or prescribed care. Changes in fluid balance can be medically important, particularly in kidney or cardiovascular disease. Seek clinician advice before medicinal use, especially when taking other medicines."
      }
    ],
    "facts": [
      "Sambong is in the same family as daisies.",
      "A flower head contains many smaller florets.",
      "A strong herbal aroma does not establish safety or efficacy."
    ],
    "sources": [
      {
        "url": "https://pitahc.gov.ph/herbs-directory/",
        "label": "PITAHC · Philippine directory of herbs"
      },
      {
        "url": "https://powo.science.kew.org/",
        "label": "Kew · Plants of the World Online"
      }
    ],
    "photo": null,
    "related": [
      "lagundi",
      "guava"
    ]
  },
  {
    "id": "cell-biology",
    "title": "Cells and organelles",
    "scientific": "Cell biology",
    "category": "Biology",
    "group": "Cellular biology & Genetics",
    "aliases": [
      "cell",
      "nucleus",
      "mitochondria",
      "cell membrane"
    ],
    "summary": "The cell is the fundamental structural and functional unit of living organisms.",
    "classification": "Biology · Cell structure and function",
    "food": "not-applicable",
    "safety": "Educational reference.",
    "sections": [
      {
        "title": "Basic structure",
        "body": "Cells have a membrane separating their internal environment from the surroundings, genetic material and molecular machinery that supports metabolism. Bacteria and archaea lack a membrane-bound nucleus; eukaryotic cells generally possess one and have specialized compartments."
      },
      {
        "title": "Organelles and functions",
        "body": "In many eukaryotic cells, mitochondria participate in cellular energy metabolism, ribosomes assemble proteins and the endoplasmic reticulum and Golgi apparatus contribute to processing and transport. Plant cells often have chloroplasts, a large central vacuole and a cell wall."
      },
      {
        "title": "A useful analogy",
        "body": "Think of a cell as a small coordinated factory: instructions, energy conversion, transport and boundaries must work together. Unlike a factory, cells maintain and reproduce their own complex molecular machinery. Different tissues contain cells specialized for different jobs."
      }
    ],
    "facts": [
      "Mature human red blood cells lack a nucleus.",
      "Ribosomes are found in both prokaryotic and eukaryotic cells.",
      "Mitochondria have their own genetic material."
    ],
    "sources": [
      {
        "url": "https://openstax.org/details/books/biology-2e",
        "label": "OpenStax · Biology 2e"
      }
    ],
    "photo": null,
    "related": [
      "dna",
      "bacteria",
      "photosynthesis"
    ]
  },
  {
    "id": "dna",
    "title": "DNA and genes",
    "scientific": "Deoxyribonucleic acid",
    "category": "Biology",
    "group": "Cellular biology & Genetics",
    "aliases": [
      "DNA",
      "gene",
      "chromosome",
      "genome"
    ],
    "summary": "A molecule that stores hereditary information in cellular organisms.",
    "classification": "Biology · Molecular genetics",
    "food": "not-applicable",
    "safety": "Educational reference, not genetic diagnosis.",
    "sections": [
      {
        "title": "Structure",
        "body": "DNA consists of nucleotide units containing a sugar, phosphate and a base. The familiar double helix has two complementary strands: adenine pairs with thymine, and guanine with cytosine. The order of bases carries information."
      },
      {
        "title": "Genes and chromosomes",
        "body": "Genes are DNA regions contributing to functional products, including proteins or functional RNAs. Chromosomes organize long DNA molecules with associated proteins. A genome is the full genetic material of an organism or cell in a defined context."
      },
      {
        "title": "Expression and inheritance",
        "body": "Information can be transcribed into RNA and, for protein-coding genes, translated into amino-acid sequences. Gene expression depends on regulation, cell type and environment. Most traits reflect complex interactions rather than a single deterministic gene."
      }
    ],
    "facts": [
      "DNA bases are usually abbreviated A, T, G and C.",
      "Cells of different tissues can have the same genome but express different genes.",
      "Some viruses use RNA instead of DNA as genetic material."
    ],
    "sources": [
      {
        "url": "https://openstax.org/details/books/biology-2e",
        "label": "OpenStax · Biology 2e"
      },
      {
        "url": "https://openstax.org/books/biology-2e/pages/16-introduction",
        "label": "OpenStax · Gene regulation"
      }
    ],
    "photo": null,
    "related": [
      "cell-biology",
      "natural-selection",
      "inheritance"
    ]
  },
  {
    "id": "inheritance",
    "title": "Genetic inheritance",
    "scientific": "Heredity",
    "category": "Biology",
    "group": "Cellular biology & Genetics",
    "aliases": [
      "Mendel",
      "allele",
      "dominant",
      "recessive"
    ],
    "summary": "The transmission of genetic information from one generation to another.",
    "classification": "Biology · Classical and molecular genetics",
    "food": "not-applicable",
    "safety": "Simplified educational models are not medical or ancestry predictions.",
    "sections": [
      {
        "title": "Alleles and chromosomes",
        "body": "An allele is a variant of a genetic sequence. In a typical diploid organism, many nuclear genes have two inherited copies. During meiosis, chromosome sets are reduced and reshuffled, contributing to genetic variation."
      },
      {
        "title": "Mendelian example",
        "body": "For a hypothetical single gene with two alleles A and a, if two heterozygous parents Aa produce offspring, a simple Punnett square predicts genotype probabilities of one-quarter AA, one-half Aa and one-quarter aa, assuming ordinary segregation. These are probabilities per offspring, not guaranteed counts."
      },
      {
        "title": "Beyond simple models",
        "body": "Dominance describes the relationship between alleles for a specified phenotype; it does not mean an allele is superior or common. Many traits involve multiple genes, environmental conditions, incomplete dominance or other inheritance patterns. Human health decisions require appropriate clinical interpretation."
      }
    ],
    "facts": [
      "A recessive allele can be common in a population.",
      "Siblings can inherit different combinations of parental alleles.",
      "Not every trait follows a simple dominant-recessive pattern."
    ],
    "sources": [
      {
        "url": "https://openstax.org/details/books/biology-2e",
        "label": "OpenStax · Biology 2e"
      }
    ],
    "photo": null,
    "related": [
      "dna",
      "natural-selection"
    ]
  },
  {
    "id": "natural-selection",
    "title": "Evolution and natural selection",
    "scientific": "Evolutionary biology",
    "category": "Biology",
    "group": "Cellular biology & Genetics",
    "aliases": [
      "evolution",
      "adaptation",
      "Darwin",
      "selection"
    ],
    "summary": "Changes in inherited characteristics of populations across generations.",
    "classification": "Biology · Evolution · Population genetics",
    "food": "not-applicable",
    "safety": "Educational reference.",
    "sections": [
      {
        "title": "Mechanisms",
        "body": "Evolution involves changes in genetic variation across generations. Mutation introduces variation, gene flow transfers variants between populations, drift changes frequencies through chance, and natural selection can favor inherited traits associated with reproductive success in a given environment."
      },
      {
        "title": "Selection example",
        "body": "Imagine insects with different inherited color patterns in a habitat where predators see one pattern more easily. If individuals with the less visible pattern leave more offspring, that pattern may become more common over generations. Individuals do not consciously change their genes to match the environment."
      },
      {
        "title": "Evidence and limitations",
        "body": "Fossils, comparative anatomy, geographic distributions and genetic comparisons provide evidence for evolutionary relationships. Selection has no foresight, and adaptations involve tradeoffs. Evolution does not proceed toward a predetermined perfect organism."
      }
    ],
    "facts": [
      "Evolution acts on populations over generations.",
      "Genetic drift can change populations even without a selective advantage.",
      "All living birds belong within the dinosaur evolutionary lineage."
    ],
    "sources": [
      {
        "url": "https://openstax.org/books/biology-2e/pages/18-1-understanding-evolution",
        "label": "OpenStax · Understanding evolution"
      },
      {
        "url": "https://openstax.org/details/books/biology-2e",
        "label": "OpenStax · Biology 2e"
      }
    ],
    "photo": null,
    "related": [
      "inheritance",
      "taxonomy",
      "dinosaurs"
    ]
  },
  {
    "id": "human-heart",
    "title": "Human heart and circulation",
    "scientific": "Cardiovascular system",
    "category": "Biology",
    "group": "Human anatomy",
    "aliases": [
      "heart",
      "blood",
      "artery",
      "vein",
      "circulation"
    ],
    "summary": "A muscular pump and vessel network that transport blood throughout the body.",
    "classification": "Human anatomy · Cardiovascular physiology",
    "food": "not-applicable",
    "safety": "Educational anatomy, not a diagnostic guide.",
    "sections": [
      {
        "title": "Four chambers",
        "body": "The heart has two atria that receive blood and two ventricles that pump it. Valves help maintain one-way flow. The right side pumps blood toward the lungs; the left side pumps oxygenated blood toward the body."
      },
      {
        "title": "Blood flow",
        "body": "Blood from body tissues returns through veins to the right atrium, passes to the right ventricle and travels to the lungs. It returns through pulmonary veins to the left atrium, enters the left ventricle and is pumped through the aorta. Capillaries allow exchange of substances with tissues."
      },
      {
        "title": "Electrical control and health",
        "body": "Specialized cardiac cells generate and conduct electrical impulses that coordinate contraction. The heart's own muscle receives blood through coronary vessels. Severe chest discomfort, sudden breathing difficulty or collapse requires urgent medical assessment; do not use an anatomy article to rule out serious disease."
      }
    ],
    "facts": [
      "Arteries carry blood away from the heart, not always oxygenated blood.",
      "The heart has its own electrical conduction system.",
      "Heart valves help prevent backward flow."
    ],
    "sources": [
      {
        "url": "https://openstax.org/details/books/anatomy-and-physiology-2e",
        "label": "OpenStax · Anatomy and Physiology 2e"
      },
      {
        "url": "https://openstax.org/books/biology-2e/pages/40-1-overview-of-the-circulatory-system",
        "label": "OpenStax · Circulation"
      }
    ],
    "photo": null,
    "related": [
      "human-lungs",
      "human-kidneys"
    ]
  },
  {
    "id": "human-lungs",
    "title": "Human lungs and breathing",
    "scientific": "Respiratory system",
    "category": "Biology",
    "group": "Human anatomy",
    "aliases": [
      "lungs",
      "alveoli",
      "diaphragm",
      "breathing"
    ],
    "summary": "Organs that exchange oxygen and carbon dioxide between air and blood.",
    "classification": "Human anatomy · Respiratory physiology",
    "food": "not-applicable",
    "safety": "Educational anatomy, not a diagnostic guide.",
    "sections": [
      {
        "title": "Air pathway",
        "body": "Air enters through the nose or mouth, passes the upper airway and trachea, and travels through branching bronchi and bronchioles toward microscopic air sacs called alveoli. The airway helps condition incoming air."
      },
      {
        "title": "Mechanics and gas exchange",
        "body": "During ordinary inhalation the diaphragm contracts and moves downward, expanding the chest cavity. The resulting pressure change draws air inward. Thin alveolar surfaces and nearby capillaries allow oxygen and carbon dioxide to diffuse along concentration gradients."
      },
      {
        "title": "Control and protection",
        "body": "Breathing is regulated by neural systems responsive to chemical and physical signals. Coughing and mucus clearance help protect the airway. Severe breathlessness, blue or gray lips, or altered consciousness requires emergency help, irrespective of presumed cause."
      }
    ],
    "facts": [
      "The diaphragm is a major breathing muscle.",
      "Alveoli create a large exchange surface.",
      "The right and left lungs have different numbers of lobes."
    ],
    "sources": [
      {
        "url": "https://openstax.org/details/books/anatomy-and-physiology-2e",
        "label": "OpenStax · Anatomy and Physiology 2e"
      }
    ],
    "photo": null,
    "related": [
      "human-heart",
      "cell-biology"
    ]
  },
  {
    "id": "human-kidneys",
    "title": "Human kidneys and urinary system",
    "scientific": "Renal physiology",
    "category": "Biology",
    "group": "Human anatomy",
    "aliases": [
      "kidney",
      "nephron",
      "urine",
      "glomerulus"
    ],
    "summary": "Organs that regulate body fluids, remove waste and contribute to hormonal regulation.",
    "classification": "Human anatomy · Urinary physiology",
    "food": "not-applicable",
    "safety": "Educational anatomy; urine appearance alone cannot establish kidney function.",
    "sections": [
      {
        "title": "Anatomy",
        "body": "The two kidneys normally lie toward the back of the abdomen. Each contains microscopic functional units called nephrons. Urine flows through collecting structures into the ureters, then to the bladder and out through the urethra."
      },
      {
        "title": "How nephrons work",
        "body": "Blood filtration begins at the glomerulus. The resulting fluid enters tubules where many substances and water are selectively returned to the blood, while others are secreted into the fluid. The final urine composition reflects coordinated regulation rather than simple filtering like a household sieve."
      },
      {
        "title": "Regulation and assessment",
        "body": "Kidneys help regulate electrolytes, acid-base balance, blood pressure and production of red blood cells through hormonal pathways. Kidney function cannot be reliably inferred from urine volume or appearance alone. Clinical evaluation may include blood pressure, blood tests and urine tests. Seek urgent care for severe symptoms."
      }
    ],
    "facts": [
      "The glomerulus is a network of capillaries.",
      "Most filtered water is returned to the body.",
      "Kidneys also participate in hormone regulation."
    ],
    "sources": [
      {
        "url": "https://openstax.org/details/books/anatomy-and-physiology-2e",
        "label": "OpenStax · Anatomy and Physiology 2e"
      },
      {
        "url": "https://www.niddk.nih.gov/health-information/kidney-disease/kidneys-how-they-work",
        "label": "NIDDK · Your kidneys and how they work"
      }
    ],
    "photo": null,
    "related": [
      "human-heart",
      "cell-biology"
    ]
  },
  {
    "id": "human-nervous-system",
    "title": "Human nervous system",
    "scientific": "Neurophysiology",
    "category": "Biology",
    "group": "Human anatomy",
    "aliases": [
      "brain",
      "spinal cord",
      "neuron",
      "nerves"
    ],
    "summary": "A communication system that processes information and coordinates body functions.",
    "classification": "Human anatomy · Neural physiology",
    "food": "not-applicable",
    "safety": "Educational anatomy, not a neurological diagnosis.",
    "sections": [
      {
        "title": "Organization",
        "body": "The central nervous system includes the brain and spinal cord. Peripheral nerves connect it to the rest of the body. Sensory pathways carry information inward, while motor pathways help control muscles and other effectors."
      },
      {
        "title": "Neurons and supporting cells",
        "body": "Neurons use electrical changes across their membranes and chemical or electrical communication at synapses. Supporting cells called glia contribute to insulation, metabolic support, defense and regulation. Networks rather than individual cells alone produce complex functions."
      },
      {
        "title": "Reflexes and autonomic functions",
        "body": "Some protective reflexes can be organized through spinal circuits before conscious interpretation. Autonomic pathways regulate functions including heart rate and digestion. Sudden weakness, speech difficulty, seizures or loss of consciousness can be emergencies requiring professional care."
      }
    ],
    "facts": [
      "The brain and spinal cord form the central nervous system.",
      "Many axons are insulated by myelin.",
      "A reflex need not wait for conscious decision-making."
    ],
    "sources": [
      {
        "url": "https://openstax.org/details/books/anatomy-and-physiology-2e",
        "label": "OpenStax · Anatomy and Physiology 2e"
      }
    ],
    "photo": null,
    "related": [
      "human-heart",
      "cell-biology"
    ]
  },
  {
    "id": "dinosaurs",
    "title": "Dinosaurs and their living descendants",
    "scientific": "Dinosauria",
    "category": "Biology",
    "group": "Prehistoric life",
    "aliases": [
      "dinosaur",
      "Mesozoic",
      "prehistoric animals"
    ],
    "summary": "A diverse evolutionary group that includes extinct non-avian dinosaurs and living birds.",
    "classification": "Animalia · Chordata · Reptilia · Dinosauria",
    "food": "not-applicable",
    "safety": "Fossil interpretation and natural history.",
    "sections": [
      {
        "title": "Time and diversity",
        "body": "Dinosaurs arose during the Triassic and diversified through the Jurassic and Cretaceous periods. They included small feathered animals, large predators, armored herbivores and enormous long-necked forms. Species from different periods did not necessarily live together."
      },
      {
        "title": "Extinction and survival",
        "body": "The end-Cretaceous mass extinction about 66 million years ago eliminated non-avian dinosaurs along with many other organisms. Birds survived and represent the living dinosaur lineage. Flying pterosaurs and marine reptiles such as mosasaurs were not dinosaurs."
      },
      {
        "title": "What fossils reveal",
        "body": "Bones, footprints, eggs, skin impressions and other fossils provide evidence about anatomy and behavior. Scientists compare specimens and geological context; reconstructions of soft tissues and colors vary in certainty. Fossil collecting may be regulated, so report finds through appropriate channels."
      }
    ],
    "facts": [
      "Birds are living dinosaurs.",
      "Dinosaurs existed for well over 100 million years before the end-Cretaceous extinction.",
      "Pterosaurs were flying reptiles, not dinosaurs."
    ],
    "sources": [
      {
        "url": "https://www.nhm.ac.uk/our-science/services/collections/palaeontology/dinosaurs.html",
        "label": "Natural History Museum · Dinosaur collection"
      },
      {
        "url": "https://www.nhm.ac.uk/discover/the-jurassic-period.html",
        "label": "Natural History Museum · Jurassic period"
      }
    ],
    "photo": null,
    "related": [
      "tyrannosaurus",
      "triceratops",
      "natural-selection"
    ]
  },
  {
    "id": "tyrannosaurus",
    "title": "Tyrannosaurus rex",
    "scientific": "Tyrannosaurus rex",
    "category": "Biology",
    "group": "Prehistoric life",
    "aliases": [
      "T rex",
      "T-rex",
      "tyrannosaur"
    ],
    "summary": "A large predatory theropod dinosaur from the Late Cretaceous of North America.",
    "classification": "Animalia · Dinosauria · Theropoda · Tyrannosauridae",
    "food": "not-applicable",
    "safety": "Extinct species; evidence-based fossil reconstruction.",
    "sections": [
      {
        "title": "Body plan",
        "body": "Tyrannosaurus had a large skull, powerful hind limbs, a balancing tail and relatively small forelimbs with two functional digits. Thick teeth and robust jaws are consistent with a powerful biting system. Fossils show differences between immature and adult animals."
      },
      {
        "title": "Feeding ecology",
        "body": "Fossil bite marks, teeth and fossilized digestive remains help reconstruct diet. It consumed other vertebrates and could process bone. Hunting and scavenging are not mutually exclusive strategies in living or extinct predators."
      },
      {
        "title": "Geological setting",
        "body": "T. rex lived near the end of the Cretaceous in western North America, alongside other dinosaurs including Triceratops. It did not live with every famous dinosaur: Stegosaurus lived much earlier. Exact behavior and many details of soft tissue remain uncertain."
      }
    ],
    "facts": [
      "Some fossilized dung contains fragments of bone.",
      "T. rex and Triceratops lived in overlapping time and geographic ranges.",
      "Its name means tyrant lizard king."
    ],
    "sources": [
      {
        "url": "https://www.nhm.ac.uk/discover/dino-directory/tyrannosaurus.html",
        "label": "Natural History Museum · Tyrannosaurus"
      },
      {
        "url": "https://www.nhm.ac.uk/our-science/services/collections/palaeontology/dinosaurs.html",
        "label": "Natural History Museum · Dinosaur collection"
      }
    ],
    "photo": "Tyrannosaurus rex from above.jpg",
    "related": [
      "triceratops",
      "dinosaurs"
    ]
  },
  {
    "id": "triceratops",
    "title": "Triceratops",
    "scientific": "Triceratops spp.",
    "category": "Biology",
    "group": "Prehistoric life",
    "aliases": [
      "three horned dinosaur",
      "ceratopsian"
    ],
    "summary": "A large horned herbivorous dinosaur from the Late Cretaceous of North America.",
    "classification": "Animalia · Dinosauria · Ornithischia · Ceratopsidae",
    "food": "not-applicable",
    "safety": "Extinct genus; evidence-based fossil reconstruction.",
    "sections": [
      {
        "title": "Anatomy",
        "body": "Triceratops had a large skull with two prominent brow horns, a shorter nasal horn, a bony frill and a beak. Its teeth formed dental batteries adapted for processing vegetation. Individual skull shape changed with growth."
      },
      {
        "title": "Ecology and behavior",
        "body": "This four-legged herbivore lived in environments shared with other Late Cretaceous animals. Horns and frill may have served multiple functions including display and defense. Fossils constrain possible behavior but do not reveal every detail."
      },
      {
        "title": "Fossil evidence",
        "body": "Bones with signs of injury and bite marks provide evidence of interactions, including with tyrannosaurs. Paleontologists compare multiple specimens to distinguish growth stages, individual variation and species. Illustrations should distinguish fossil evidence from artistic reconstruction."
      }
    ],
    "facts": [
      "Its name refers to its three-horned face.",
      "Triceratops used a beak and rows of teeth to process plants.",
      "Its fossils have preserved evidence of interactions with tyrannosaurs."
    ],
    "sources": [
      {
        "url": "https://www.nhm.ac.uk/discover/dino-directory/triceratops.html",
        "label": "Natural History Museum · Triceratops"
      },
      {
        "url": "https://www.nhm.ac.uk/our-science/services/collections/palaeontology/dinosaurs.html",
        "label": "Natural History Museum · Dinosaur collection"
      }
    ],
    "photo": null,
    "related": [
      "tyrannosaurus",
      "dinosaurs"
    ]
  },
  {
    "id": "human-digestion",
    "title": "Human digestive system",
    "scientific": "Gastrointestinal physiology",
    "category": "Biology",
    "group": "Human anatomy",
    "aliases": [
      "stomach",
      "intestines",
      "liver",
      "pancreas",
      "digestion"
    ],
    "summary": "Transforms food into absorbable nutrients and removes unabsorbed material.",
    "classification": "Human anatomy · Digestive physiology",
    "food": "not-applicable",
    "safety": "Educational reference, not individualized medical or identification advice.",
    "sections": [
      {
        "title": "Anatomical pathway",
        "body": "Food passes from the mouth through the pharynx and esophagus to the stomach, small intestine and large intestine, then exits through the rectum and anus. Accessory organs include salivary glands, liver, gallbladder and pancreas. Food does not pass through these accessory organs."
      },
      {
        "title": "Mechanical and chemical digestion",
        "body": "Chewing breaks food into smaller pieces. Stomach muscles mix it with acidic secretions, while enzymes break down particular molecules. In the small intestine, pancreatic secretions and bile support digestion. Bile helps disperse fats; it is not itself a digestive enzyme."
      },
      {
        "title": "Absorption and elimination",
        "body": "The small intestine has folds, villi and microvilli that increase surface area. Many absorbed nutrients enter blood, while much absorbed dietary fat enters lymphatic vessels first. The large intestine absorbs remaining water and electrolytes and contains diverse microbes."
      },
      {
        "title": "Coordination",
        "body": "Smooth muscle contractions move and mix contents. Hormonal and neural signals coordinate secretion and movement. Think of the system as a processing line with separate stations rather than a single stomach that performs every task. Severe abdominal pain, persistent vomiting or bleeding warrant medical assessment."
      }
    ],
    "facts": [
      "Most nutrient absorption occurs in the small intestine.",
      "The liver makes bile; the gallbladder stores and concentrates it.",
      "The small intestine is longer than the large intestine."
    ],
    "sources": [
      {
        "url": "https://openstax.org/books/anatomy-and-physiology-2e/pages/23-1-overview-of-the-digestive-system",
        "label": "OpenStax · Anatomy and Physiology 2e"
      }
    ],
    "photo": null,
    "related": [
      "human-liver",
      "human-endocrine",
      "human-heart"
    ]
  },
  {
    "id": "human-skeleton",
    "title": "Human skeletal system",
    "scientific": "Osteology",
    "category": "Biology",
    "group": "Human anatomy",
    "aliases": [
      "bones",
      "skeleton",
      "joints",
      "marrow"
    ],
    "summary": "Living bones and associated structures support the body, protect organs and enable movement.",
    "classification": "Human anatomy · Skeletal physiology",
    "food": "not-applicable",
    "safety": "Educational reference, not individualized medical or identification advice.",
    "sections": [
      {
        "title": "Organization",
        "body": "The axial skeleton includes the skull, vertebral column and thoracic cage. The appendicular skeleton includes the limbs and their girdles. Bones vary in form, from long limb bones to flat plates of the skull."
      },
      {
        "title": "Living tissue",
        "body": "Bone contains a mineralized extracellular matrix and living cells. Compact and trabecular bone have different architecture, balancing support and mass. Remodeling continually replaces tissue in response to physiological conditions."
      },
      {
        "title": "Joints and protection",
        "body": "Joints connect skeletal elements; mobility varies with their structure. Cartilage can reduce friction at articular surfaces. Ligaments connect bones, while tendons attach muscle to bone. The skeleton protects delicate organs and provides leverage for movement."
      },
      {
        "title": "Marrow and minerals",
        "body": "Red marrow produces blood cells. Bone also participates in mineral storage and regulation. A suspected fracture should be assessed professionally; do not attempt to straighten a deformed limb yourself."
      }
    ],
    "facts": [
      "A typical adult skeleton has 206 bones, with individual variation.",
      "Bone is living tissue that remodels.",
      "The smallest bones are found in the middle ear."
    ],
    "sources": [
      {
        "url": "https://openstax.org/books/anatomy-and-physiology-2e/pages/6-1-the-functions-of-the-skeletal-system",
        "label": "OpenStax · Anatomy and Physiology 2e"
      }
    ],
    "photo": null,
    "related": [
      "human-muscles",
      "human-blood"
    ]
  },
  {
    "id": "human-muscles",
    "title": "Human muscular system",
    "scientific": "Muscle physiology",
    "category": "Biology",
    "group": "Human anatomy",
    "aliases": [
      "muscle",
      "tendon",
      "actin",
      "myosin"
    ],
    "summary": "Contractile tissues generate movement, maintain posture and contribute to heat production.",
    "classification": "Human anatomy · Muscle physiology",
    "food": "not-applicable",
    "safety": "Educational reference, not individualized medical or identification advice.",
    "sections": [
      {
        "title": "Three muscle types",
        "body": "Skeletal muscle usually moves the skeleton under voluntary control. Cardiac muscle forms the contractile tissue of the heart. Smooth muscle occurs in structures such as blood vessels and the digestive tract, where contraction is usually involuntary."
      },
      {
        "title": "How contraction occurs",
        "body": "In skeletal muscle, actin and myosin filaments interact using energy from ATP, shortening sarcomeres. Calcium signals regulate the interaction. Motor neurons activate groups of muscle fibers called motor units. Different muscles recruit these units to produce suitable force."
      },
      {
        "title": "Movement and cooperation",
        "body": "Muscles pull through tendons and work across joints. A muscle does not push a bone directly; opposing muscle groups and external forces contribute to reverse movement. The biceps and triceps illustrate this cooperation at the elbow."
      },
      {
        "title": "Function and adaptation",
        "body": "Muscle activity contributes to heat generation. Training and inactivity influence strength and endurance over time. Recovery, nutrition and medical conditions affect adaptation. Persistent weakness or severe muscle pain requires appropriate medical evaluation."
      }
    ],
    "facts": [
      "Cardiac muscle has specialized connections coordinating contractions.",
      "A tendon is connective tissue, not muscle.",
      "Muscles can generate force without visibly changing length."
    ],
    "sources": [
      {
        "url": "https://openstax.org/books/anatomy-and-physiology-2e/pages/10-1-overview-of-muscle-tissues",
        "label": "OpenStax · Anatomy and Physiology 2e"
      }
    ],
    "photo": null,
    "related": [
      "human-skeleton",
      "human-nervous-system",
      "cell-biology"
    ]
  },
  {
    "id": "human-endocrine",
    "title": "Human endocrine system",
    "scientific": "Hormonal regulation",
    "category": "Biology",
    "group": "Human anatomy",
    "aliases": [
      "hormones",
      "thyroid",
      "insulin",
      "pituitary",
      "adrenal"
    ],
    "summary": "Hormone-producing tissues coordinate metabolism, growth, reproduction and internal balance.",
    "classification": "Human anatomy · Endocrine physiology",
    "food": "not-applicable",
    "safety": "Educational reference, not individualized medical or identification advice.",
    "sections": [
      {
        "title": "Chemical communication",
        "body": "Endocrine cells release hormones into surrounding fluid and circulation. Target cells respond through compatible receptors. Hormonal effects can be rapid or prolonged, depending on the signal and mechanism."
      },
      {
        "title": "Major organs",
        "body": "The pituitary, thyroid, parathyroids, adrenal glands, pancreatic islets and gonads participate in endocrine regulation. Other organs also release signaling substances. The hypothalamus connects neural and endocrine regulation."
      },
      {
        "title": "Feedback regulation",
        "body": "A negative feedback loop can reduce a stimulus after a regulated variable changes. For example, after a meal, rising blood glucose stimulates insulin secretion; insulin supports glucose uptake in many tissues and storage. Glucagon contributes to maintaining glucose availability between meals."
      },
      {
        "title": "Why context matters",
        "body": "Hormones act within interacting networks rather than as independent on-off switches. Symptoms alone cannot identify a hormonal imbalance. Medical diagnosis may require history, examination and appropriately timed laboratory tests."
      }
    ],
    "facts": [
      "The pancreas has both endocrine and digestive functions.",
      "Hormones act on cells with suitable receptors.",
      "Feedback loops help stabilize internal conditions."
    ],
    "sources": [
      {
        "url": "https://openstax.org/books/anatomy-and-physiology-2e/pages/17-1-an-overview-of-the-endocrine-system",
        "label": "OpenStax · Anatomy and Physiology 2e"
      }
    ],
    "photo": null,
    "related": [
      "human-digestion",
      "human-kidneys",
      "human-reproduction"
    ]
  },
  {
    "id": "human-immune",
    "title": "Lymphatic and immune systems",
    "scientific": "Immunology",
    "category": "Biology",
    "group": "Human anatomy",
    "aliases": [
      "lymph",
      "immune",
      "antibodies",
      "spleen",
      "lymph nodes"
    ],
    "summary": "A network of vessels, organs and cells that returns tissue fluid and supports defense.",
    "classification": "Human anatomy · Lymphatic and immune physiology",
    "food": "not-applicable",
    "safety": "Educational reference, not individualized medical or identification advice.",
    "sections": [
      {
        "title": "Lymphatic drainage",
        "body": "Fluid leaving blood capillaries enters tissue spaces. Lymphatic capillaries collect excess interstitial fluid and return it to the circulation through vessels and ducts. Valves and body movement help lymph flow."
      },
      {
        "title": "Organs and immune cells",
        "body": "Lymph nodes filter lymph and provide environments for immune-cell interactions. The spleen monitors blood, while the thymus supports T-cell maturation. Bone marrow produces blood cells, including precursors of immune cells."
      },
      {
        "title": "Innate and adaptive immunity",
        "body": "Innate defenses include barriers and rapid responses to threats. Adaptive responses involve B and T lymphocytes recognizing particular targets. Some B cells produce antibodies, and memory responses can improve protection during later encounters."
      },
      {
        "title": "Health and prevention",
        "body": "Inflammation is a coordinated response, not synonymous with infection. Vaccination can prepare adaptive immunity against specific pathogens. Immune function is complex; no single food or supplement can guarantee protection. Severe allergic reactions or rapidly worsening illness require urgent care."
      }
    ],
    "facts": [
      "The spleen filters blood rather than lymph.",
      "Lymphatic vessels absorb much dietary fat from the intestine.",
      "Adaptive immunity can generate memory cells."
    ],
    "sources": [
      {
        "url": "https://openstax.org/books/anatomy-and-physiology-2e/pages/21-1-anatomy-of-the-lymphatic-and-immune-systems",
        "label": "OpenStax · Anatomy and Physiology 2e"
      }
    ],
    "photo": null,
    "related": [
      "human-blood",
      "bacteria",
      "viruses"
    ]
  },
  {
    "id": "human-skin",
    "title": "Human skin and integumentary system",
    "scientific": "Integumentary physiology",
    "category": "Biology",
    "group": "Human anatomy",
    "aliases": [
      "skin",
      "hair",
      "nails",
      "sweat",
      "epidermis"
    ],
    "summary": "The body's outer covering protects tissues, senses the environment and helps regulate temperature.",
    "classification": "Human anatomy · Integumentary physiology",
    "food": "not-applicable",
    "safety": "Educational reference, not individualized medical or identification advice.",
    "sections": [
      {
        "title": "Layers",
        "body": "The epidermis forms the outer barrier and lacks blood vessels. The dermis underneath contains vessels, nerves, hair follicles and glands. Subcutaneous tissue beneath the skin helps cushion and insulate the body but is not strictly part of the skin itself."
      },
      {
        "title": "Barrier and sensation",
        "body": "Keratin-rich outer cells and lipids limit water loss and entry of harmful substances. Sensory receptors and nerve endings respond to touch, pressure, temperature and potentially damaging stimuli. Skin pigmentation involves melanin, which provides some ultraviolet protection but does not eliminate sun damage."
      },
      {
        "title": "Temperature regulation",
        "body": "Sweat evaporation can remove heat. Changes in skin blood flow influence heat transfer. High humidity reduces evaporation efficiency, which helps explain why humid weather can increase heat stress."
      },
      {
        "title": "Care and repair",
        "body": "After injury, coordinated cellular processes restore the barrier to varying degrees. Clean minor wounds appropriately and seek medical care for deep wounds, extensive burns or signs of infection. Do not diagnose a rash solely from a photograph."
      }
    ],
    "facts": [
      "The epidermis has no blood vessels.",
      "Sweat cooling depends on evaporation.",
      "Hair and nails contain keratin."
    ],
    "sources": [
      {
        "url": "https://openstax.org/books/anatomy-and-physiology-2e/pages/5-1-layers-of-the-skin",
        "label": "OpenStax · Anatomy and Physiology 2e"
      }
    ],
    "photo": null,
    "related": [
      "human-immune",
      "human-nervous-system",
      "human-blood"
    ]
  },
  {
    "id": "human-reproduction",
    "title": "Human reproductive system",
    "scientific": "Reproductive physiology",
    "category": "Biology",
    "group": "Human anatomy",
    "aliases": [
      "ovary",
      "testis",
      "uterus",
      "gametes",
      "fertilization"
    ],
    "summary": "Organ systems that produce gametes and support reproduction and development.",
    "classification": "Human anatomy · Reproductive physiology",
    "food": "not-applicable",
    "safety": "Educational reference, not individualized medical or identification advice.",
    "sections": [
      {
        "title": "Gametes and reproductive anatomy",
        "body": "Testes produce sperm and hormones; ovaries produce oocytes and hormones. Reproductive ducts and associated organs support transport and reproductive function. The uterus supports pregnancy, while other reproductive structures have distinct roles. Anatomical and developmental variation exists."
      },
      {
        "title": "Hormonal coordination",
        "body": "The hypothalamus, pituitary and gonads exchange hormonal signals. Ovarian cycles involve follicle development, possible ovulation and changes in the uterine lining. Sperm production also depends on hormonal regulation and local testicular conditions."
      },
      {
        "title": "Fertilization and development",
        "body": "Fertilization combines genetic material from gametes to form a zygote. Early cell divisions produce an embryo that may implant in the uterine lining. During pregnancy, the placenta supports exchange between maternal and fetal circulations without ordinary direct mixing of their blood."
      },
      {
        "title": "Health literacy",
        "body": "Anatomical education does not substitute for reproductive health care, contraception counseling or assessment of fertility. Persistent pain, unusual bleeding or concerns during pregnancy warrant appropriate medical guidance."
      }
    ],
    "facts": [
      "Gametes normally carry one chromosome set.",
      "The placenta is a temporary organ.",
      "Reproductive and endocrine systems are closely coordinated."
    ],
    "sources": [
      {
        "url": "https://openstax.org/books/anatomy-and-physiology-2e/pages/27-1-anatomy-and-physiology-of-the-male-reproductive-system",
        "label": "OpenStax · Anatomy and Physiology 2e"
      },
      {
        "url": "https://openstax.org/books/anatomy-and-physiology-2e/pages/27-2-anatomy-and-physiology-of-the-female-reproductive-system",
        "label": "OpenStax · Reproductive anatomy"
      }
    ],
    "photo": null,
    "related": [
      "human-endocrine",
      "meiosis",
      "inheritance"
    ]
  },
  {
    "id": "human-blood",
    "title": "Human blood and its components",
    "scientific": "Hematology",
    "category": "Biology",
    "group": "Human anatomy",
    "aliases": [
      "plasma",
      "red blood cells",
      "platelets",
      "hemoglobin"
    ],
    "summary": "A circulating connective tissue that transports substances and contributes to defense and clotting.",
    "classification": "Human anatomy · Blood physiology",
    "food": "not-applicable",
    "safety": "Educational reference, not individualized medical or identification advice.",
    "sections": [
      {
        "title": "Components",
        "body": "Plasma is the liquid portion containing water, proteins and dissolved substances. Formed elements include red blood cells, white blood cells and platelets. Their proportions and concentrations are measured in clinical blood tests."
      },
      {
        "title": "Oxygen transport",
        "body": "Red blood cells contain hemoglobin, a protein that binds oxygen. Mature human red cells lack nuclei, which helps accommodate hemoglobin but limits their ability to repair themselves. They are replaced continually from marrow."
      },
      {
        "title": "Defense and clotting",
        "body": "White blood cells include multiple types with distinct immune functions. Platelets and coagulation proteins participate in limiting blood loss after vessel injury. Clot formation is regulated because inappropriate clotting can also cause harm."
      },
      {
        "title": "Blood groups",
        "body": "ABO and Rh antigens matter in transfusion and some pregnancy-related situations. Compatibility involves laboratory testing and more than a simple donor-recipient chart. Never attempt unsupervised blood transfusion."
      }
    ],
    "facts": [
      "Mature human red blood cells usually lack nuclei.",
      "Platelets are cell fragments.",
      "Plasma is mostly water."
    ],
    "sources": [
      {
        "url": "https://openstax.org/books/anatomy-and-physiology-2e/pages/18-1-an-overview-of-blood",
        "label": "OpenStax · Anatomy and Physiology 2e"
      }
    ],
    "photo": null,
    "related": [
      "human-heart",
      "human-immune",
      "human-skeleton"
    ]
  },
  {
    "id": "human-liver",
    "title": "Human liver and bile",
    "scientific": "Hepatic physiology",
    "category": "Biology",
    "group": "Human anatomy",
    "aliases": [
      "liver",
      "bile",
      "gallbladder",
      "metabolism"
    ],
    "summary": "An organ that processes absorbed substances, synthesizes proteins and produces bile.",
    "classification": "Human anatomy · Digestive and metabolic physiology",
    "food": "not-applicable",
    "safety": "Educational reference, not individualized medical or identification advice.",
    "sections": [
      {
        "title": "Location and circulation",
        "body": "The liver lies mainly in the upper right abdomen. It receives blood from the hepatic artery and the portal vein, which carries absorbed substances from digestive organs. Blood passes through specialized microscopic channels before leaving through hepatic veins."
      },
      {
        "title": "Metabolic roles",
        "body": "Liver cells help regulate nutrient storage and availability, process many substances and synthesize important plasma proteins. They convert nitrogen-containing waste into urea, which the kidneys can excrete. These coordinated processes are more complex than a generic detox filter."
      },
      {
        "title": "Bile and digestion",
        "body": "Bile made by the liver travels through ducts; the gallbladder stores and concentrates it. Bile salts help disperse fats into small droplets, increasing access for digestive enzymes. Bile also carries certain waste products."
      },
      {
        "title": "Health context",
        "body": "Liver function cannot be assessed by symptoms alone. Jaundice, severe abdominal pain or confusion may need prompt evaluation. Avoid unverified detox remedies or excessive doses of medications and supplements."
      }
    ],
    "facts": [
      "The liver produces bile.",
      "Portal blood carries nutrients absorbed from the gut.",
      "The liver makes many circulating proteins."
    ],
    "sources": [
      {
        "url": "https://openstax.org/books/anatomy-and-physiology-2e/pages/23-6-accessory-organs-in-digestion-the-liver-pancreas-and-gallbladder",
        "label": "OpenStax · Anatomy and Physiology 2e"
      }
    ],
    "photo": null,
    "related": [
      "human-digestion",
      "human-kidneys",
      "human-blood"
    ]
  },
  {
    "id": "mitosis",
    "title": "Mitosis and the cell cycle",
    "scientific": "Cell division",
    "category": "Biology",
    "group": "Cellular biology & Genetics",
    "aliases": [
      "mitosis",
      "cell cycle",
      "chromatid",
      "cytokinesis"
    ],
    "summary": "A process that separates duplicated chromosomes during eukaryotic cell division.",
    "classification": "Biology · Cell cycle",
    "food": "not-applicable",
    "safety": "Educational reference, not individualized medical or identification advice.",
    "sections": [
      {
        "title": "Before division",
        "body": "During interphase a cell grows and performs its functions. DNA is duplicated during S phase, creating paired sister chromatids. Regulatory checkpoints help coordinate progression and detect problems."
      },
      {
        "title": "Stages",
        "body": "Prophase organizes condensed chromosomes and spindle structures. During metaphase, chromosomes align; in anaphase, sister chromatids separate toward opposite poles. Telophase reorganizes daughter nuclei. Cytokinesis divides the cytoplasm, commonly overlapping late mitosis."
      },
      {
        "title": "Purpose and limitations",
        "body": "Mitosis normally maintains chromosome-set number in daughter nuclei, supporting growth and tissue renewal. It differs from meiosis, which reduces chromosome-set number. A diagram often shows only a few chromosomes to make movement clear; actual cells may have many."
      }
    ],
    "facts": [
      "DNA replication happens before mitosis.",
      "Mitosis separates sister chromatids.",
      "Cytokinesis divides the cytoplasm."
    ],
    "sources": [
      {
        "url": "https://openstax.org/books/biology-2e/pages/10-2-the-cell-cycle",
        "label": "OpenStax · Biology 2e"
      }
    ],
    "photo": null,
    "related": [
      "cell-biology",
      "dna",
      "meiosis"
    ]
  },
  {
    "id": "meiosis",
    "title": "Meiosis and genetic diversity",
    "scientific": "Reduction division",
    "category": "Biology",
    "group": "Cellular biology & Genetics",
    "aliases": [
      "meiosis",
      "crossing over",
      "haploid",
      "gamete"
    ],
    "summary": "Two nuclear divisions following one DNA replication reduce chromosome-set number.",
    "classification": "Biology · Sexual reproduction",
    "food": "not-applicable",
    "safety": "Educational reference, not individualized medical or identification advice.",
    "sections": [
      {
        "title": "Starting condition",
        "body": "A typical diploid cell has two homologous sets of chromosomes. DNA replicates once before meiosis. Homologous chromosomes pair during prophase I, and crossing over can exchange DNA between them."
      },
      {
        "title": "Two divisions",
        "body": "In meiosis I homologous chromosomes separate, reducing the number of chromosome sets. In meiosis II sister chromatids separate. There is no second round of DNA replication between these divisions."
      },
      {
        "title": "Variation and reproduction",
        "body": "Independent assortment and recombination generate new combinations of inherited material. In many textbook models, one diploid cell produces four haploid products, but the products need not all become functional gametes. Fertilization combines chromosome sets from gametes."
      }
    ],
    "facts": [
      "Meiosis involves two divisions after one DNA replication.",
      "Crossing over can create new allele combinations.",
      "Human gametes normally contain 23 chromosomes."
    ],
    "sources": [
      {
        "url": "https://openstax.org/books/biology-2e/pages/11-1-the-process-of-meiosis",
        "label": "OpenStax · Biology 2e"
      }
    ],
    "photo": null,
    "related": [
      "mitosis",
      "inheritance",
      "human-reproduction"
    ]
  },
  {
    "id": "plant-cells",
    "title": "Plant cells and tissues",
    "scientific": "Plant anatomy",
    "category": "Biology",
    "group": "Foundations",
    "aliases": [
      "chloroplast",
      "xylem",
      "phloem",
      "vacuole",
      "cell wall"
    ],
    "summary": "Specialized plant cells and tissue networks support growth, transport and photosynthesis.",
    "classification": "Biology · Plant structure",
    "food": "not-applicable",
    "safety": "Educational reference, not individualized medical or identification advice.",
    "sections": [
      {
        "title": "Cell features",
        "body": "Many plant cells have a cellulose-rich wall outside the cell membrane. A large central vacuole helps regulate water and internal pressure. Photosynthetic cells often contain chloroplasts; not every plant cell contains them."
      },
      {
        "title": "Tissues",
        "body": "Dermal tissues provide protection, ground tissues carry out functions such as photosynthesis and storage, and vascular tissues transport substances. Xylem conducts water and dissolved minerals; phloem transports organic compounds between sources and sinks."
      },
      {
        "title": "Growth",
        "body": "Meristems contain dividing cells that contribute to growth. Cells then differentiate according to position and developmental signals. Plant structures integrate environmental responses with transport and energy capture."
      }
    ],
    "facts": [
      "Roots generally do not need chloroplasts to function.",
      "Xylem and phloem have different transport roles.",
      "A plant cell wall is outside the plasma membrane."
    ],
    "sources": [
      {
        "url": "https://openstax.org/books/biology-2e/pages/30-1-the-plant-body",
        "label": "OpenStax · Biology 2e"
      }
    ],
    "photo": null,
    "related": [
      "cell-biology",
      "photosynthesis",
      "malunggay"
    ]
  },
  {
    "id": "food-webs",
    "title": "Food chains and food webs",
    "scientific": "Trophic ecology",
    "category": "Biology",
    "group": "Foundations",
    "aliases": [
      "food chain",
      "producer",
      "consumer",
      "decomposer"
    ],
    "summary": "Models of feeding relationships and energy movement through ecosystems.",
    "classification": "Biology · Ecology",
    "food": "not-applicable",
    "safety": "Educational reference, not individualized medical or identification advice.",
    "sections": [
      {
        "title": "Producers and consumers",
        "body": "Primary producers capture energy to build organic compounds. Consumers obtain organic material by eating other organisms. A decomposer obtains resources from dead organic matter and helps recycle nutrients."
      },
      {
        "title": "From chain to network",
        "body": "A chain illustrates one route of energy transfer; a web contains multiple interconnected routes. An omnivore may occupy different trophic positions depending on the food consumed. Energy is lost as heat during metabolism, so less energy is available for successive trophic levels."
      },
      {
        "title": "Philippine example",
        "body": "In a mangrove ecosystem, organic material and photosynthetic organisms support invertebrates and fish, which in turn support larger predators. Decomposers process organic matter. Actual food webs vary by season, place and species; the simple diagram is not a complete local survey."
      }
    ],
    "facts": [
      "Energy flows through ecosystems while nutrients can cycle.",
      "Omnivores can feed at several trophic levels.",
      "Decomposers operate throughout food webs."
    ],
    "sources": [
      {
        "url": "https://openstax.org/books/biology-2e/pages/46-2-energy-flow-through-ecosystems",
        "label": "OpenStax · Biology 2e"
      }
    ],
    "photo": null,
    "related": [
      "mangroves",
      "forest-ecosystems",
      "photosynthesis"
    ]
  },
  {
    "id": "tokay-gecko",
    "title": "Tokay gecko",
    "scientific": "Gekko gecko",
    "category": "Biology",
    "group": "Reptiles",
    "aliases": [
      "tuko",
      "gecko"
    ],
    "summary": "A large nocturnal gecko known for its distinctive call and climbing ability.",
    "classification": "Animalia · Reptilia · Squamata · Gekkonidae",
    "food": "not-for-consumption",
    "safety": "Observe without handling; bites can injure.",
    "sections": [
      {
        "title": "Identification",
        "body": "Often a robust gecko with a broad head, expanded toe pads and orange or reddish spots on a gray-blue background. Color and markings vary. The loud repeated call is a useful clue, but other geckos require separate identification."
      },
      {
        "title": "Ecology",
        "body": "Tokay geckos hunt insects and other small prey, often at night. Their toe pads have microscopic structures enabling adhesion to many surfaces. They may occur near buildings as well as natural habitats."
      },
      {
        "title": "Human interaction",
        "body": "Leave wild geckos undisturbed. They can bite strongly when restrained. Claims that wild geckos cure serious diseases are not reliable medical evidence. Do not collect or trade animals unlawfully."
      }
    ],
    "facts": [
      "Microscopic structures contribute to toe-pad adhesion.",
      "The common name imitates its call.",
      "Geckos help consume insects."
    ],
    "sources": [
      {
        "url": "https://www.gbif.org/species/search",
        "label": "GBIF · Taxonomy and biodiversity records"
      }
    ],
    "photo": null,
    "related": [
      "sailfin-lizard",
      "waray-monitor"
    ]
  },
  {
    "id": "monitoring-biodiversity",
    "title": "Observing and recording biodiversity",
    "scientific": "Field natural history",
    "category": "Biology",
    "group": "Foundations",
    "aliases": [
      "field observation",
      "species identification",
      "naturalist"
    ],
    "summary": "A systematic way to record nature without disturbing organisms or habitat.",
    "classification": "Biology · Field ecology",
    "food": "not-applicable",
    "safety": "Educational reference, not individualized medical or identification advice.",
    "sections": [
      {
        "title": "Record what you can observe",
        "body": "Note date, general locality, habitat, weather and visible features. Record the number of individuals when possible and describe behavior without assuming its cause. Use binoculars or photographs taken from safe positions."
      },
      {
        "title": "Compare evidence",
        "body": "Compare several independent features against trusted references. Mark uncertain observations as uncertain, and seek knowledgeable confirmation. Common names can describe different species; scientific names and taxonomic revisions improve precision."
      },
      {
        "title": "Protect the subject",
        "body": "Never collect unknown plants or animals for identification, enter unsafe terrain or share sensitive nest and roost locations. Observe applicable conservation rules. Field observations are not evidence that a specimen is edible, medicinally useful or safe to handle."
      }
    ],
    "facts": [
      "A photograph can preserve a feature for later comparison.",
      "Observations can contribute to biodiversity records.",
      "An uncertain identification is more useful than a confidently incorrect one."
    ],
    "sources": [
      {
        "url": "https://www.gbif.org/species/search",
        "label": "GBIF · Taxonomy and biodiversity records"
      }
    ],
    "photo": null,
    "related": [
      "taxonomy",
      "animal-classification"
    ]
  },
  {
    "id": "yellow-vented-bulbul",
    "title": "Yellow-vented bulbul",
    "scientific": "Pycnonotus goiavier",
    "category": "Biology",
    "group": "Birds",
    "aliases": [
      "bulbul",
      "yellow vent"
    ],
    "summary": "A familiar garden bird with a pale eyebrow and yellow feathers beneath the tail.",
    "classification": "Animalia · Aves · Passeriformes · Pycnonotidae",
    "food": "not-for-consumption",
    "safety": "Watch wild birds without capturing them.",
    "sections": [
      {
        "title": "Description and identification",
        "body": "A brownish bird with pale underparts, a striking white eyebrow, dark face marking and yellow undertail coverts. Lighting, age and distance affect appearance; confirm the complete pattern."
      },
      {
        "title": "Habitat, biology and ecology",
        "body": "It frequents gardens, scrub and disturbed lowland vegetation, taking fruits and small invertebrates. Its feeding can help move seeds between plants."
      },
      {
        "title": "Practical information and safety",
        "body": "Watch from a quiet position and record habitat and call as well as color. Keep cats away from nesting birds and do not use playback to repeatedly disturb them."
      }
    ],
    "facts": [
      "The yellow vent is below the tail, not on the belly.",
      "Bulbuls are songbirds.",
      "Fruit-eating birds can disperse seeds."
    ],
    "sources": [
      {
        "url": "https://avibase.bsc-eoc.org/checklist.jsp?lang=EN&region=PH",
        "label": "Avibase · Philippine bird checklist"
      },
      {
        "url": "https://www.gbif.org/species/search",
        "label": "GBIF · Taxonomy and distribution"
      }
    ],
    "photo": "Yellow Vented Bulbul Pycnonotus goiavier.jpg",
    "related": [
      "tree-sparrow",
      "brown-shrike"
    ]
  },
  {
    "id": "pied-fantail",
    "title": "Philippine pied fantail",
    "scientific": "Rhipidura nigritorquis",
    "category": "Biology",
    "group": "Birds",
    "aliases": [
      "maria capra",
      "fantail"
    ],
    "summary": "A Philippine bird known for its contrasting plumage and frequently spread tail.",
    "classification": "Animalia · Aves · Passeriformes · Rhipiduridae",
    "food": "not-for-consumption",
    "safety": "Observe without approaching nests.",
    "sections": [
      {
        "title": "Description and identification",
        "body": "Black and white plumage, an active posture and a long tail that often spreads into a fan are helpful clues. Young birds can differ in appearance, and several related species share similar movements."
      },
      {
        "title": "Habitat, biology and ecology",
        "body": "It pursues insects in vegetation and around open spaces, often making short flights. Active tail and wing movements are characteristic of fantails, though their exact function can depend on behavior."
      },
      {
        "title": "Practical information and safety",
        "body": "Record the tail shape, breast pattern and feeding movements from a distance. Its apparent boldness around people does not mean nesting birds tolerate disturbance."
      }
    ],
    "facts": [
      "A fantail is named for its spread tail.",
      "It is primarily insect-eating.",
      "Black-and-white plumage is described as pied."
    ],
    "sources": [
      {
        "url": "https://avibase.bsc-eoc.org/checklist.jsp?lang=EN&region=PH",
        "label": "Avibase · Philippine bird checklist"
      },
      {
        "url": "https://www.gbif.org/species/search",
        "label": "GBIF · Taxonomy and distribution"
      }
    ],
    "photo": null,
    "related": [
      "yellow-vented-bulbul",
      "collared-kingfisher"
    ]
  },
  {
    "id": "philippine-duck",
    "title": "Philippine duck",
    "scientific": "Anas luzonica",
    "category": "Biology",
    "group": "Birds",
    "aliases": [
      "itik",
      "Philippine mallard"
    ],
    "summary": "A Philippine-endemic dabbling duck associated with wetlands.",
    "classification": "Animalia · Aves · Anseriformes · Anatidae",
    "food": "not-for-consumption",
    "safety": "Conservation-sensitive wild duck; do not collect or hunt.",
    "sections": [
      {
        "title": "Description and identification",
        "body": "Look for a brown body, cinnamon-colored head and a dark eye stripe. A greenish wing patch may be visible in flight. Distinguishing wild ducks from domestic birds requires attention to multiple features."
      },
      {
        "title": "Habitat, biology and ecology",
        "body": "Dabbling ducks often feed near the surface or tip forward in shallow water. Wetlands provide aquatic vegetation, invertebrates and shelter. Local water conditions and disturbance influence their distribution."
      },
      {
        "title": "Practical information and safety",
        "body": "Protect freshwater and coastal wetlands. Observe with binoculars from established access points, keep away from nests and report injured wildlife to competent authorities."
      }
    ],
    "facts": [
      "Dabbling ducks often feed without diving completely underwater.",
      "This species is endemic to the Philippines.",
      "The colored patch on a duck wing is called a speculum."
    ],
    "sources": [
      {
        "url": "https://avibase.bsc-eoc.org/checklist.jsp?lang=EN&region=PH",
        "label": "Avibase · Philippine bird checklist"
      },
      {
        "url": "https://www.gbif.org/species/search",
        "label": "GBIF · Taxonomy and distribution"
      }
    ],
    "photo": null,
    "related": [
      "mangroves",
      "animal-classification"
    ]
  },
  {
    "id": "tamaraw",
    "title": "Tamaraw",
    "scientific": "Bubalus mindorensis",
    "category": "Biology",
    "group": "Mammals",
    "aliases": [
      "Mindoro dwarf buffalo"
    ],
    "summary": "A distinctive wild buffalo endemic to Mindoro.",
    "classification": "Animalia · Mammalia · Artiodactyla · Bovidae",
    "food": "not-for-consumption",
    "safety": "Protected wildlife; never approach, capture or consume.",
    "sections": [
      {
        "title": "Description and identification",
        "body": "A stocky bovine with relatively short, backward-pointing horns and dark coat in adults. It differs from domestic water buffalo in size, horn form and ecology. Never approach a wild buffalo for comparison."
      },
      {
        "title": "Habitat, biology and ecology",
        "body": "Tamaraw feed on vegetation and use suitable grassland and forest-edge landscapes. Their restricted geographic range makes habitat management particularly important."
      },
      {
        "title": "Practical information and safety",
        "body": "Conservation programs protect remaining populations and address habitat and human-wildlife pressures. View only through authorized programs and do not share sensitive animal locations."
      }
    ],
    "facts": [
      "Tamaraw are native to Mindoro, not all Philippine islands.",
      "Both sexes have horns.",
      "It is a wild relative of domestic water buffalo."
    ],
    "sources": [
      {
        "url": "https://elibrary.judiciary.gov.ph/thebookshelf/showdocs/10/46352",
        "label": "Philippine wildlife list (historical reference; not current legal advice)"
      },
      {
        "url": "https://www.gbif.org/species/search",
        "label": "GBIF · Taxonomy and distribution"
      }
    ],
    "photo": "The Philippine Tamaraw (Bubalus Mindorensis).jpg",
    "related": [
      "palawan-pangolin",
      "forest-ecosystems"
    ]
  },
  {
    "id": "philippine-colugo",
    "title": "Philippine colugo",
    "scientific": "Cynocephalus volans",
    "category": "Biology",
    "group": "Mammals",
    "aliases": [
      "kagwang",
      "flying lemur",
      "colugo"
    ],
    "summary": "A Philippine-endemic mammal that glides between trees using a broad skin membrane.",
    "classification": "Animalia · Mammalia · Dermoptera · Cynocephalidae",
    "food": "not-for-consumption",
    "safety": "Wildlife; observe quietly and never handle.",
    "sections": [
      {
        "title": "Description and identification",
        "body": "A large membrane links the neck, limbs and tail, forming a gliding surface. When resting against a trunk, the mottled coat can blend with bark. Its common name flying lemur is misleading: it neither flies under power nor belongs to the lemur group."
      },
      {
        "title": "Habitat, biology and ecology",
        "body": "Colugos feed on plant material and are mostly active at night. Continuous or connected tree cover provides routes for movement without descending to the ground."
      },
      {
        "title": "Practical information and safety",
        "body": "Avoid flash photography or moving resting individuals. Tree removal and fragmentation can reduce suitable habitat; protect canopy connectivity and do not disclose sensitive resting locations."
      }
    ],
    "facts": [
      "Colugos glide rather than flap their way through the air.",
      "Their gliding membrane includes the spaces between digits.",
      "They belong to the order Dermoptera."
    ],
    "sources": [
      {
        "url": "https://elibrary.judiciary.gov.ph/thebookshelf/showdocs/10/46352",
        "label": "Philippine wildlife list (historical reference; not current legal advice)"
      },
      {
        "url": "https://www.gbif.org/species/search",
        "label": "GBIF · Taxonomy and distribution"
      }
    ],
    "photo": "Philippine flying lemur (Cynocephalus volans) Bohol.jpg",
    "related": [
      "philippine-tarsier",
      "golden-flying-fox"
    ]
  },
  {
    "id": "visayan-warty-pig",
    "title": "Visayan warty pig",
    "scientific": "Sus cebifrons",
    "category": "Biology",
    "group": "Mammals",
    "aliases": [
      "Visayan wild pig"
    ],
    "summary": "A highly threatened wild pig native to the Visayan island region.",
    "classification": "Animalia · Mammalia · Artiodactyla · Suidae",
    "food": "not-for-consumption",
    "safety": "Protected wildlife; do not hunt, feed or handle.",
    "sections": [
      {
        "title": "Description and identification",
        "body": "Dark coarse hair, a pale facial stripe and conspicuous facial growths in mature males help characterize the species. Appearance varies with age and sex; domestic and hybrid pigs complicate field identification."
      },
      {
        "title": "Habitat, biology and ecology",
        "body": "It forages for a range of plant and animal foods. Rooting can alter soils and vegetation. Forest fragmentation and hunting have substantially affected its historical range."
      },
      {
        "title": "Practical information and safety",
        "body": "Conservation breeding and habitat protection contribute to recovery efforts. Do not approach a cornered animal, which may defend itself, or release domestic pigs into wild habitat."
      }
    ],
    "facts": [
      "The common name refers to fleshy facial structures.",
      "Males can develop a prominent mane.",
      "Wild pigs are omnivores."
    ],
    "sources": [
      {
        "url": "https://elibrary.judiciary.gov.ph/thebookshelf/showdocs/10/46352",
        "label": "Philippine wildlife list (historical reference; not current legal advice)"
      },
      {
        "url": "https://www.gbif.org/species/search",
        "label": "GBIF · Taxonomy and distribution"
      }
    ],
    "photo": null,
    "related": [
      "tamaraw",
      "forest-ecosystems"
    ]
  },
  {
    "id": "atlas-moth",
    "title": "Atlas moth",
    "scientific": "Attacus atlas",
    "category": "Biology",
    "group": "Insects & Invertebrates",
    "aliases": [
      "atlas moth",
      "giant silk moth"
    ],
    "summary": "A very large silk moth of Asian tropical habitats.",
    "classification": "Animalia · Arthropoda · Insecta · Lepidoptera · Saturniidae",
    "food": "not-applicable",
    "safety": "Observe without handling caterpillars or collecting cocoons.",
    "sections": [
      {
        "title": "Description and identification",
        "body": "Broad reddish-brown wings carry pale window-like markings and curved tips. The markings vary among individuals and related silk moths. Record both wing surfaces only if naturally visible."
      },
      {
        "title": "Habitat, biology and ecology",
        "body": "Caterpillars feed and grow before spinning cocoons and undergoing metamorphosis. Adult Atlas moths have reduced feeding structures and rely largely on energy accumulated during the larval stage."
      },
      {
        "title": "Practical information and safety",
        "body": "Preserve host plants and avoid collecting immature stages. If found at a light, allow the moth to leave naturally rather than repeatedly handling it."
      }
    ],
    "facts": [
      "Atlas moths have exceptionally large wing area.",
      "The caterpillar is the principal feeding stage.",
      "A silk cocoon protects the pupal stage."
    ],
    "sources": [
      {
        "url": "https://www.gbif.org/species/search",
        "label": "GBIF · Taxonomy and distribution"
      },
      {
        "url": "https://openstax.org/details/books/biology-2e",
        "label": "OpenStax · Biology 2e"
      }
    ],
    "photo": null,
    "related": [
      "asian-honeybee",
      "animal-classification"
    ]
  },
  {
    "id": "dragonflies",
    "title": "Dragonflies",
    "scientific": "Anisoptera",
    "category": "Biology",
    "group": "Insects & Invertebrates",
    "aliases": [
      "tutubi",
      "dragonfly"
    ],
    "summary": "Predatory insects with aquatic juvenile stages and agile flying adults.",
    "classification": "Animalia · Arthropoda · Insecta · Odonata",
    "food": "not-applicable",
    "safety": "Observe near water only from a safe position.",
    "sections": [
      {
        "title": "Description and identification",
        "body": "Adults generally have two pairs of long wings, large compound eyes and elongated abdomens. Many hold their wings out when resting, unlike many damselflies. Exceptions and variation make this a general clue rather than a definitive rule."
      },
      {
        "title": "Habitat, biology and ecology",
        "body": "Aquatic juveniles prey on small animals. After emergence, adults capture flying insects. Both stages contribute to food webs; clean and structurally diverse aquatic habitats support many species."
      },
      {
        "title": "Practical information and safety",
        "body": "Observe safely from a bank and avoid disturbing emergent vegetation. A single dragonfly cannot establish water quality; a proper survey considers multiple organisms and environmental conditions."
      }
    ],
    "facts": [
      "Dragonflies have aquatic juveniles.",
      "Adults can maneuver with remarkable agility.",
      "They undergo incomplete metamorphosis, without a pupal stage."
    ],
    "sources": [
      {
        "url": "https://openstax.org/details/books/biology-2e",
        "label": "OpenStax · Biology 2e"
      },
      {
        "url": "https://www.gbif.org/species/search",
        "label": "GBIF · Taxonomy and distribution"
      }
    ],
    "photo": null,
    "related": [
      "aedes-mosquito",
      "food-webs"
    ]
  },
  {
    "id": "weaver-ants",
    "title": "Asian weaver ant",
    "scientific": "Oecophylla smaragdina",
    "category": "Biology",
    "group": "Insects & Invertebrates",
    "aliases": [
      "hantik",
      "weaver ant"
    ],
    "summary": "A social arboreal ant that makes nests by joining living leaves.",
    "classification": "Animalia · Arthropoda · Insecta · Hymenoptera · Formicidae",
    "food": "not-applicable",
    "safety": "Avoid disturbing nests; workers can bite.",
    "sections": [
      {
        "title": "Description and identification",
        "body": "Workers are commonly reddish to brown, with long legs and narrow waists. Leaf nests and trails along branches can help recognize the group. Other ants may share similar coloration."
      },
      {
        "title": "Habitat, biology and ecology",
        "body": "Workers cooperate to draw leaves together and use silk produced by larvae to join them. Colonies can occupy several nests across trees. Ants hunt small animals and also obtain sugary resources."
      },
      {
        "title": "Practical information and safety",
        "body": "Observe nests without pulling apart leaves. Workers defend colonies actively and can bite. Their role in biological pest control depends on the crop and local conditions; do not introduce colonies without agricultural guidance."
      }
    ],
    "facts": [
      "The silk used in nest construction comes from larvae.",
      "A colony can use multiple nests.",
      "Weaver ants are social insects."
    ],
    "sources": [
      {
        "url": "https://www.gbif.org/species/search",
        "label": "GBIF · Taxonomy and distribution"
      },
      {
        "url": "https://openstax.org/details/books/biology-2e",
        "label": "OpenStax · Biology 2e"
      }
    ],
    "photo": null,
    "related": [
      "asian-honeybee",
      "forest-ecosystems"
    ]
  },
  {
    "id": "stonefish",
    "title": "Stonefishes",
    "scientific": "Synanceia spp.",
    "category": "Biology",
    "group": "Fish",
    "aliases": [
      "stonefish",
      "venomous fish"
    ],
    "summary": "Camouflaged marine fishes with venomous dorsal spines.",
    "classification": "Animalia · Actinopterygii · Scorpaeniformes · Synanceiidae (classification varies)",
    "food": "not-for-consumption",
    "safety": "Venomous; avoid contact. Suspected sting requires urgent medical care.",
    "sections": [
      {
        "title": "Description and identification",
        "body": "Their irregular body surface and mottled coloration can resemble rocks or seabed debris. Camouflage makes them difficult to detect; an apparently empty area is not necessarily safe. Do not approach a fish to confirm identity."
      },
      {
        "title": "Habitat, biology and ecology",
        "body": "Many stonefishes wait on or near the seabed for prey. Their spines serve a defensive function. A sting can occur through accidental contact, especially where a camouflaged fish is stepped on."
      },
      {
        "title": "Practical information and safety",
        "body": "Keep clear of unknown marine animals and avoid walking on reefs. After a suspected sting, leave the water safely, arrange urgent medical care and follow professional instructions. Do not cut the wound or handle the fish."
      }
    ],
    "facts": [
      "Stonefishes are ray-finned fishes, not rocks.",
      "Their dorsal spines can deliver venom.",
      "Camouflage can conceal an animal even at close range."
    ],
    "sources": [
      {
        "url": "https://www.cdc.gov/yellow-book/hcp/environmental-hazards-risks/poisonings-envenomations-and-toxic-exposures-during-travel.html",
        "label": "CDC Yellow Book · Marine and other envenomation"
      },
      {
        "url": "https://www.gbif.org/species/search",
        "label": "GBIF · Taxonomy and distribution"
      }
    ],
    "photo": null,
    "related": [
      "lionfish",
      "coral-reefs"
    ]
  },
  {
    "id": "lionfish",
    "title": "Lionfishes",
    "scientific": "Pterois spp.",
    "category": "Biology",
    "group": "Fish",
    "aliases": [
      "lionfish",
      "firefish"
    ],
    "summary": "Marine fishes with striking striped patterns and venomous fin spines.",
    "classification": "Animalia · Actinopterygii · Scorpaenidae",
    "food": "not-for-consumption",
    "safety": "Venomous spines; do not handle or harvest based on this entry.",
    "sections": [
      {
        "title": "Description and identification",
        "body": "Long radiating fins and bold bands make many lionfishes distinctive. Species differ in markings and fin shape. Do not use visual recognition to decide whether any specimen is safe to touch."
      },
      {
        "title": "Habitat, biology and ecology",
        "body": "Lionfishes prey on smaller fishes and crustaceans. Species native to the Indo-Pacific participate in local food webs, while introductions elsewhere can cause ecological disruption."
      },
      {
        "title": "Practical information and safety",
        "body": "Keep distance when snorkeling or diving. Venomous spines can injure even after a fish is dead. Seek urgent medical assessment after suspected envenomation and avoid removing embedded material yourself."
      }
    ],
    "facts": [
      "Lionfish venom is associated with fin spines.",
      "They are native to parts of the Indo-Pacific.",
      "Their enlarged fins can help contain prey during hunting."
    ],
    "sources": [
      {
        "url": "https://www.cdc.gov/yellow-book/hcp/environmental-hazards-risks/poisonings-envenomations-and-toxic-exposures-during-travel.html",
        "label": "CDC Yellow Book · Marine and other envenomation"
      },
      {
        "url": "https://www.gbif.org/species/search",
        "label": "GBIF · Taxonomy and distribution"
      }
    ],
    "photo": null,
    "related": [
      "stonefish",
      "coral-reefs"
    ]
  },
  {
    "id": "cone-snails",
    "title": "Cone snails",
    "scientific": "Conidae",
    "category": "Biology",
    "group": "Marine life",
    "aliases": [
      "cone shell",
      "cone snail"
    ],
    "summary": "Marine predatory snails with patterned shells and a venom-delivery system.",
    "classification": "Animalia · Mollusca · Gastropoda · Conidae",
    "food": "not-for-consumption",
    "safety": "Potentially life-threatening envenomation; never pick up live or uncertain cone shells.",
    "sections": [
      {
        "title": "Description and identification",
        "body": "Many have conical shells, varied patterns and a narrow opening. Shell appearance alone cannot establish whether a specimen is alive or medically dangerous. Leave unknown shells undisturbed."
      },
      {
        "title": "Habitat, biology and ecology",
        "body": "Cone snails are predators; different species prey on worms, mollusks or fish. Their specialized feeding structures and venom are adaptations for capturing prey."
      },
      {
        "title": "Practical information and safety",
        "body": "Do not handle cone shells, including apparently empty ones, when their condition is uncertain. If stung, seek emergency medical care immediately even if symptoms seem mild. Do not attempt improvised extraction or treatment."
      }
    ],
    "facts": [
      "Cone snails are gastropods, like many land snails.",
      "Different species specialize in different prey.",
      "Some cone snail venoms have been studied for biomedical research."
    ],
    "sources": [
      {
        "url": "https://www.cdc.gov/yellow-book/hcp/environmental-hazards-risks/poisonings-envenomations-and-toxic-exposures-during-travel.html",
        "label": "CDC Yellow Book · Marine and other envenomation"
      },
      {
        "url": "https://www.gbif.org/species/search",
        "label": "GBIF · Taxonomy and distribution"
      }
    ],
    "photo": null,
    "related": [
      "octopuses",
      "giant-clam"
    ]
  },
  {
    "id": "sea-urchins",
    "title": "Sea urchins",
    "scientific": "Echinoidea",
    "category": "Biology",
    "group": "Marine life",
    "aliases": [
      "tuyom",
      "sea urchin"
    ],
    "summary": "Spiny marine echinoderms that occupy reefs, seagrass beds and other seabed habitats.",
    "classification": "Animalia · Echinodermata · Echinoidea",
    "food": "conditional",
    "safety": "Some regulated food products are edible; avoid unknown specimens and spine injuries.",
    "sections": [
      {
        "title": "Description and identification",
        "body": "A rigid internal skeleton called a test supports movable spines and tube feet. Body shape, spine length and coloration vary greatly. Some spines can injure or deliver venom."
      },
      {
        "title": "Habitat, biology and ecology",
        "body": "Many species graze algae, while others consume varied organic material. Their grazing can influence reef and kelp ecosystems. They are related to sea stars and sea cucumbers."
      },
      {
        "title": "Practical information and safety",
        "body": "Avoid stepping on or handling urchins. Seek medical advice for punctures, retained spines or severe symptoms. Only use safely sourced, legally harvested food-grade seafood; a photograph cannot identify edible species."
      }
    ],
    "facts": [
      "The hard test lies under the living surface.",
      "Many sea urchins use tube feet to move.",
      "A common feeding apparatus is called Aristotle's lantern."
    ],
    "sources": [
      {
        "url": "https://www.cdc.gov/yellow-book/hcp/environmental-hazards-risks/poisonings-envenomations-and-toxic-exposures-during-travel.html",
        "label": "CDC Yellow Book · Marine and other envenomation"
      },
      {
        "url": "https://openstax.org/details/books/biology-2e",
        "label": "OpenStax · Biology 2e"
      },
      {
        "url": "https://www.who.int/news-room/fact-sheets/detail/food-safety",
        "label": "WHO · Food safety"
      }
    ],
    "photo": null,
    "related": [
      "sea-cucumbers",
      "coral-reefs"
    ]
  },
  {
    "id": "narra",
    "title": "Narra",
    "scientific": "Pterocarpus indicus",
    "category": "Biology",
    "group": "Plants",
    "aliases": [
      "narra tree",
      "angsana",
      "trees"
    ],
    "summary": "A large native Philippine tree valued for its shade, ecological functions and timber history.",
    "classification": "Plantae · Fabales · Fabaceae",
    "food": "not-applicable",
    "safety": "Not a food guide; respect tree protection and harvesting restrictions.",
    "sections": [
      {
        "title": "Description and identification",
        "body": "Narra has compound leaves, clusters of yellow flowers and flattened roundish winged fruits. Bark and canopy shape vary with age and site. Compare leaves, flowers and fruit for a stronger identification."
      },
      {
        "title": "Habitat, biology and ecology",
        "body": "The species grows in tropical environments and is used in Philippine native-tree planting programs. Its flowers support visiting insects and its canopy provides shade and habitat."
      },
      {
        "title": "Practical information and safety",
        "body": "Narra is the Philippine national tree. Use locally appropriate planting material and avoid unauthorized felling or collection. Consult forestry experts when selecting trees near buildings or utilities."
      }
    ],
    "facts": [
      "The fruit has a wing that assists dispersal.",
      "Narra belongs to the legume family.",
      "It is the Philippine national tree."
    ],
    "sources": [
      {
        "url": "https://powo.science.kew.org/",
        "label": "Kew · Plants of the World Online"
      },
      {
        "url": "https://www.mdpi.com/1999-4907/11/8/885",
        "label": "Forests · Philippine native tree domestication"
      },
      {
        "url": "https://binhi.ph/tree-info/?tree-name=Narra",
        "label": "BINHI · Narra"
      }
    ],
    "photo": "Narra tree (Pterocarpus indicus).jpg",
    "related": [
      "molave",
      "forest-ecosystems"
    ]
  },
  {
    "id": "molave",
    "title": "Molave",
    "scientific": "Vitex parviflora",
    "category": "Biology",
    "group": "Plants",
    "aliases": [
      "tugas",
      "molave tree",
      "trees"
    ],
    "summary": "A native tropical tree associated with Philippine forest types and historically valued wood.",
    "classification": "Plantae · Lamiales · Lamiaceae",
    "food": "not-applicable",
    "safety": "Conservation-sensitive tree; no collection or medicinal-use recommendation.",
    "sections": [
      {
        "title": "Description and identification",
        "body": "Molave commonly has compound leaves with three leaflets and small flowers in clusters. Distinguish it from related Vitex species using a reliable botanical description and reproductive structures."
      },
      {
        "title": "Habitat, biology and ecology",
        "body": "The species occurs in Philippine forest landscapes, including relatively dry sites. Its growth depends on soil, moisture and site conditions. Native mixed-species planting can support habitat restoration."
      },
      {
        "title": "Practical information and safety",
        "body": "Historical timber use does not establish current permission to harvest. Obtain legal nursery stock for planting and seek forestry guidance rather than removing mature trees or seedlings from natural habitat."
      }
    ],
    "facts": [
      "Molave belongs to the mint family.",
      "It is related to lagundi but is a distinct species.",
      "Native tree restoration requires attention to site suitability."
    ],
    "sources": [
      {
        "url": "https://powo.science.kew.org/",
        "label": "Kew · Plants of the World Online"
      },
      {
        "url": "https://www.mdpi.com/1999-4907/11/8/885",
        "label": "Forests · Philippine native tree domestication"
      }
    ],
    "photo": null,
    "related": [
      "narra",
      "lagundi"
    ]
  },
  {
    "id": "mango",
    "title": "Mango",
    "scientific": "Mangifera indica",
    "category": "Biology",
    "group": "Plants",
    "aliases": [
      "mangga",
      "mango",
      "fruit trees"
    ],
    "summary": "A tropical evergreen fruit tree with many cultivated varieties.",
    "classification": "Plantae · Sapindales · Anacardiaceae",
    "food": "food",
    "safety": "Food use: known food-grade ripe or culinary green fruit; sap can irritate.",
    "sections": [
      {
        "title": "Description and identification",
        "body": "Mango trees have elongated leathery leaves, clusters of small flowers and fleshy fruits surrounding a large hard stone. Cultivars differ in shape, color, fiber and flavor."
      },
      {
        "title": "Habitat, biology and ecology",
        "body": "Flowers develop in branched clusters and successful fruit production depends on pollination, growing conditions and management. Grafted trees can preserve desirable cultivar characteristics."
      },
      {
        "title": "Practical information and safety",
        "body": "Wash known food-grade fruit before preparation. Ripe fruit and established culinary uses of green mango are common. Sap and peel can cause contact reactions in susceptible people; do not assume leaves or kernels are safe food."
      }
    ],
    "facts": [
      "A mango is a drupe.",
      "Grafting can preserve a selected cultivar.",
      "Mango and cashew belong to the same plant family."
    ],
    "sources": [
      {
        "url": "https://powo.science.kew.org/",
        "label": "Kew · Plants of the World Online"
      },
      {
        "url": "https://ati.da.gov.ph/",
        "label": "DA · Agricultural Training Institute"
      },
      {
        "url": "https://www.who.int/news-room/fact-sheets/detail/food-safety",
        "label": "WHO · Food safety"
      }
    ],
    "photo": "Mango Mangifera indica fruit by Raju Kasambe DSCN2626 02.jpg",
    "related": [
      "papaya",
      "jackfruit"
    ]
  },
  {
    "id": "jackfruit",
    "title": "Jackfruit",
    "scientific": "Artocarpus heterophyllus",
    "category": "Biology",
    "group": "Plants",
    "aliases": [
      "nangka",
      "langka",
      "fruit trees"
    ],
    "summary": "A tropical tree producing large multiple fruits used in both ripe and cooked forms.",
    "classification": "Plantae · Rosales · Moraceae",
    "food": "food",
    "safety": "Known food-grade ripe flesh, cooked immature fruit and properly cooked seeds.",
    "sections": [
      {
        "title": "Description and identification",
        "body": "The tree has glossy leaves and large rough-skinned fruits often borne on the trunk or main branches. The edible portions develop from numerous flowers in a single inflorescence."
      },
      {
        "title": "Habitat, biology and ecology",
        "body": "Jackfruit is cultivated in tropical climates. Ripe flesh is sweet, while immature food-grade fruit can be used in cooked dishes. The seeds also have established culinary uses after cooking."
      },
      {
        "title": "Practical information and safety",
        "body": "Use known cultivated fruit, clean tools and safe water. Avoid spoiled material; sticky latex can complicate preparation and may cause reactions in susceptible individuals. Do not infer edibility of wild Artocarpus relatives."
      }
    ],
    "facts": [
      "Jackfruit can grow directly from the trunk, called cauliflory.",
      "A jackfruit is a multiple fruit.",
      "Breadfruit belongs to the same genus."
    ],
    "sources": [
      {
        "url": "https://powo.science.kew.org/",
        "label": "Kew · Plants of the World Online"
      },
      {
        "url": "https://ati.da.gov.ph/",
        "label": "DA · Agricultural Training Institute"
      },
      {
        "url": "https://www.who.int/news-room/fact-sheets/detail/food-safety",
        "label": "WHO · Food safety"
      }
    ],
    "photo": null,
    "related": [
      "mango",
      "banana"
    ]
  },
  {
    "id": "bitter-gourd",
    "title": "Bitter gourd",
    "scientific": "Momordica charantia",
    "category": "Biology",
    "group": "Plants",
    "aliases": [
      "ampalaya",
      "paliya",
      "bitter melon",
      "vegetables"
    ],
    "summary": "A climbing vegetable grown for its characteristically bitter immature fruit.",
    "classification": "Plantae · Cucurbitales · Cucurbitaceae",
    "food": "food",
    "safety": "Food use: known cultivated immature fruit; medicinal extracts and other parts are separate.",
    "sections": [
      {
        "title": "Description and identification",
        "body": "A climbing vine with tendrils, lobed leaves, yellow flowers and warty elongated fruit. Cultivars vary widely in size and color. Wild bitter gourds and other vines require separate identification."
      },
      {
        "title": "Habitat, biology and ecology",
        "body": "The plant grows in warm conditions with suitable support. Culinary varieties are commonly harvested while immature; mature fruits can turn orange and split. Pollination is important for fruit set."
      },
      {
        "title": "Practical information and safety",
        "body": "Prepare known food-grade immature fruit using familiar recipes. Avoid treating bitter gourd as a replacement for diabetes medication. Concentrated products can have different effects from ordinary food; seek professional advice before medicinal use."
      }
    ],
    "facts": [
      "The fruit is botanically a type of pepo.",
      "The vine climbs with tendrils.",
      "Cultivated bitter gourds vary greatly in bitterness and shape."
    ],
    "sources": [
      {
        "url": "https://powo.science.kew.org/",
        "label": "Kew · Plants of the World Online"
      },
      {
        "url": "https://ati.da.gov.ph/",
        "label": "DA · Agricultural Training Institute"
      },
      {
        "url": "https://pitahc.gov.ph/herbs-directory/",
        "label": "PITAHC · Medicinal herb directory"
      }
    ],
    "photo": "Momordica charantia fruit, cultivated.jpg",
    "related": [
      "okra",
      "lagundi"
    ]
  },
  {
    "id": "okra",
    "title": "Okra",
    "scientific": "Abelmoschus esculentus",
    "category": "Biology",
    "group": "Plants",
    "aliases": [
      "okra",
      "lady's fingers",
      "vegetables"
    ],
    "summary": "A warm-season vegetable grown for its tender immature pods.",
    "classification": "Plantae · Malvales · Malvaceae",
    "food": "food",
    "safety": "Known cultivated immature pods; prepare using clean food-safe methods.",
    "sections": [
      {
        "title": "Description and identification",
        "body": "Okra has large lobed leaves, pale yellow flowers with dark centers and elongated ribbed pods. The pods become fibrous as they mature. Related mallows may look similar."
      },
      {
        "title": "Habitat, biology and ecology",
        "body": "The plant favors warmth and is grown for pods harvested while tender. Flowers attract pollinating insects, and mature pods dry to release seeds. Cultivar and growing conditions affect size."
      },
      {
        "title": "Practical information and safety",
        "body": "Wash known food-grade pods and prepare according to familiar culinary practices. The mucilage thickens soups and stews. Do not substitute unknown relatives based solely on leaf shape."
      }
    ],
    "facts": [
      "Okra is related to hibiscus.",
      "The edible pod contains developing seeds.",
      "Its mucilage gives cooked dishes a characteristic texture."
    ],
    "sources": [
      {
        "url": "https://powo.science.kew.org/",
        "label": "Kew · Plants of the World Online"
      },
      {
        "url": "https://ati.da.gov.ph/",
        "label": "DA · Agricultural Training Institute"
      },
      {
        "url": "https://www.who.int/news-room/fact-sheets/detail/food-safety",
        "label": "WHO · Food safety"
      }
    ],
    "photo": null,
    "related": [
      "bitter-gourd",
      "eggplant"
    ]
  },
  {
    "id": "eggplant",
    "title": "Eggplant",
    "scientific": "Solanum melongena",
    "category": "Biology",
    "group": "Plants",
    "aliases": [
      "talong",
      "aubergine",
      "vegetables"
    ],
    "summary": "A cultivated nightshade grown for fruits of many shapes and colors.",
    "classification": "Plantae · Solanales · Solanaceae",
    "food": "food",
    "safety": "Food use limited to known cultivated fruits; do not eat unknown nightshade plants.",
    "sections": [
      {
        "title": "Description and identification",
        "body": "The plant typically has broad leaves, purple or white flowers and glossy fruits. Purple, green, white and striped cultivars exist. Some plants have prickles on leaves or stems."
      },
      {
        "title": "Habitat, biology and ecology",
        "body": "Eggplant is grown in warm conditions and harvested at suitable maturity for culinary use. Fruit shape, skin color and flavor vary among cultivars. It is related to tomatoes and potatoes."
      },
      {
        "title": "Practical information and safety",
        "body": "Use identified food-grade fruit in established cooked dishes. Leaves and unfamiliar wild nightshades are not substitutes. Discard spoiled produce and follow normal kitchen hygiene."
      }
    ],
    "facts": [
      "Eggplant fruit is botanically a berry.",
      "Not all cultivars are purple.",
      "It belongs to the same genus as the potato."
    ],
    "sources": [
      {
        "url": "https://powo.science.kew.org/",
        "label": "Kew · Plants of the World Online"
      },
      {
        "url": "https://ati.da.gov.ph/",
        "label": "DA · Agricultural Training Institute"
      },
      {
        "url": "https://www.who.int/news-room/fact-sheets/detail/food-safety",
        "label": "WHO · Food safety"
      }
    ],
    "photo": null,
    "related": [
      "okra",
      "bitter-gourd"
    ]
  },
  {
    "id": "rice",
    "title": "Asian rice",
    "scientific": "Oryza sativa",
    "category": "Biology",
    "group": "Plants",
    "aliases": [
      "palay",
      "humay",
      "bugas",
      "rice",
      "grains"
    ],
    "summary": "A grass cultivated for its grain and a central staple in the Philippines.",
    "classification": "Plantae · Poales · Poaceae",
    "food": "food",
    "safety": "Known food-grade grain; cook and store safely.",
    "sections": [
      {
        "title": "Description and identification",
        "body": "Rice has narrow leaves, jointed stems and flowering branches called panicles. The grain is enclosed by husk structures before processing. Cultivars differ in height, maturity and grain properties."
      },
      {
        "title": "Habitat, biology and ecology",
        "body": "Rice is grown in irrigated, rainfed and other systems. Plant development includes vegetative growth, flowering and grain filling. Water and nutrient management vary by variety and site."
      },
      {
        "title": "Practical information and safety",
        "body": "Milling removes the husk and may remove outer grain layers. Cook with safe water. Refrigerate cooked rice promptly when not served immediately; prolonged warm storage can allow bacterial growth and toxin formation."
      }
    ],
    "facts": [
      "Rice is a grass.",
      "Brown rice retains the bran layers.",
      "Rice straw is used in some cultivated mushroom systems."
    ],
    "sources": [
      {
        "url": "https://powo.science.kew.org/",
        "label": "Kew · Plants of the World Online"
      },
      {
        "url": "https://ati.da.gov.ph/",
        "label": "DA · Agricultural Training Institute"
      },
      {
        "url": "https://www.irri.org/",
        "label": "International Rice Research Institute"
      },
      {
        "url": "https://www.who.int/news-room/fact-sheets/detail/food-safety",
        "label": "WHO · Food safety"
      }
    ],
    "photo": null,
    "related": [
      "straw-mushroom",
      "plant-cells"
    ]
  },
  {
    "id": "straw-mushroom",
    "title": "Paddy straw mushroom",
    "scientific": "Volvariella volvacea",
    "category": "Biology",
    "group": "Fungi",
    "aliases": [
      "kabuteng saging",
      "straw mushroom"
    ],
    "summary": "A tropical cultivated mushroom grown on suitable plant residues.",
    "classification": "Fungi · Basidiomycota · Agaricales · Pluteaceae",
    "food": "conditional",
    "safety": "Only reliably sourced cultivated food-grade mushrooms; never identify wild specimens for eating from images.",
    "sections": [
      {
        "title": "Description and identification",
        "body": "The fruiting body can have a basal cup called a volva, gills and a cap that changes as it develops. Young stages can resemble dangerous mushrooms. These features do not establish safe identity."
      },
      {
        "title": "Habitat, biology and ecology",
        "body": "Cultivation uses known spawn and suitable substrates such as prepared agricultural residues. Temperature, cleanliness and substrate conditions affect fruiting. Wild lookalikes cannot be assumed safe."
      },
      {
        "title": "Practical information and safety",
        "body": "Obtain food-grade mushrooms from a reliable grower or supplier. Do not collect or taste unfamiliar mushrooms, especially unopened forms. Seek urgent medical advice after suspected poisoning even if symptoms are delayed."
      }
    ],
    "facts": [
      "The name refers to cultivation on straw.",
      "The visible fruiting body produces spores.",
      "Some deadly mushrooms also have a volva."
    ],
    "sources": [
      {
        "url": "https://serp-p.pids.gov.ph/publication/public/view?slug=advances-on-myko-pharming-of-wild-edible-mushrooms-in-the-philippines-for-the-biofunctional-food-ind",
        "label": "PIDS research portal · Philippine edible mushroom research"
      },
      {
        "url": "https://www.who.int/news-room/fact-sheets/detail/natural-toxins-in-food",
        "label": "WHO · Natural toxins in food"
      },
      {
        "url": "https://www.gbif.org/species/search",
        "label": "GBIF · Taxonomy and distribution"
      }
    ],
    "photo": null,
    "related": [
      "oyster-mushroom",
      "rice"
    ]
  },
  {
    "id": "shiitake",
    "title": "Shiitake mushroom",
    "scientific": "Lentinula edodes",
    "category": "Biology",
    "group": "Fungi",
    "aliases": [
      "shiitake",
      "shiitake mushroom"
    ],
    "summary": "A wood-decomposing fungus widely cultivated for food.",
    "classification": "Fungi · Basidiomycota · Agaricales · Omphalotaceae",
    "food": "conditional",
    "safety": "Use known cultivated food-grade mushrooms and cook thoroughly.",
    "sections": [
      {
        "title": "Description and identification",
        "body": "Shiitake commonly has a brown cap, pale gills and a fibrous stem. Cap appearance varies with conditions. These features overlap with other fungi and are not a wild mushroom identification method."
      },
      {
        "title": "Habitat, biology and ecology",
        "body": "The fungus decomposes lignocellulosic material. Commercial production uses known strains on suitable logs or prepared substrates. Temperature, moisture and ventilation influence fruiting."
      },
      {
        "title": "Practical information and safety",
        "body": "Use reliably sourced cultivated mushrooms and established cooking methods. Raw or undercooked shiitake can cause skin reactions in some people. Avoid unverified medicinal claims and seek advice for suspected poisoning."
      }
    ],
    "facts": [
      "Shiitake naturally decomposes wood.",
      "It can be cultivated on logs or prepared substrates.",
      "Its name is associated with a host tree and the Japanese word for mushroom."
    ],
    "sources": [
      {
        "url": "https://serp-p.pids.gov.ph/publication/public/view?slug=advances-on-myko-pharming-of-wild-edible-mushrooms-in-the-philippines-for-the-biofunctional-food-ind",
        "label": "PIDS research portal · Philippine edible mushroom research"
      },
      {
        "url": "https://www.who.int/news-room/fact-sheets/detail/natural-toxins-in-food",
        "label": "WHO · Natural toxins in food"
      },
      {
        "url": "https://www.gbif.org/species/search",
        "label": "GBIF · Taxonomy and distribution"
      }
    ],
    "photo": null,
    "related": [
      "oyster-mushroom",
      "straw-mushroom"
    ]
  },
  {
    "id": "wood-ear",
    "title": "Wood ear fungi",
    "scientific": "Auricularia spp.",
    "category": "Biology",
    "group": "Fungi",
    "aliases": [
      "tengang daga",
      "wood ear",
      "black fungus"
    ],
    "summary": "A group of jelly-like fungi with several cultivated food species.",
    "classification": "Fungi · Basidiomycota · Auriculariales · Auriculariaceae",
    "food": "conditional",
    "safety": "Known commercial edible species only; do not forage from this description.",
    "sections": [
      {
        "title": "Description and identification",
        "body": "Fruiting bodies often appear thin, ear-shaped or irregularly folded and gelatinous when moist. Several species and other jelly fungi can resemble one another; common names do not establish identity."
      },
      {
        "title": "Habitat, biology and ecology",
        "body": "Many wood ears grow on woody material and help decompose it. Their texture changes with hydration. Cultivated strains can be produced under controlled conditions using prepared substrates."
      },
      {
        "title": "Practical information and safety",
        "body": "Use packaged food-grade mushrooms following storage, rehydration and cooking directions. Discard spoiled or improperly stored material. Never assume that a wild ear-shaped fungus is safe to eat."
      }
    ],
    "facts": [
      "Wood ears become more flexible when hydrated.",
      "They are fungi rather than plants.",
      "Several different species are sold under the name wood ear."
    ],
    "sources": [
      {
        "url": "https://serp-p.pids.gov.ph/publication/public/view?slug=advances-on-myko-pharming-of-wild-edible-mushrooms-in-the-philippines-for-the-biofunctional-food-ind",
        "label": "PIDS research portal · Philippine edible mushroom research"
      },
      {
        "url": "https://www.who.int/news-room/fact-sheets/detail/natural-toxins-in-food",
        "label": "WHO · Natural toxins in food"
      },
      {
        "url": "https://www.gbif.org/species/search",
        "label": "GBIF · Taxonomy and distribution"
      }
    ],
    "photo": null,
    "related": [
      "shiitake",
      "bread-mold"
    ]
  },
  {
    "id": "philippine-coucal",
    "title": "Philippine coucal",
    "scientific": "Centropus viridis",
    "category": "Biology",
    "group": "Birds",
    "aliases": [
      "sabukot"
    ],
    "summary": "A Philippine endemic cuckoo with a long tail and robust body.",
    "classification": "Aves · Cuculiformes · Cuculidae",
    "safety": "Observe from paths without disturbing dense nesting vegetation. Local names may refer to more than one coucal.",
    "food": "not-for-consumption",
    "sections": [
      {
        "title": "Description and identification",
        "body": "Adults often show dark plumage and contrasting chestnut wings; young birds can be barred. Compare shape, voice and geographic range rather than relying on color alone."
      },
      {
        "title": "Habitat, biology and uses",
        "body": "Often searches dense vegetation for insects and other small animals. Unlike many familiar cuckoos, coucals build nests and care for their young."
      },
      {
        "title": "Safety and responsible observation",
        "body": "Observe from paths without disturbing dense nesting vegetation. Local names may refer to more than one coucal."
      }
    ],
    "facts": [
      "Coucals are members of the cuckoo family.",
      "They raise their own young.",
      "Their long tails help maneuver through vegetation."
    ],
    "sources": [
      {
        "url": "https://www.gbif.org/species/search",
        "label": "GBIF · Taxonomy and occurrence records"
      }
    ],
    "photo": null,
    "related": [
      "pied-fantail"
    ]
  },
  {
    "id": "philippine-hornbill",
    "title": "Philippine hornbill",
    "scientific": "Penelopides manillae",
    "category": "Biology",
    "group": "Birds",
    "aliases": [
      "tarictic hornbill"
    ],
    "summary": "A forest hornbill endemic to Luzon and nearby islands.",
    "classification": "Aves · Bucerotiformes · Bucerotidae",
    "safety": "Never approach active cavities or collect birds. Protect mature forest trees and avoid publishing sensitive nest locations.",
    "food": "not-for-consumption",
    "sections": [
      {
        "title": "Description and identification",
        "body": "A curved bill with a casque and contrasting plumage are useful clues. Males and females differ in coloration. Other Philippine hornbills are distinct species, including the Visayan hornbill."
      },
      {
        "title": "Habitat, biology and uses",
        "body": "Feeds on fruits and small animals in forest habitats. Fruit consumption can contribute to seed dispersal. Nesting depends on suitable tree cavities."
      },
      {
        "title": "Safety and responsible observation",
        "body": "Never approach active cavities or collect birds. Protect mature forest trees and avoid publishing sensitive nest locations."
      }
    ],
    "facts": [
      "Hornbills have a casque above the bill.",
      "Many hornbills disperse seeds.",
      "The female nests in a partly sealed cavity."
    ],
    "sources": [
      {
        "url": "https://www.gbif.org/species/search",
        "label": "GBIF · Taxonomy and occurrence records"
      }
    ],
    "photo": null,
    "related": [
      "philippine-eagle"
    ]
  },
  {
    "id": "visayan-hornbill",
    "title": "Visayan hornbill",
    "scientific": "Penelopides panini",
    "category": "Biology",
    "group": "Birds",
    "aliases": [
      "tarictic"
    ],
    "summary": "An endangered hornbill of the western Visayas.",
    "classification": "Aves · Bucerotiformes · Bucerotidae",
    "safety": "Observe without approaching nests. This species is not a general name for all hornbills in the Visayas; do not assume occurrence on Leyte.",
    "food": "not-for-consumption",
    "sections": [
      {
        "title": "Description and identification",
        "body": "A relatively small hornbill with a prominent curved bill. Plumage differs between sexes. Range and multiple anatomical features distinguish it from related hornbills."
      },
      {
        "title": "Habitat, biology and uses",
        "body": "Forest fruits are important foods, and large trees provide nesting cavities. Habitat fragmentation and hunting threaten remaining populations."
      },
      {
        "title": "Safety and responsible observation",
        "body": "Observe without approaching nests. This species is not a general name for all hornbills in the Visayas; do not assume occurrence on Leyte."
      }
    ],
    "facts": [
      "Hornbills can transport seeds away from parent trees.",
      "Nesting cavities are important habitat resources.",
      "Several Philippine hornbill species are island endemics."
    ],
    "sources": [
      {
        "url": "https://www.bmb.gov.ph/",
        "label": "DENR · Biodiversity Management Bureau"
      }
    ],
    "photo": null,
    "related": [
      "philippine-hornbill"
    ]
  },
  {
    "id": "philippine-deer",
    "title": "Philippine deer",
    "scientific": "Rusa marianna",
    "category": "Biology",
    "group": "Mammals",
    "aliases": [
      "usa"
    ],
    "summary": "A native Philippine deer associated with forest and grassland mosaics.",
    "classification": "Mammalia · Artiodactyla · Cervidae",
    "safety": "Do not pursue, trap or feed deer. Report injured wildlife to authorities; avoid publicizing sensitive locations.",
    "food": "not-for-consumption",
    "sections": [
      {
        "title": "Description and identification",
        "body": "A brown deer with slender legs and relatively short tail. Males develop antlers; size and coat vary. Distinguish from other deer using geography and expert identification."
      },
      {
        "title": "Habitat, biology and uses",
        "body": "Browses and grazes on plant material. Cover provides shelter and feeding opportunities. Hunting and habitat change threaten populations."
      },
      {
        "title": "Safety and responsible observation",
        "body": "Do not pursue, trap or feed deer. Report injured wildlife to authorities; avoid publicizing sensitive locations."
      }
    ],
    "facts": [
      "Antlers are shed and regrown.",
      "Deer are ruminants.",
      "Their hooves support movement over varied ground."
    ],
    "sources": [
      {
        "url": "https://www.bmb.gov.ph/",
        "label": "DENR · Biodiversity Management Bureau"
      }
    ],
    "photo": null,
    "related": [
      "visayan-warty-pig"
    ]
  },
  {
    "id": "philippine-porcupine",
    "title": "Philippine porcupine",
    "scientific": "Hystrix pumila",
    "category": "Biology",
    "group": "Mammals",
    "aliases": [
      "Palawan porcupine"
    ],
    "summary": "A spiny rodent endemic to the Palawan faunal region.",
    "classification": "Mammalia · Rodentia · Hystricidae",
    "safety": "Never handle or corner a porcupine. Do not collect quills from living animals or treat wildlife as a food resource.",
    "food": "not-for-consumption",
    "sections": [
      {
        "title": "Description and identification",
        "body": "The body bears stiff quills and coarse hairs. It is a rodent, not a hedgehog. Observe from a distance because defensive quills can injure."
      },
      {
        "title": "Habitat, biology and uses",
        "body": "Feeds on plant material and is often active at night. Suitable shelter and vegetation are important. Its natural distribution is restricted geographically."
      },
      {
        "title": "Safety and responsible observation",
        "body": "Never handle or corner a porcupine. Do not collect quills from living animals or treat wildlife as a food resource."
      }
    ],
    "facts": [
      "Quills are modified hairs.",
      "Porcupines cannot shoot their quills.",
      "Their incisors grow continuously."
    ],
    "sources": [
      {
        "url": "https://www.gbif.org/species/search",
        "label": "GBIF · Taxonomy and occurrence records"
      }
    ],
    "photo": null,
    "related": [
      "palawan-pangolin"
    ]
  },
  {
    "id": "cicadas",
    "title": "Cicadas",
    "scientific": "Cicadoidea",
    "category": "Biology",
    "group": "Insects & Invertebrates",
    "aliases": [
      "kuliglig"
    ],
    "summary": "Insects known for loud calls and long immature development underground.",
    "classification": "Insecta · Hemiptera · Cicadoidea",
    "safety": "Observe without removing emerging insects from their supports. Not all cicadas have the famous 13- or 17-year cycles.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "Description and identification",
        "body": "Adults have broad heads, prominent eyes and membranous wings. Calls and body features vary across species. The empty shell on a tree may be a shed nymphal exoskeleton."
      },
      {
        "title": "Habitat, biology and uses",
        "body": "Nymphs feed on plant fluids underground. Adults emerge, reproduce and lay eggs. Males of many species produce calls using specialized abdominal structures."
      },
      {
        "title": "Safety and responsible observation",
        "body": "Observe without removing emerging insects from their supports. Not all cicadas have the famous 13- or 17-year cycles."
      }
    ],
    "facts": [
      "Cicadas produce sound using tymbals.",
      "Their shed skins are called exuviae.",
      "Most species are not periodical cicadas."
    ],
    "sources": [
      {
        "url": "https://www.gbif.org/species/search",
        "label": "GBIF · Taxonomy and occurrence records"
      }
    ],
    "photo": null,
    "related": [
      "dragonflies"
    ]
  },
  {
    "id": "praying-mantises",
    "title": "Praying mantises",
    "scientific": "Mantodea",
    "category": "Biology",
    "group": "Insects & Invertebrates",
    "aliases": [
      "mantis"
    ],
    "summary": "Predatory insects with specialized grasping forelegs.",
    "classification": "Insecta · Mantodea",
    "safety": "Observe without handling or moving animals between habitats. Do not assume a mantis will selectively remove agricultural pests.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "Description and identification",
        "body": "A triangular head, elongated thorax and folded spiny forelegs are common features. Some species resemble leaves or twigs, and body size varies widely."
      },
      {
        "title": "Habitat, biology and uses",
        "body": "Mantises capture other animals, mostly insects, using rapid foreleg movements. Females deposit eggs in protective cases called oothecae. They can eat beneficial insects as well as pests."
      },
      {
        "title": "Safety and responsible observation",
        "body": "Observe without handling or moving animals between habitats. Do not assume a mantis will selectively remove agricultural pests."
      }
    ],
    "facts": [
      "Mantises can rotate their heads extensively.",
      "Egg cases are called oothecae.",
      "Camouflage varies greatly among species."
    ],
    "sources": [
      {
        "url": "https://www.gbif.org/species/search",
        "label": "GBIF · Taxonomy and occurrence records"
      }
    ],
    "photo": null,
    "related": [
      "weaver-ants"
    ]
  },
  {
    "id": "crown-of-thorns",
    "title": "Crown-of-thorns sea stars",
    "scientific": "Acanthaster spp.",
    "category": "Biology",
    "group": "Marine life",
    "aliases": [
      "crown of thorns"
    ],
    "summary": "Spiny coral-feeding sea stars of Indo-Pacific reefs.",
    "classification": "Echinodermata · Asteroidea · Acanthasteridae",
    "safety": "Spines can cause painful injuries. Avoid contact and seek medical assessment after punctures. Report outbreaks to marine managers rather than attempting removal yourself.",
    "food": "not-for-consumption",
    "sections": [
      {
        "title": "Description and identification",
        "body": "Multiple arms and dense sharp spines distinguish these sea stars from many other reef animals. Species-level taxonomy is complex; never touch to confirm identity."
      },
      {
        "title": "Habitat, biology and uses",
        "body": "They feed on coral tissue. Natural populations are part of reef ecosystems, but outbreaks can cause substantial coral loss. Reef conditions and ecological interactions influence outbreaks."
      },
      {
        "title": "Safety and responsible observation",
        "body": "Spines can cause painful injuries. Avoid contact and seek medical assessment after punctures. Report outbreaks to marine managers rather than attempting removal yourself."
      }
    ],
    "facts": [
      "Sea stars are echinoderms, not fish.",
      "They can feed by extending stomach tissue over prey.",
      "Outbreaks can damage living coral cover."
    ],
    "sources": [
      {
        "url": "https://www.gbif.org/species/search",
        "label": "GBIF · Taxonomy and occurrence records"
      }
    ],
    "photo": null,
    "related": [
      "coral-reefs"
    ]
  },
  {
    "id": "nautiluses",
    "title": "Nautiluses",
    "scientific": "Nautilidae",
    "category": "Biology",
    "group": "Marine life",
    "aliases": [
      "nautilus"
    ],
    "summary": "Marine cephalopods with external chambered shells.",
    "classification": "Mollusca · Cephalopoda · Nautilida",
    "safety": "Do not collect live animals or purchase shells of uncertain lawful origin. International trade is regulated.",
    "food": "not-for-consumption",
    "sections": [
      {
        "title": "Description and identification",
        "body": "The coiled external shell contains chambers; the animal occupies the outermost living chamber. Numerous slender appendages surround the mouth. Shell markings alone may not resolve species."
      },
      {
        "title": "Habitat, biology and uses",
        "body": "Nautiluses use chambers in buoyancy regulation and inhabit suitable reef slopes. They scavenge and consume animal material. Slow reproduction makes populations vulnerable to harvesting."
      },
      {
        "title": "Safety and responsible observation",
        "body": "Do not collect live animals or purchase shells of uncertain lawful origin. International trade is regulated."
      }
    ],
    "facts": [
      "Nautiluses are relatives of octopuses.",
      "Their shell has internal chambers.",
      "They lack the suckers typical of many other cephalopods."
    ],
    "sources": [
      {
        "url": "https://www.gbif.org/species/search",
        "label": "GBIF · Taxonomy and occurrence records"
      }
    ],
    "photo": null,
    "related": [
      "octopuses"
    ]
  },
  {
    "id": "seahorses",
    "title": "Seahorses",
    "scientific": "Hippocampus spp.",
    "category": "Biology",
    "group": "Fish",
    "aliases": [
      "kabayo-kabayohan"
    ],
    "summary": "Small marine fishes with upright posture and grasping tails.",
    "classification": "Actinopterygii · Syngnathiformes · Syngnathidae",
    "safety": "Do not touch, collect or purchase wild seahorses. Protect seagrass and avoid disturbing animals for photography.",
    "food": "not-for-consumption",
    "sections": [
      {
        "title": "Description and identification",
        "body": "A horse-like head, tubular snout, bony body rings and prehensile tail characterize the group. Species differ in spines, proportions and markings."
      },
      {
        "title": "Habitat, biology and uses",
        "body": "Seahorses feed on small crustaceans and other tiny prey. Many live among seagrass, algae or reef structures. Males carry developing embryos in a brood pouch."
      },
      {
        "title": "Safety and responsible observation",
        "body": "Do not touch, collect or purchase wild seahorses. Protect seagrass and avoid disturbing animals for photography."
      }
    ],
    "facts": [
      "Male seahorses carry developing embryos.",
      "They swim using a small dorsal fin.",
      "Their tails can grip vegetation."
    ],
    "sources": [
      {
        "url": "https://www.gbif.org/species/search",
        "label": "GBIF · Taxonomy and occurrence records"
      }
    ],
    "photo": null,
    "related": [
      "mangroves"
    ]
  },
  {
    "id": "breadfruit",
    "title": "Breadfruit",
    "scientific": "Artocarpus altilis",
    "category": "Biology",
    "group": "Plants",
    "aliases": [
      "rimas"
    ],
    "summary": "A tropical tree producing starchy fruits used in established cuisines.",
    "classification": "Plantae · Rosales · Moraceae",
    "safety": "Known food-grade breadfruit is commonly cooked before eating. Do not substitute unidentified fruits or assume every part of the tree is edible.",
    "food": "food",
    "sections": [
      {
        "title": "Description and identification",
        "body": "Large lobed leaves and rounded textured fruits are common features. Related Artocarpus species can resemble it, so use verified cultivated produce."
      },
      {
        "title": "Habitat, biology and uses",
        "body": "The fruit is a multiple fruit formed from a flower cluster. Many cultivated varieties are propagated vegetatively. Trees provide shade and carbohydrate-rich food."
      },
      {
        "title": "Safety and responsible observation",
        "body": "Known food-grade breadfruit is commonly cooked before eating. Do not substitute unidentified fruits or assume every part of the tree is edible."
      }
    ],
    "facts": [
      "Breadfruit is related to jackfruit.",
      "Its fruit develops from many flowers.",
      "Many cultivated varieties are seedless."
    ],
    "sources": [
      {
        "url": "https://powo.science.kew.org/",
        "label": "Kew · Plants of the World Online"
      },
      {
        "url": "https://www.who.int/news-room/fact-sheets/detail/food-safety",
        "label": "WHO · Food safety"
      }
    ],
    "photo": null,
    "related": [
      "jackfruit"
    ]
  },
  {
    "id": "calamansi",
    "title": "Calamansi",
    "scientific": "Citrus × microcarpa",
    "category": "Biology",
    "group": "Plants",
    "aliases": [
      "kalamansi"
    ],
    "summary": "A cultivated citrus hybrid producing small acidic fruits.",
    "classification": "Plantae · Sapindales · Rutaceae",
    "safety": "Use washed food-grade fruit. Acidic juice is not a substitute for safe water, disinfection or medical treatment. Avoid unidentified ornamental citrus treated with unsuitable chemicals.",
    "food": "food",
    "sections": [
      {
        "title": "Description and identification",
        "body": "Small glossy leaves, fragrant white flowers and round fruits are familiar features. Fruit color changes with maturity and conditions; citrus taxonomy includes complex hybrids."
      },
      {
        "title": "Habitat, biology and uses",
        "body": "The juice is used in drinks and cooking. Trees require suitable light, drainage and management of pests and diseases."
      },
      {
        "title": "Safety and responsible observation",
        "body": "Use washed food-grade fruit. Acidic juice is not a substitute for safe water, disinfection or medical treatment. Avoid unidentified ornamental citrus treated with unsuitable chemicals."
      }
    ],
    "facts": [
      "Calamansi is a citrus hybrid.",
      "Citrus peel contains aromatic oils.",
      "Green fruit can already be useful in cooking."
    ],
    "sources": [
      {
        "url": "https://powo.science.kew.org/",
        "label": "Kew · Plants of the World Online"
      },
      {
        "url": "https://www.who.int/news-room/fact-sheets/detail/food-safety",
        "label": "WHO · Food safety"
      }
    ],
    "photo": null,
    "related": [
      "mango"
    ]
  },
  {
    "id": "pandan",
    "title": "Fragrant pandan",
    "scientific": "Pandanus amaryllifolius",
    "category": "Biology",
    "group": "Plants",
    "aliases": [
      "pandan"
    ],
    "summary": "A cultivated aromatic plant used to flavor Southeast Asian foods.",
    "classification": "Plantae · Pandanales · Pandanaceae",
    "safety": "Use verified culinary leaves from a safe source. Do not eat unidentified screw pine leaves or use concentrated preparations as medicines.",
    "food": "food",
    "sections": [
      {
        "title": "Description and identification",
        "body": "Long narrow leaves grow in clusters and have a characteristic fragrance when damaged. Other screw pines may have sharp leaf margins and different uses; scent alone is not reliable identification."
      },
      {
        "title": "Habitat, biology and uses",
        "body": "Known culinary pandan is propagated vegetatively and used for aroma in rice, desserts and other foods. Its leaves are commonly removed after flavoring."
      },
      {
        "title": "Safety and responsible observation",
        "body": "Use verified culinary leaves from a safe source. Do not eat unidentified screw pine leaves or use concentrated preparations as medicines."
      }
    ],
    "facts": [
      "Pandan is not a grass.",
      "Its fragrance is important in many regional cuisines.",
      "Screw pines belong to a distinct plant family."
    ],
    "sources": [
      {
        "url": "https://powo.science.kew.org/",
        "label": "Kew · Plants of the World Online"
      },
      {
        "url": "https://www.who.int/news-room/fact-sheets/detail/food-safety",
        "label": "WHO · Food safety"
      }
    ],
    "photo": null,
    "related": [
      "rice"
    ]
  },
  {
    "id": "tuba-tuba",
    "title": "Physic nut",
    "scientific": "Jatropha curcas",
    "category": "Biology",
    "group": "Plants",
    "aliases": [
      "tuba-tuba"
    ],
    "summary": "A shrub with poisonous seeds and other potentially harmful tissues.",
    "classification": "Plantae · Malpighiales · Euphorbiaceae",
    "safety": "Do not ingest any part or attempt home oil processing. Suspected ingestion warrants prompt poison or medical advice; do not induce vomiting.",
    "food": "toxic",
    "sections": [
      {
        "title": "Description and identification",
        "body": "Broad lobed leaves, small flowers and capsules containing seeds are typical. Several related plants look similar; never taste seeds to identify them."
      },
      {
        "title": "Habitat, biology and uses",
        "body": "The plant has been grown as a hedge and studied for industrial oil. Industrial uses do not establish suitability for food or home remedies."
      },
      {
        "title": "Safety and responsible observation",
        "body": "Do not ingest any part or attempt home oil processing. Suspected ingestion warrants prompt poison or medical advice; do not induce vomiting."
      }
    ],
    "facts": [
      "Physic nut belongs to the spurge family.",
      "Industrial oil use does not imply edibility.",
      "Seeds can cause serious gastrointestinal illness."
    ],
    "sources": [
      {
        "url": "https://powo.science.kew.org/",
        "label": "Kew · Plants of the World Online"
      }
    ],
    "photo": null,
    "related": [
      "castor-oil-plant"
    ]
  },
  {
    "id": "golden-apple-snail",
    "title": "Golden apple snail",
    "scientific": "Pomacea canaliculata",
    "category": "Biology",
    "group": "Insects & Invertebrates",
    "aliases": [
      "golden kuhol"
    ],
    "summary": "An introduced freshwater snail that can damage rice crops.",
    "classification": "Mollusca · Gastropoda · Ampullariidae",
    "safety": "Do not eat raw or undercooked snails or handle egg masses unnecessarily. Unknown harvest sites and species are unsuitable for food; follow agricultural guidance for management.",
    "food": "conditional",
    "sections": [
      {
        "title": "Description and identification",
        "body": "A rounded shell and conspicuous pink egg masses above water are useful clues, but related apple snails can look similar."
      },
      {
        "title": "Habitat, biology and uses",
        "body": "The snail consumes aquatic vegetation and can damage young rice plants. It reproduces in suitable freshwater habitats and may spread through movement of plants and water."
      },
      {
        "title": "Safety and responsible observation",
        "body": "Do not eat raw or undercooked snails or handle egg masses unnecessarily. Unknown harvest sites and species are unsuitable for food; follow agricultural guidance for management."
      }
    ],
    "facts": [
      "Apple snails are mollusks.",
      "Egg masses are often laid above water.",
      "Introduced populations can affect agriculture."
    ],
    "sources": [
      {
        "url": "https://www.gbif.org/species/search",
        "label": "GBIF · Taxonomy and occurrence records"
      },
      {
        "url": "https://www.who.int/news-room/fact-sheets/detail/food-safety",
        "label": "WHO · Food safety"
      }
    ],
    "photo": null,
    "related": [
      "rice"
    ]
  },
  {
    "id": "termite-fungi",
    "title": "Termite-associated mushrooms",
    "scientific": "Termitomyces spp.",
    "category": "Biology",
    "group": "Fungi",
    "aliases": [
      "termite mushroom"
    ],
    "summary": "A group of fungi cultivated by certain fungus-growing termites.",
    "classification": "Fungi · Agaricales · Lyophyllaceae",
    "safety": "Some species are consumed in established local food systems, but never eat a wild mushroom based on this entry or a photograph. Obtain expert identification and food-grade sources.",
    "food": "unknown",
    "sections": [
      {
        "title": "Description and identification",
        "body": "Fruiting bodies vary in cap shape, color and size. Some have a long underground extension connected to termite-associated material. These features do not establish safe identification."
      },
      {
        "title": "Habitat, biology and uses",
        "body": "Certain termites maintain fungal gardens that help process plant material. The fungus and insects participate in a specialized mutualistic relationship."
      },
      {
        "title": "Safety and responsible observation",
        "body": "Some species are consumed in established local food systems, but never eat a wild mushroom based on this entry or a photograph. Obtain expert identification and food-grade sources."
      }
    ],
    "facts": [
      "Termites can cultivate fungi.",
      "The visible mushroom is a reproductive structure.",
      "Mutualism can benefit both interacting organisms."
    ],
    "sources": [
      {
        "url": "https://www.mycobank.org/",
        "label": "MycoBank · Fungal taxonomy"
      }
    ],
    "photo": null,
    "related": [
      "wood-ear"
    ]
  },
  ...marineAnimals,
  ...coastalEcology,
  ...scienceHistory,
  ...coreSubjects,
];
export const entryPath=(id:string)=>'#/encyclopedia/'+id;
export const entryFor=(id:string)=>entries.find(e=>e.id===id);
