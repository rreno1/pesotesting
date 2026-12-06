export type AgricultureArticle={id:string;category:string;title:string;description:string;sections:{title:string;body:string}[];checklist:string[];source:string};
export const agricultureArticles: AgricultureArticle[] = [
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
        "title": "Plant",
        "body": "Sow shallowly following the seed packet. Water with a gentle spray. Thin seedlings to the spacing recommended for the variety and intended harvest size, or transplant sturdy seedlings after acclimatization."
      },
      {
        "title": "Care",
        "body": "Keep soil evenly moist without flooding. Add mature compost before planting and avoid excessive nitrogen. Inspect leaf undersides for caterpillars and other pests. Use physical exclusion or hand removal where appropriate; avoid unapproved pesticide mixtures."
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
    "source": "FAO — Improving nutrition through home gardening; University of Minnesota Extension — Planting the vegetable garden and Managing plant diseases in the home garden"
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
        "title": "Maintain",
        "body": "Water at soil level during dry periods, especially while flowering and forming pods. Mulch and remove competing weeds. Inspect for aphids, leaf damage and disease; avoid working among wet plants if disease is present."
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
    "source": "FAO — Improving nutrition through home gardening; Setting up and running a school garden"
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
  }
];
