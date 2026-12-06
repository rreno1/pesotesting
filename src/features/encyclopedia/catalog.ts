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
  }
];
export const entryPath=(id:string)=>'#/encyclopedia/'+id;
export const entryFor=(id:string)=>entries.find(e=>e.id===id);
