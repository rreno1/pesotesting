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
  }
];
export const entryPath=(id:string)=>'#/encyclopedia/'+id;
export const entryFor=(id:string)=>entries.find(e=>e.id===id);
