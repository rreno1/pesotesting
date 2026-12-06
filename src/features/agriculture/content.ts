import { philippineFarming } from './philippine-farming';

export type AgricultureArticle={id:string;category:string;title:string;description:string;scientific?:string;sections:{title:string;body:string}[];checklist:string[];source:string};
export const agricultureArticles: AgricultureArticle[] = [
  ...philippineFarming,
  {
    "id": "home-garden",
    "category": "Emergency agriculture",
    "title": "Planning a tropical household food garden",
    "description": "Build a productive, manageable garden using the space and resources you already have.",
    "sections": [
      {
        "title": "Site and materials",
        "body": "Choose a location that receives several hours of direct sun, drains after rain, and can be reached with safe irrigation water. Map shade, slopes, flooding paths and existing trees. Start with a few beds or clean containers rather than clearing a large area."
      },
      {
        "title": "Plan your food supply",
        "body": "Select several locally adapted crops with different harvest times. Combine leafy greens for early harvests with beans, fruiting vegetables and sweet potatoes for later harvests. Keep a seed reserve and plant small batches at intervals instead of sowing everything at once."
      },
      {
        "title": "Prepare and plant",
        "body": "Remove weeds and debris, loosen compacted soil without working it while saturated, and mix in mature compost. Leave paths for access. Sow according to the seed packet and label each row with crop and planting date."
      },
      {
        "title": "Maintain and adapt",
        "body": "Inspect crops daily during establishment. Check moisture before watering, mulch exposed soil, and record pests, germination and harvests. In storm-prone areas keep drainage channels open and secure lightweight trellises before strong winds."
      }
    ],
    "checklist": [
      "Safe site and water",
      "Locally adapted seeds",
      "Planting dates recorded",
      "Drainage and wind protection"
    ],
    "source": "FAO — Improving nutrition through home gardening: a training package for field workers in Southeast Asia"
  },
  {
    "id": "soil-beds",
    "category": "Soil science",
    "title": "Preparing soil and raised beds",
    "description": "Assess drainage, structure and fertility before planting.",
    "sections": [
      {
        "title": "Assess the site",
        "body": "Dig a small inspection hole. Note compacted layers, standing water, roots and debris. Soil that remains waterlogged after rain needs drainage improvements or raised beds. Avoid former dumps, industrial land or soil suspected of contamination unless tested."
      },
      {
        "title": "Build a bed",
        "body": "Mark a bed narrow enough to reach the middle without stepping on it. Loosen the soil with a fork and break large clods gently. Add mature compost and shape the surface so excess rain can drain to a safe outlet."
      },
      {
        "title": "Manage fertility",
        "body": "Arrange a soil test where possible. Apply lime and fertilizer only according to crop needs and test results; more is not necessarily better. Avoid concentrated fertilizer directly against roots or seeds."
      },
      {
        "title": "Protect soil",
        "body": "Cover bare ground with clean organic mulch, keeping it away from stems. Rotate crop families and avoid walking on beds. Observe water infiltration and plant growth; change the plan if soil remains saturated or compacted."
      }
    ],
    "checklist": [
      "Drainage checked",
      "Contamination risks assessed",
      "Mature compost available",
      "Beds accessible from paths"
    ],
    "source": "FAO — Improving nutrition through home gardening; University of Minnesota Extension — Planting the vegetable garden"
  },
  {
    "id": "seed-starting",
    "category": "Plant propagation",
    "title": "Starting seeds and transplanting seedlings",
    "description": "Raise vigorous seedlings and reduce losses during transplanting.",
    "sections": [
      {
        "title": "Prepare",
        "body": "Use clean containers with drainage and a suitable clean seed-starting medium. Choose sound seeds of a variety appropriate to the local climate. Label each container."
      },
      {
        "title": "Sow",
        "body": "Moisten the medium before sowing. Follow the crop's recommended depth; tiny seeds often require only a shallow covering. Water gently and keep moist, not saturated. Provide suitable warmth and bright light after emergence."
      },
      {
        "title": "Thin and harden",
        "body": "Thin overcrowded seedlings and remove weak or diseased ones. Over several days gradually expose healthy seedlings to outdoor sun, wind and temperature. Begin with protected conditions and increase exposure according to plant response."
      },
      {
        "title": "Transplant",
        "body": "Water seedlings before transplanting. Prepare holes and handle plants by the root ball or leaves rather than crushing stems. Plant at appropriate depth, settle soil around roots, water gently and protect new transplants from severe midday heat."
      }
    ],
    "checklist": [
      "Clean trays",
      "Labels",
      "Healthy seedlings",
      "Hardening completed"
    ],
    "source": "University of Minnesota Extension — Starting seeds indoors; Planting the vegetable garden"
  },
  {
    "id": "pechay",
    "category": "Crop cultivation",
    "title": "Growing pechay (bok choy)",
    "description": "Produce leafy vegetables in small beds or containers.",
    "sections": [
      {
        "title": "Choose conditions",
        "body": "Use a locally adapted variety and a sunny or lightly shaded position with good drainage. During intense heat, protect young plants from harsh afternoon sun. Sow in clean growing medium or prepared soil."
      },
      {
        "title": "Plan staggered harvests",
        "body": "Sow small batches at intervals rather than filling the entire garden at once. Label each planting date and retain seed for replacement. Choose a heat-tolerant local variety if growing in warm lowlands."
      },
      {
        "title": "Plant",
        "body": "Sow shallowly following the seed packet. Water with a gentle spray. Thin seedlings to the spacing recommended for the variety and intended harvest size, or transplant sturdy seedlings after acclimatization."
      },
      {
        "title": "Care",
        "body": "Keep soil evenly moist without flooding. Add mature compost before planting and avoid excessive nitrogen. Inspect leaf undersides for caterpillars and other pests. Use physical exclusion or hand removal where appropriate; avoid unapproved pesticide mixtures."
      },
      {
        "title": "Troubleshoot damaged leaves",
        "body": "Inspect for small holes, caterpillars, aphids and leaf yellowing. Use insect netting before pest pressure becomes severe, ensuring ventilation. Remove affected leaves when appropriate and avoid treating a nutrient or water problem with insecticide."
      },
      {
        "title": "Harvest",
        "body": "Pick healthy outer leaves or cut the entire plant when it reaches the desired size. Harvest during cooler hours and keep leaves shaded. Rinse with safe water before preparation and refrigerate promptly if available."
      }
    ],
    "checklist": [
      "Clean seed and soil",
      "Drainage",
      "Pest checks",
      "Clean harvest tools"
    ],
    "source": "FAO — Improving nutrition through home gardening; University of Minnesota Extension — Planting the vegetable garden and Managing plant diseases in the home garden",
    "scientific": "Brassica rapa subsp. chinensis"
  },
  {
    "id": "okra",
    "category": "Crop cultivation",
    "title": "Growing okra",
    "description": "Establish a warm-season crop and harvest tender pods regularly.",
    "sections": [
      {
        "title": "Prepare",
        "body": "Choose a sunny, warm, well-drained location. Use mature compost and appropriate fertility based on the soil. Select seeds from a locally suitable variety."
      },
      {
        "title": "Sow",
        "body": "Direct sow at the depth and spacing on the seed packet. Keep soil moist until emergence. Thin to healthy plants, allowing room for air circulation and access for harvesting."
      },
      {
        "title": "Manage spacing and establishment",
        "body": "Allow room to reach each plant and keep the canopy ventilated; adjust spacing to the seed supplier's mature plant size. Replace failed seedlings early, but avoid sowing into persistently wet soil."
      },
      {
        "title": "Maintain",
        "body": "Water at soil level during dry periods, especially while flowering and forming pods. Mulch and remove competing weeds. Inspect for aphids, leaf damage and disease; avoid working among wet plants if disease is present."
      },
      {
        "title": "Troubleshoot poor pod set",
        "body": "Check moisture, flower damage and pest activity before applying fertilizer. Avoid excessive nitrogen, and harvest pods regularly so they do not become woody and oversized."
      },
      {
        "title": "Harvest",
        "body": "Check plants frequently once pods begin forming. Cut young tender pods before they become tough, using clean shears. Wear gloves if the plant irritates your skin. Keep harvests cool and use or refrigerate promptly."
      }
    ],
    "checklist": [
      "Sunny bed",
      "Healthy seedlings",
      "Regular pest inspection",
      "Clean shears and gloves"
    ],
    "source": "FAO — Improving nutrition through home gardening; Setting up and running a school garden",
    "scientific": "Abelmoschus esculentus"
  },
  {
    "id": "irrigation",
    "category": "Water & irrigation",
    "title": "Watering and conserving irrigation water",
    "description": "Deliver water to roots while minimizing waste and contamination.",
    "sections": [
      {
        "title": "Select water",
        "body": "Use a water source suitable for food crop irrigation. Avoid untreated sewage, floodwater and contaminated runoff. Test uncertain sources; keep water containers covered and prevent mosquito breeding."
      },
      {
        "title": "Assess moisture",
        "body": "Check soil below the surface before watering. Adjust frequency to crop stage, rainfall, container size and soil type. Seedlings require particular attention because their root systems are shallow."
      },
      {
        "title": "Apply slowly",
        "body": "Water at the base of plants with a can, hose or drip system. Apply slowly enough for infiltration and stop if water pools or runs off. Morning irrigation often helps limit prolonged leaf wetness."
      },
      {
        "title": "Conserve and inspect",
        "body": "Mulch established beds, repair leaks and group plants with similar water needs. Check drip outlets for blockage and verify that the root zone is being wetted. Keep irrigation separate from drinking water and never assume stored rainwater is potable."
      }
    ],
    "checklist": [
      "Suitable water source",
      "Covered storage",
      "Root-zone moisture checked",
      "Leaks and drainage checked"
    ],
    "source": "University of Minnesota Extension — Watering the vegetable garden; FAO — Small-scale postharvest handling practices"
  },
  {
    "id": "compost",
    "category": "Fertilizers & composting",
    "title": "Making and using garden compost",
    "description": "Turn suitable plant residues into soil-building material.",
    "sections": [
      {
        "title": "Choose inputs",
        "body": "Use dry leaves, clean plant trimmings and suitable vegetable scraps. Exclude meat, oils, pet feces, treated wood, chemical residues and diseased plants from ordinary household piles."
      },
      {
        "title": "Build the pile",
        "body": "Choose a ventilated, drained site away from wells and flood pathways. Combine dry carbon-rich materials with moist green materials. Chop bulky material where practical and keep the pile damp like a wrung-out sponge, not dripping."
      },
      {
        "title": "Manage",
        "body": "Turn periodically to improve aeration. If the pile smells rotten, add dry material and increase aeration; if it remains dry, moisten gradually. Protect from heavy rain and pests. Wear gloves and wash hands."
      },
      {
        "title": "Finish",
        "body": "Wait until material is crumbly, earthy smelling and no longer heating after turning. Screen large fragments and return them to the next pile. Do not assume home compost has eliminated pathogens or weed seeds; avoid raw manure on ready-to-eat crops."
      }
    ],
    "checklist": [
      "Safe inputs",
      "Drainage",
      "Moisture and airflow",
      "Mature compost before use"
    ],
    "source": "FAO — Improving nutrition through home gardening; University of Minnesota Extension — Managing plant diseases in the home garden"
  },
  {
    "id": "pest-management",
    "category": "Pests & diseases",
    "title": "Integrated pest and disease management",
    "description": "Identify the cause before choosing the least harmful effective response.",
    "sections": [
      {
        "title": "Inspect",
        "body": "Walk beds regularly and examine new growth, undersides of leaves and the base of stems. Record affected crops, symptoms and recent weather. Do not assume every spot or wilt is an infectious disease."
      },
      {
        "title": "Prevent",
        "body": "Use healthy planting material, rotate crop families, improve airflow and manage weeds and irrigation. Clean tools and avoid moving infected soil or plants between beds. Keep beneficial insects and pollinators in mind."
      },
      {
        "title": "Intervene",
        "body": "Remove small infestations by hand when safe, install suitable insect barriers, and remove badly diseased material where appropriate. Seek local agricultural advice when symptoms spread or diagnosis is uncertain."
      },
      {
        "title": "Chemical safety",
        "body": "If a pesticide is necessary, use only a locally registered product labeled for the crop and pest. Follow the label exactly, including protective equipment, re-entry and preharvest intervals. Never mix household chemicals or increase application rates."
      }
    ],
    "checklist": [
      "Symptoms recorded",
      "Cause identified",
      "Nonchemical controls considered",
      "Label instructions followed if needed"
    ],
    "source": "University of Minnesota Extension — Managing plant diseases in the home garden"
  },
  {
    "id": "poultry",
    "category": "Livestock & poultry",
    "title": "Keeping a small household chicken flock",
    "description": "Plan housing, feeding, hygiene and daily monitoring before acquiring birds.",
    "sections": [
      {
        "title": "Prepare housing",
        "body": "Provide dry, ventilated, predator-resistant housing with shade, clean bedding, secure doors and enough space for birds to move and rest. Keep poultry out of food preparation spaces and vegetable beds."
      },
      {
        "title": "Feed and water",
        "body": "Provide a balanced ration appropriate for age and production stage, with clean drinking water always available. Protect feed from rodents and moisture. Remove spoiled feed and clean drinkers regularly."
      },
      {
        "title": "Biosecurity",
        "body": "Restrict visitors and contact with wild birds. Keep new birds separate initially and seek local veterinary guidance on quarantine and vaccines. Wash hands after handling birds and use separate footwear and equipment."
      },
      {
        "title": "Monitor health",
        "body": "Check appetite, activity, droppings and breathing daily. Separate sick birds where safe; contact a veterinarian or municipal agriculture office for sudden illness or deaths. Do not handle or eat sick or dead birds, and report suspected avian influenza."
      }
    ],
    "checklist": [
      "Safe housing ready",
      "Feed and clean water",
      "Biosecurity plan",
      "Veterinary contact"
    ],
    "source": "FAO — Small-scale poultry production; Gateway to poultry production and products: Management and housing"
  },
  {
    "id": "harvest-storage",
    "category": "Harvest & storage",
    "title": "Harvesting and storing vegetables safely",
    "description": "Reduce bruising, spoilage and contamination after harvest.",
    "sections": [
      {
        "title": "Harvest",
        "body": "Pick produce at suitable maturity using clean tools and containers. Work during cooler hours when practical. Avoid harvesting from contaminated or flooded fields until qualified local guidance confirms safety."
      },
      {
        "title": "Sort",
        "body": "Separate damaged, rotting or contaminated items immediately. Keep produce off bare ground and away from livestock, pesticides and dirty equipment. Handle gently and shade harvested crops."
      },
      {
        "title": "Store",
        "body": "Use clean ventilated containers and appropriate cool storage for each crop. Leafy vegetables generally need prompt cooling. Keep raw animal products separate from produce. Avoid sealing wet produce in warm containers."
      },
      {
        "title": "Use safely",
        "body": "Wash hands and rinse produce with safe water before preparation. Discard visibly spoiled or flood-contaminated food rather than attempting to wash it safe. Check stored food daily and use older sound produce first."
      }
    ],
    "checklist": [
      "Clean containers",
      "Shade or cooling",
      "Damaged items separated",
      "Safe preparation water"
    ],
    "source": "FAO — Small-scale postharvest handling practices"
  },
  {
    "id": "tomato",
    "category": "Crop cultivation",
    "title": "Growing tomatoes (kamatis)",
    "description": "Establish supported plants and manage fruit set in warm, humid gardens.",
    "scientific": "Solanum lycopersicum",
    "sections": [
      {
        "title": "Choose varieties and site",
        "body": "Select a locally adapted variety with resistance to diseases reported in your area. Bush types suit limited space; climbing types need sturdy supports. Choose sun, drainage and airflow; avoid beds recently used for eggplant, peppers or tomatoes. In very wet months consider an open-sided rain shelter."
      },
      {
        "title": "Raise seedlings",
        "body": "Sow seeds in clean trays in moist seed-starting medium. Provide light after germination and avoid stagnant water. Transplant compact, healthy seedlings with several true leaves after gradual outdoor acclimatization. Reject seedlings with wilt or mottled leaves."
      },
      {
        "title": "Prepare and transplant",
        "body": "Build raised beds where heavy rains collect. Use mature compost and a soil-test-based fertilizer plan. Space plants about 45–60 cm apart as a starting point for supported home-garden types; adjust for variety and airflow. Water in thoroughly and install stakes or cages early."
      },
      {
        "title": "Maintain water and nutrition",
        "body": "Check the root zone before irrigation. Water deeply enough to moisten roots rather than repeatedly wetting only the surface. Mulch without covering the stem. Avoid excessive nitrogen, which can promote leaves at the expense of fruit. Tie climbing plants loosely to supports as they grow."
      },
      {
        "title": "Manage flowering and fruit",
        "body": "Heat and very humid conditions can reduce fruit set. Keep water supply consistent and choose heat-tolerant varieties for exposed lowland gardens. Avoid severe pruning in intense sun. A plant with blossoms but no fruit may be heat-stressed rather than nutrient deficient."
      },
      {
        "title": "Inspect common problems",
        "body": "Look for sudden wilt, leaf spots, fruit borers and cracking. Wilting despite moist soil may indicate root disease or bacterial wilt; isolate affected plants and seek diagnosis. Blossom-end rot is commonly linked to disrupted calcium delivery during uneven water supply; correct irrigation before assuming a calcium shortage."
      },
      {
        "title": "Harvest and store",
        "body": "Harvest sound fruit at the desired maturity for its intended use; fruit that has begun changing color can finish ripening indoors. Cut or twist gently, keep dry and shaded, and sort out diseased fruit. Do not use moldy or flood-contaminated produce. Record first harvest and total usable kilograms."
      }
    ],
    "checklist": [
      "Suitable Solanum planting material and locally adapted variety selected",
      "Site prepared; drainage and water access checked",
      "Crop inspected regularly and growing conditions recorded",
      "Harvest maturity confirmed and clean containers ready"
    ],
    "source": "DA-ATI — High Value Crops techno-guides; University of Minnesota Extension — Growing tomatoes in home gardens"
  },
  {
    "id": "eggplant",
    "category": "Crop cultivation",
    "title": "Growing eggplant (talong)",
    "description": "Produce tender fruit while reducing borer and wilt damage.",
    "scientific": "Solanum melongena",
    "sections": [
      {
        "title": "Choose a site",
        "body": "Select adapted seeds and a sunny, drained bed. Rotate away from other nightshade crops where possible, especially if bacterial wilt occurred. Raised beds can help during extended rainfall but will not cure contaminated soil."
      },
      {
        "title": "Raise transplants",
        "body": "Sow in clean seedling medium and keep warm with good light. Thin or pot up as roots develop. Harden healthy seedlings gradually before field planting; postpone transplanting if flooding or extreme heat is expected."
      },
      {
        "title": "Set plants",
        "body": "Allow approximately 45–60 cm between plants in a small garden, with wider spacing for vigorous varieties and enough room to walk. Water the root ball in, mulch and install support before heavy fruit loads bend branches."
      },
      {
        "title": "Maintain growth",
        "body": "Inspect soil moisture and irrigate near roots. Supply nutrients according to soil analysis, splitting applications when appropriate. Remove weeds and avoid damaging shallow roots. Protect young transplants from wind and direct runoff."
      },
      {
        "title": "Check for shoot and fruit borers",
        "body": "Inspect wilted shoot tips and fruits for entry holes or frass. Remove and safely dispose of infested material instead of leaving it on the ground. Use pest exclusion where practical. Rotate crops and consult agricultural extension for registered controls and harvest intervals."
      },
      {
        "title": "Recognize harvest maturity",
        "body": "Harvest when fruit reaches useful size with glossy, firm skin and before seeds harden. Cut the stalk with shears, using gloves for prickly varieties. Frequent picking encourages further harvests. Shade fruit and avoid piling it under heavy loads."
      }
    ],
    "checklist": [
      "Suitable Solanum planting material and locally adapted variety selected",
      "Site prepared; drainage and water access checked",
      "Crop inspected regularly and growing conditions recorded",
      "Harvest maturity confirmed and clean containers ready"
    ],
    "source": "DA-ATI — High Value Crops techno-guides; University of Minnesota Extension — Growing eggplant in home gardens"
  },
  {
    "id": "ampalaya",
    "category": "Crop cultivation",
    "title": "Growing bitter gourd (ampalaya)",
    "description": "Train vigorous vines on a trellis and harvest immature fruit.",
    "scientific": "Momordica charantia",
    "sections": [
      {
        "title": "Select planting material",
        "body": "Use reliable seeds of a variety adapted to the local market and climate. Choose a sunny, drained site with access to water. Avoid planting immediately after other gourds where disease pressure is high."
      },
      {
        "title": "Build the trellis first",
        "body": "Set posts firmly and connect them with durable overhead lines or a mesh panel. Ensure the structure supports wet vines and fruit and can be inspected safely. Leave a pathway beneath or beside it. Reinforce before storms and keep clear of power lines."
      },
      {
        "title": "Sow and establish",
        "body": "Plant in prepared hills about 80–100 cm apart as a starting field layout, adjusting row spacing for the trellis design. Sow according to seed instructions. Keep soil moist during establishment and retain healthy plants. Guide vines up the support without constricting stems."
      },
      {
        "title": "Care for flowers and fruit",
        "body": "Keep moisture consistent during flowering and fruit enlargement. Avoid excessive nitrogen. Male and female flowers may occur separately on the plant; protect pollinators and avoid unnecessary spraying during bloom."
      },
      {
        "title": "Manage pests",
        "body": "Inspect fruit for punctures, soft spots and larvae, and leaves for mildew. Collect damaged fruit and remove it from the growing area. Clean fruit bags can help protect young fruits where appropriate; inspect underneath regularly. Use registered pesticide controls only when justified."
      },
      {
        "title": "Harvest repeatedly",
        "body": "Pick firm green fruits before they turn yellow or split, according to variety and intended use. Check the vines frequently and cut fruit without tearing the stems. Keep harvested fruit shaded and separated from damaged produce. Do not interpret bitterness as a universal indication that an unidentified gourd is safe."
      }
    ],
    "checklist": [
      "Suitable Momordica planting material and locally adapted variety selected",
      "Site prepared; drainage and water access checked",
      "Crop inspected regularly and growing conditions recorded",
      "Harvest maturity confirmed and clean containers ready"
    ],
    "source": "DA-ATI — High Value Crops techno-guides; DA High Value Crops Development Program — Vegetable Production"
  },
  {
    "id": "sitaw",
    "category": "Crop cultivation",
    "title": "Growing yardlong beans (sitaw)",
    "description": "Establish pole beans for a repeated harvest of tender pods.",
    "scientific": "Vigna unguiculata subsp. sesquipedalis",
    "sections": [
      {
        "title": "Choose seeds and location",
        "body": "Choose a pole or bush variety; only pole types require a tall trellis. Select a sunny site with loose, drained soil. Avoid continuously planting beans in the same bed. Save planting space for access during harvest."
      },
      {
        "title": "Plant directly",
        "body": "Sow into moist, prepared soil at the variety's recommended depth and spacing. Avoid saturating the seed bed; beans can rot before emergence in wet soil. Replace failed hills promptly with sound seed."
      },
      {
        "title": "Support pole beans",
        "body": "Set stakes or a net before vigorous climbing begins. Anchor it against wind and guide young stems onto the support. Leave enough separation to inspect plants without tangling vines."
      },
      {
        "title": "Water and feed",
        "body": "Prevent prolonged drought during flowering and pod growth. Apply nutrients according to soil conditions; beans can obtain nitrogen through root bacteria, so excessive nitrogen fertilizer is unnecessary in suitable soils. Do not assume nodulation supplies all nutrients."
      },
      {
        "title": "Monitor pests and disease",
        "body": "Look for aphids on new growth, pod borer holes, leaf spots and distorted growth. Remove badly affected pods and weeds that harbor pests. Avoid handling wet foliage unnecessarily and rotate with unrelated crops."
      },
      {
        "title": "Harvest and seed reserve",
        "body": "Pick tender pods while smooth and before seed bulges become large. Harvest frequently using clean hands or scissors. Reserve healthy plants specifically for dry seed if growing an open-pollinated variety; dry mature seed thoroughly before storing in labeled, moisture-resistant containers."
      }
    ],
    "checklist": [
      "Suitable Vigna planting material and locally adapted variety selected",
      "Site prepared; drainage and water access checked",
      "Crop inspected regularly and growing conditions recorded",
      "Harvest maturity confirmed and clean containers ready"
    ],
    "source": "DA-ATI — Gabay sa Pagtatanim ng Sitaw; DA-ATI — High Value Crops techno-guides"
  },
  {
    "id": "cucumber",
    "category": "Crop cultivation",
    "title": "Growing cucumber (pipino)",
    "description": "Raise productive vines for a steady supply of fresh cucumbers.",
    "scientific": "Cucumis sativus",
    "sections": [
      {
        "title": "Select variety and site",
        "body": "Choose a warm-season variety suited to local disease pressure. Some types require insect pollination while others set fruit without it; check the seed description. Provide sun, fertile drained soil and water."
      },
      {
        "title": "Sow and support",
        "body": "Direct sow after soil is warm and not saturated, following seed packet depth. For trellised home gardens begin with approximately 35–45 cm between plants, adjusting to variety and vigor. Install a sturdy mesh trellis early; bush types may grow without one."
      },
      {
        "title": "Establish roots",
        "body": "Keep the planting zone moist until seedlings establish. Thin crowded plants by cutting weaker seedlings rather than disturbing nearby roots. Apply mature compost and nutrients according to soil-test advice."
      },
      {
        "title": "Maintain during fruiting",
        "body": "Water at the base and maintain even soil moisture. Mulch to reduce evaporation and soil splash. Keep foliage ventilated and avoid excessive nitrogen. If flowers are not setting fruit, examine pollinator access and heat stress before applying more fertilizer."
      },
      {
        "title": "Check problems",
        "body": "Inspect older leaves for mildew and new growth for insects. Remove severely affected material and avoid carrying wet diseased foliage across beds. Rotate with non-gourd crops. Do not eat unexpectedly intensely bitter cucumbers; bitterness may indicate elevated cucurbitacins."
      },
      {
        "title": "Harvest",
        "body": "Pick firm fruit of the appropriate size for the variety before it becomes overgrown or yellow. Cut rather than pull the vines. Keep shaded, avoid crushing and refrigerate if available. Check plants frequently to prevent missed oversized fruit."
      }
    ],
    "checklist": [
      "Suitable Cucumis planting material and locally adapted variety selected",
      "Site prepared; drainage and water access checked",
      "Crop inspected regularly and growing conditions recorded",
      "Harvest maturity confirmed and clean containers ready"
    ],
    "source": "University of Minnesota Extension — Growing cucumbers in home gardens; Flower and fruit set in cucurbits"
  },
  {
    "id": "squash",
    "category": "Crop cultivation",
    "title": "Growing squash (kalabasa)",
    "description": "Manage spreading vines and harvest mature, storage-capable fruit.",
    "scientific": "Cucurbita spp.",
    "sections": [
      {
        "title": "Plan growing space",
        "body": "Choose a known edible variety. Allow substantial ground space for trailing types; compact cultivars need less room. Provide sunlight, drainage and a clean area for fruit to rest. Avoid low spots that flood during typhoons."
      },
      {
        "title": "Sow and establish",
        "body": "Sow in warm soil following the seed packet, preferably directly where roots can develop undisturbed. Plant in raised hills if drainage is poor. Thin to the recommended stand after emergence and mulch once seedlings are established."
      },
      {
        "title": "Manage vines",
        "body": "Guide vines away from paths and smaller crops. Provide enough space for airflow. Keep the root zone moist during flowering and fruit enlargement, using soil-level irrigation. Apply soil-test-based nutrients rather than heavy nitrogen feeding."
      },
      {
        "title": "Support pollination",
        "body": "Most squash varieties need pollen transfer between male and female flowers. Preserve pollinator access and avoid insecticide exposure during flowering. Female flowers have a small fruit-like swelling at their base. If using hand pollination, transfer pollen from a newly opened male flower to the female flower in the morning."
      },
      {
        "title": "Protect fruit",
        "body": "Check for mildew, insect damage and rot. Rest fruit on clean, dry material where ground contact causes spoilage. Avoid moving large fruit by the stem and maintain drainage. Discard intensely bitter or unidentified gourds; cooking does not reliably remove cucurbitacin toxins."
      },
      {
        "title": "Harvest and storage",
        "body": "For mature storage squash, wait for variety-specific mature color and a firm rind. Cut with a short stem attached, avoid bruising and keep sound fruits in a dry ventilated place protected from rain and rodents. Check regularly for soft spots. Storage duration depends on variety and conditions."
      }
    ],
    "checklist": [
      "Suitable Cucurbita planting material and locally adapted variety selected",
      "Site prepared; drainage and water access checked",
      "Crop inspected regularly and growing conditions recorded",
      "Harvest maturity confirmed and clean containers ready"
    ],
    "source": "DA-ATI — High Value Crops techno-guides; University of Minnesota Extension — Flower and fruit set in cucurbits"
  },
  {
    "id": "sweet-potato",
    "category": "Crop cultivation",
    "title": "Growing sweet potato (kamote)",
    "description": "Multiply vines and produce storage roots in a drained tropical bed.",
    "scientific": "Ipomoea batatas",
    "sections": [
      {
        "title": "Select clean planting vines",
        "body": "Obtain healthy vines from a reliable source. Choose a variety suited to local conditions and intended use. Avoid vines with severe mottling, distortion or pest damage, since vegetative propagation can carry disease into the next crop."
      },
      {
        "title": "Prepare ridges",
        "body": "Choose loose, well-drained soil and build ridges or mounds where rain is heavy. Break compacted layers and remove stones or hard clods. Avoid excessive nitrogen, which may favor vines over storage roots."
      },
      {
        "title": "Plant cuttings",
        "body": "Use healthy stem cuttings with several nodes. Bury several nodes in moist soil while leaving growing tips above the surface. Firm soil around the cuttings and water if rain is insufficient. Allow room for vines to spread and for harvest access."
      },
      {
        "title": "Maintain the stand",
        "body": "Replace failed cuttings early. Control weeds until vines cover the soil and monitor soil moisture during establishment and root development. Do not repeatedly harvest large amounts of leaves from plants intended primarily for root production."
      },
      {
        "title": "Monitor weevil damage",
        "body": "Check exposed roots and cracked soil; keep roots covered and avoid leaving old infested roots or vines in the field. Use clean planting material and rotation. Harvest promptly at maturity where weevil damage is common."
      },
      {
        "title": "Harvest carefully",
        "body": "Many tropical varieties can be ready around 90–100 days, but some need considerably longer. Test-dig one plant before harvesting the entire plot. Loosen soil with a fork at a distance from the crown and lift gently; avoid puncturing or breaking roots."
      },
      {
        "title": "Store and replant",
        "body": "Separate injured and diseased roots. Store sound roots in a protected, ventilated place; specialized curing may improve storage but requires controlled conditions. Avoid long storage in ordinary cold refrigerators. Retain healthy vines in a separate nursery for the next planting."
      }
    ],
    "checklist": [
      "Suitable Ipomoea planting material and locally adapted variety selected",
      "Site prepared; drainage and water access checked",
      "Crop inspected regularly and growing conditions recorded",
      "Harvest maturity confirmed and clean containers ready"
    ],
    "source": "International Potato Center — How Sweetpotato Grows; Weathering the storm: root and tuber crops boost climate resilience"
  },
  {
    "id": "rice",
    "category": "Crop cultivation",
    "title": "Growing lowland rice (palay)",
    "description": "Plan establishment, irrigation and harvest for a small irrigated rice field.",
    "scientific": "Oryza sativa",
    "sections": [
      {
        "title": "Decide if rice suits the site",
        "body": "Use land suitable for the intended lowland rice system, with reliable water control and drainage. Upland rainfed systems need different practices. Consult local agricultural technicians for planting windows, adapted certified seed and coordinated community planting."
      },
      {
        "title": "Prepare and level the field",
        "body": "Repair bunds and water outlets, control established weeds, and level the field to reduce deep pools and dry patches. Plan safe access and avoid sending contaminated water into neighboring land or waterways."
      },
      {
        "title": "Establish seedlings",
        "body": "Use certified or reliably sourced healthy seed. Prepare a clean nursery for transplanting. Plant vigorous seedlings at the age, density and spacing recommended for the specific variety and establishment method. Direct seeding has different weed, water and seed-rate requirements."
      },
      {
        "title": "Manage water and nutrients",
        "body": "Follow locally appropriate PalayCheck guidance for crop stage. Irrigated transplanted systems generally use shallow water rather than continuous deep flooding; flowering is sensitive to water shortage. Alternate wetting and drying requires appropriate field conditions and monitoring. Base fertilizer on local recommendations and soil or crop assessment."
      },
      {
        "title": "Monitor weeds and pests",
        "body": "Inspect the crop regularly for weeds, snails, insects, disease and rodent damage. Diagnose before using chemical controls. Coordinate pest management with neighboring farmers and protect beneficial organisms. Avoid unsafe electrical or improvised rodent traps."
      },
      {
        "title": "Harvest and thresh",
        "body": "Assess panicle maturity and grain moisture; harvest when the recommended proportion of grains has matured. Arrange threshing and drying ahead of time, particularly in rainy weather. Minimize delays and avoid leaving wet harvested grain in large heaps."
      },
      {
        "title": "Dry and store",
        "body": "Measure moisture using a suitable meter. PhilRice advises drying grain promptly and uniformly to about 12–14% moisture depending on intended storage and use. Use clean drying surfaces or dryers, protect against rain, and store in dry pest-protected facilities. Keep seed lots separate and labeled."
      }
    ],
    "checklist": [
      "Suitable Oryza planting material and locally adapted variety selected",
      "Site prepared; drainage and water access checked",
      "Crop inspected regularly and growing conditions recorded",
      "Harvest maturity confirmed and clean containers ready"
    ],
    "source": "PhilRice — PalayCheck: Variety and Seed Selection; Sufficient Number of Healthy Seedlings; Water Management; Harvest Management; Postharvest Management"
  },
  {
    "id": "chili",
    "category": "Crop cultivation",
    "title": "Growing chili peppers (sili)",
    "description": "Raise small-fruited peppers adapted to local heat and rainfall.",
    "scientific": "Capsicum spp.",
    "sections": [
      {
        "title": "Choose the crop",
        "body": "Select a variety with the desired pungency and known disease resistance. Use a sunny site with drainage and good air movement. Rotate with crops outside the tomato and eggplant family."
      },
      {
        "title": "Raise seedlings",
        "body": "Sow seeds in clean moist medium and provide strong light after emergence. Keep trays warm and protected from heavy rain. Gradually harden robust seedlings before transplanting."
      },
      {
        "title": "Transplant",
        "body": "Start with approximately 40–50 cm between small garden plants, allowing more room for spreading types. Plant at the original root-ball depth and water in. Install stakes where wind or heavy fruit loads may break branches."
      },
      {
        "title": "Maintain",
        "body": "Water based on soil moisture and keep it reasonably consistent during flowering and fruit formation. Apply nutrients according to the soil and variety; excessive nitrogen may delay fruiting. Protect roots from waterlogging."
      },
      {
        "title": "Inspect",
        "body": "Check for aphids, mites, distorted leaves, wilting and fruit rot. Separate suspect virus-infected plants and seek diagnosis. Avoid touching eyes or skin after handling hot peppers; use gloves and wash tools."
      },
      {
        "title": "Harvest",
        "body": "Cut fruit when it reaches the intended green or ripe color stage. Handle hot varieties with care. Keep produce shaded and remove damaged pods. For seed, select healthy mature fruit from an appropriate open-pollinated variety and prevent accidental cross-pollination if varietal purity matters."
      }
    ],
    "checklist": [
      "Suitable Capsicum planting material and locally adapted variety selected",
      "Site prepared; drainage and water access checked",
      "Crop inspected regularly and growing conditions recorded",
      "Harvest maturity confirmed and clean containers ready"
    ],
    "source": "University of Minnesota Extension — Growing peppers in home gardens; DA-ATI — High Value Crops techno-guides"
  },
  {
    "id": "sweet-corn",
    "category": "Crop cultivation",
    "title": "Growing sweet corn (mais)",
    "description": "Plan a small block planting for wind pollination and tender ears.",
    "scientific": "Zea mays",
    "sections": [
      {
        "title": "Choose seed and location",
        "body": "Select sweet corn rather than field or feed corn for fresh tender ears. Provide full sun, good drainage and enough space for a block of plants. Check whether the variety needs isolation from other corn types to maintain eating quality."
      },
      {
        "title": "Plant a block",
        "body": "Direct sow when soil is warm and workable. Follow the seed packet depth, usually a few centimeters. Instead of one long row, use several short adjacent rows so wind can carry pollen among plants. A starting home-garden spacing is roughly 20–30 cm within rows and 60–90 cm between rows; adjust for the cultivar."
      },
      {
        "title": "Establish and feed",
        "body": "Keep seedlings moist and control weeds early. Thin to the recommended stand without damaging retained plants. Corn requires adequate nutrients, especially nitrogen, but use a locally appropriate plan rather than a fixed universal fertilizer dose."
      },
      {
        "title": "Water through flowering",
        "body": "Check moisture closely as tassels and silks emerge and ears fill. Drought can impair pollination and kernel development. Water at the root zone; avoid allowing water to stand around plants."
      },
      {
        "title": "Monitor field problems",
        "body": "Inspect whorls and ears for caterpillars and damage; identify the pest before choosing a control. Check for lodging after rain and wind, and maintain drainage. Avoid spraying flowering crops without observing label and pollinator restrictions."
      },
      {
        "title": "Harvest fresh ears",
        "body": "For sweet corn, look for developed ears, browning silks and kernels that release a milky liquid when pressed at the appropriate stage. Harvest promptly and cool or cook soon after picking. Grain corn for dry storage follows different harvest and drying practices."
      }
    ],
    "checklist": [
      "Suitable Zea planting material and locally adapted variety selected",
      "Site prepared; drainage and water access checked",
      "Crop inspected regularly and growing conditions recorded",
      "Harvest maturity confirmed and clean containers ready"
    ],
    "source": "University of Minnesota Extension — Crop and field planning tools for vegetable farmers; Planting the vegetable garden"
  }
];
