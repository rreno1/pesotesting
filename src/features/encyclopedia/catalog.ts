export type Entry={id:string;title:string;scientific:string;category:string;group:string;aliases:string[];summary:string;classification:string;safety:string;food:'food'|'conditional'|'not-for-consumption'|'not-applicable'|'toxic'|'unknown';sections:{title:string;body:string}[];facts:string[];sources:{url:string;label:string}[];photo:string|null;related:string[]};
export const categories=["Biology","Earth science","Physics","Chemistry","Meteorology","Astronomy","Knots & Lashings","Navigation","Tools & Equipment","Engineering","Mathematics","History & Civilization"];
export const entries:Entry[]=[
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
  }
];
export const entryPath=(id:string)=>'#/encyclopedia/'+id;
export const entryFor=(id:string)=>entries.find(e=>e.id===id);
