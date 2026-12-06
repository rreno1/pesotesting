export type Guide={id:string;title:string;category:string;description:string;art:string;sources:{label:string;url:string}[];sections:{title:string;body:string}[];checklist:string[]};
export const guides:Guide[]=[
  {
    "id": "water",
    "title": "Finding and purifying drinking water",
    "category": "Water & hygiene",
    "description": "Choose a safe supply, treat microbial contamination and store drinking water without recontaminating it.",
    "art": "water",
    "sources": [
      {
        "label": "CDC · Making water safe",
        "url": "https://www.cdc.gov/water-emergency/about/"
      },
      {
        "label": "CDC · Emergency water reserve",
        "url": "https://www.cdc.gov/water-emergency/about/how-to-create-and-store-an-emergency-water-supply.html"
      },
      {
        "label": "CDC · Finding emergency water",
        "url": "https://www.cdc.gov/water-emergency/about/how-to-find-clean-water-in-an-emergency.html"
      }
    ],
    "sections": [
      {
        "title": "Immediate priorities",
        "body": "Use sealed drinking water or a supply specifically declared safe by authorities. After a flood, assume a submerged well or compromised distribution line is unsafe until assessed. Reserve safe water for drinking, preparing food, brushing teeth, making ice and mixing infant formula. People with prescribed fluid restrictions should follow their clinician’s emergency plan rather than a generic consumption target."
      },
      {
        "title": "Selecting a source",
        "body": "A protected supply is preferable to a stream, pond or runoff. Avoid seawater, floodwater, sources downstream of industry or sewage, and water with suspected fuel, pesticides or other chemicals. Clear appearance and a pleasant smell do not establish safety. Use another supply when chemical or radioactive contamination is plausible; ordinary boiling, tablets and backpacking filters cannot solve that problem."
      },
      {
        "title": "Collecting and settling",
        "body": "Keep a separate container for untreated water. If water is muddy, allow suspended solids to settle and pour the clearer portion through a clean cloth or coffee filter. This is a pretreatment, not disinfection. Avoid dipping hands or dirty utensils into a treated-water container. Collect from a safe bank without entering moving water."
      },
      {
        "title": "Boiling",
        "body": "Bring clarified water to a vigorous rolling boil for one minute; above approximately 1,980 metres (6,500 feet), boil for three minutes. Let it cool naturally in a clean covered container. Use a stable stove or other safe heat source outdoors where required. Prevent scalds, especially in crowded evacuation centres."
      },
      {
        "title": "Filters and disinfectants",
        "body": "Check the specific product’s organism-removal rating and operating instructions. Many portable filters do not reliably remove viruses; combine filtration with a validated disinfection method when required. Follow drinking-water tablet instructions exactly, including water volume, temperature and contact time. Do not improvise doses with unknown bleach concentrations or scented cleaners."
      },
      {
        "title": "Storage and distribution",
        "body": "Use clean, food-grade containers with tight lids. Clearly label raw and treated supplies and use separate funnels. Pour rather than scoop. Store away from sunlight, fuels and pesticides. Do not reuse containers that held chemicals. Keep a reserve appropriate for your household and follow local water advisories before resuming normal supply."
      },
      {
        "title": "When to get help",
        "body": "Persistent vomiting, bloody diarrhoea, confusion, inability to drink or markedly reduced urination warrant urgent medical assessment. Young children, older people and those with chronic illness may deteriorate quickly. Use oral rehydration solution according to its directions and only with safe water; seek clinical advice for people with fluid or electrolyte restrictions."
      }
    ],
    "checklist": [
      "Use an approved supply first.",
      "Separate untreated and treated containers.",
      "Clarify cloudy water before microbial treatment.",
      "Use an alternate supply if chemicals are suspected.",
      "Protect treated water from recontamination."
    ]
  },
  {
    "id": "preparedness",
    "title": "Household emergency preparedness",
    "category": "Preparedness",
    "description": "Build a practical household plan, evacuation bag, communication system and reserve supplies.",
    "art": "kit",
    "sources": [
      {
        "label": "Ready.gov · Emergency supplies",
        "url": "https://www.ready.gov/kit"
      }
    ],
    "sections": [
      {
        "title": "Plan for realistic hazards",
        "body": "Identify flood, coastal inundation, landslide, earthquake, fire and prolonged utility outage risks at home, school and work. Ask the barangay or local disaster office about evacuation centres and routes. A route that is safe for one hazard may be unsafe for another. Write a primary and alternate plan rather than relying on a single road or relative."
      },
      {
        "title": "People and responsibilities",
        "body": "Agree on meeting points, an out-of-area contact and who assists children, older adults, disabled relatives and pets. Include transport and accessibility needs. Give each household member a paper copy of essential numbers and addresses. Practise how to communicate if phones are unavailable; no one should return to an unsafe building to retrieve supplies."
      },
      {
        "title": "Go-bag and home reserve",
        "body": "Keep a portable bag with drinking water, ready-to-eat food, a headlamp, spare batteries, radio, power bank, hygiene items, basic first aid, personal medicines, copies of identification, cash and suitable clothing. Prepare a larger home reserve separately. Consider infant feeding supplies, eyeglasses, menstrual products, pet needs and assistive-device power."
      },
      {
        "title": "Medication and documents",
        "body": "Maintain a written list of medicines, doses, allergies and emergency contacts. Ask the treating clinician or pharmacist how to preserve temperature-sensitive medicine and arrange refills during disruptions. Seal essential documents in water-resistant storage, keep copies elsewhere, and do not share sensitive identification unnecessarily."
      },
      {
        "title": "Evacuation decisions",
        "body": "Leave early when instructed. Establish a threshold for leaving before roads flood or winds become dangerous. Bring the portable kit only if it is immediately accessible; saving lives takes priority over belongings. Never use floodwater as a shortcut. Notify the household contact of your destination when safe."
      },
      {
        "title": "Maintenance and drills",
        "body": "Check dates, battery charge, leaks and changing household needs on a regular schedule. Rehearse a night-time exit, family contact procedure and transport to a designated safe location. After each drill, record what failed and replace items that were too heavy or hard to find. Keep the written plan available offline."
      }
    ],
    "checklist": [
      "Confirm safe evacuation destinations.",
      "Assign household responsibilities.",
      "Keep a ready-to-carry bag.",
      "Maintain a medicine and contact list.",
      "Rehearse and refresh supplies."
    ]
  },
  {
    "id": "typhoon",
    "title": "Typhoons and storm surge",
    "category": "Natural disasters",
    "description": "Prepare before landfall, evacuate coastal hazards early and recover without entering unsafe areas.",
    "art": "storm",
    "sources": [
      {
        "label": "PAGASA · Storm surge",
        "url": "https://bagong.pagasa.dost.gov.ph/information/storm-surge"
      },
      {
        "label": "PAGASA · Tropical cyclones",
        "url": "https://www.pagasa.dost.gov.ph/information/about-tropical-cyclone"
      }
    ],
    "sections": [
      {
        "title": "Understand the hazard",
        "body": "A tropical cyclone can bring destructive winds, prolonged rain, flooding, landslides and coastal inundation. Storm surge is seawater driven inland by the storm; a home may be exposed even when it is not raining heavily. Local topography, tide and storm characteristics matter. Do not interpret a wind signal as a complete description of flood or surge risk."
      },
      {
        "title": "Before the storm",
        "body": "Monitor PAGASA bulletins and instructions from local officials. Charge lights and phones, replenish safe water and secure loose items while it is still safe to work outside. Put documents and essential medicines in protected bags. Move vehicles and animals early if authorities advise it. Do not climb roofs or trees as winds increase."
      },
      {
        "title": "Evacuation",
        "body": "Know your barangay’s designated evacuation centre and alternate route. Leave low-lying coastal areas or unstable slopes when directed, well before travel becomes dangerous. Bring identification, supplies and assistive equipment if readily available. Tell your contact where you are going and never wait for visible surge as a signal to leave."
      },
      {
        "title": "Sheltering during the cyclone",
        "body": "Use a sound structure away from known inundation and landslide areas. Stay away from windows and glass; choose an interior area where practical. A brief lull may be the eye of the storm, not the end. Continue monitoring official messages. If floodwater rises, move to a higher safe level or evacuate by a safe route as directed."
      },
      {
        "title": "Floodwater and electricity",
        "body": "Do not walk or drive through moving or uncertain-depth floodwater. Hidden holes, debris, currents and energized lines can be fatal. Stay away from fallen cables and damaged equipment. Do not touch wet electrical panels. If a structure is unsafe or has exposed utilities, wait for qualified assessment."
      },
      {
        "title": "After passage",
        "body": "Wait for official clearance before returning to evacuated zones. Inspect from a safe distance for unstable walls, leaning trees, damaged roofs and debris. Discard contaminated food and use a confirmed safe water supply. Photograph losses only when safe; seek assistance for wounds, fever or illness following floodwater exposure."
      }
    ],
    "checklist": [
      "Monitor local warnings before travel.",
      "Evacuate surge zones early.",
      "Stay away from windows and floodwater.",
      "Treat downed cables as energized.",
      "Wait for official clearance."
    ]
  },
  {
    "id": "earthquake",
    "title": "Earthquakes and tsunami evacuation",
    "category": "Natural disasters",
    "description": "Protect yourself during shaking and recognise when coastal evacuation cannot wait.",
    "art": "quake",
    "sources": [
      {
        "label": "PHIVOLCS · Earthquake preparedness",
        "url": "https://www.phivolcs.dost.gov.ph/primer-on-the-23-january-2025-magnitude-mw-5-8-southern-leyte-earthquake/"
      },
      {
        "label": "PHIVOLCS · Coastal evacuation advice",
        "url": "https://www.phivolcs.dost.gov.ph/primer-on-the-23-april-2019-magnitude-6-5-eastern-samar-earthquake/"
      }
    ],
    "sections": [
      {
        "title": "Prepare your space",
        "body": "Anchor tall furniture and secure heavy items before an earthquake. Keep exits clear, place shoes and a flashlight where they can be reached in the dark and identify sturdy cover. Learn the local tsunami evacuation zone and practise walking to designated high ground or inland areas."
      },
      {
        "title": "During shaking indoors",
        "body": "Lower yourself to the floor, shelter your head and neck beneath sturdy furniture if available, and hold on until shaking stops. If no cover is available, protect your head and neck away from glass and falling objects. Do not run down stairs or toward the exit while objects are falling. Do not use elevators."
      },
      {
        "title": "Outdoors and in vehicles",
        "body": "If outside, move away from buildings, walls, trees and power lines if it is safe to do so. If driving, pull over safely away from overpasses, bridges and cables, remain in the vehicle until shaking subsides, and assess the road before continuing. Do not stop in a place where collapse or traffic presents a greater risk."
      },
      {
        "title": "Tsunami natural warnings",
        "body": "In a coastal area, strong or prolonged shaking, sudden unusual sea-level change or a loud ocean roar may indicate a tsunami. Once shaking allows safe movement, leave the coast immediately for high ground or farther inland along local evacuation routes. Do not wait for a message, go to the beach to investigate or return after a single wave."
      },
      {
        "title": "After the earthquake",
        "body": "Expect further shaking. Avoid damaged structures, broken glass and utility leaks. If trapped, conserve energy, cover your mouth against dust and signal rescuers rather than shouting continuously. Use text messages when networks are congested. Follow instructions from emergency officials and building safety personnel."
      },
      {
        "title": "Returning and recovery",
        "body": "A building that looks intact may have hidden structural damage. Do not re-enter a damaged building without clearance. Maintain supplies for aftershocks and interruptions. Remain outside tsunami danger zones until the competent authorities issue an all-clear; later waves can be dangerous."
      }
    ],
    "checklist": [
      "Duck or drop, cover and hold.",
      "Stay clear of falling objects.",
      "Know a coastal evacuation route.",
      "Evacuate on natural tsunami warning signs.",
      "Wait for official clearance to return."
    ]
  },
  {
    "id": "wilderness",
    "title": "Wilderness survival and rescue",
    "category": "Wilderness",
    "description": "Plan a trip, respond to becoming lost and make survival decisions without making rescue harder.",
    "art": "forest",
    "sources": [
      {
        "label": "National Park Service · Outdoor emergency plan",
        "url": "https://www.nps.gov/articles/gtgemergencyplan.htm"
      },
      {
        "label": "NPS · Ten essentials",
        "url": "https://www.nps.gov/articles/10essentials.htm"
      }
    ],
    "sections": [
      {
        "title": "Prevent an emergency",
        "body": "Choose a route within the ability of the least experienced person. Check access, weather, daylight and local restrictions. Share the route, companions, expected return and escalation time with a trusted person. Carry navigation tools, lighting, water, food, protection from rain, first aid and a signalling device even on short trips."
      },
      {
        "title": "When you realise you are lost",
        "body": "Stop unnecessary travel, check for immediate hazards, and take a moment to organise what you know. Determine last confirmed location, time, direction of travel and available resources. Contact rescuers if possible. A safe stationary location is usually easier to find than someone who keeps moving without a reliable plan."
      },
      {
        "title": "Assess immediate danger",
        "body": "Move only as necessary to avoid an imminent hazard such as a rising stream, falling rocks or an unsafe tree. Select a visible location with shelter and avoid unnecessary climbing, crossings or shortcuts. In tropical weather, seek shade and protect yourself from rain while reducing effort during the hottest part of the day."
      },
      {
        "title": "Communicating your location",
        "body": "Send coordinates, last known landmark, number of people, injuries, clothing colours, remaining supplies and your intention to stay or move. Record the time and preserve battery. Use a whistle, visible fabric or light to signal when appropriate. Keep your location predictable and inform rescuers if you must move."
      },
      {
        "title": "Managing supplies and group safety",
        "body": "Inventory potable water, food, shelter and first aid. Protect the group from exposure, ration effort rather than withholding necessary drinking water, and avoid experimenting with unfamiliar plants or fungi. Assign one person to monitor weather and another to check group members. Stay together unless a safe, coordinated rescue plan requires otherwise."
      },
      {
        "title": "Rescue and decisions",
        "body": "If rescue is expected and your location is safe, make it easier to locate you rather than attempting a risky route. If staying is unsafe and no contact is possible, move only by a defensible plan using known landmarks and leave information about direction and time when practical. Never follow a river blindly; it may lead to waterfalls, gorges or unsafe crossings."
      }
    ],
    "checklist": [
      "Share a trip plan.",
      "Stop when uncertain of your route.",
      "Move away from immediate danger only.",
      "Report location and injuries.",
      "Conserve battery and stay visible."
    ]
  },
  {
    "id": "shelter",
    "title": "Emergency shelter and exposure",
    "category": "Wilderness",
    "description": "Choose a safe site, use a tarp or tent effectively and manage heat, rain and cold.",
    "art": "shelter",
    "sources": [
      {
        "label": "National Park Service · Ten essentials",
        "url": "https://www.nps.gov/articles/10essentials.htm"
      }
    ],
    "sections": [
      {
        "title": "Choose the site before the shelter",
        "body": "Avoid stream channels, dry gullies, unstable slopes, exposed ridges and damaged trees. Check above for dead branches and below for drainage. A comfortable-looking flat spot may be a flood path. Prefer an established legal site, sound ground and a location where rescuers could find you."
      },
      {
        "title": "Select shelter equipment",
        "body": "A suitable tent, tarp or emergency bivy provides a more reliable starting point than an unfamiliar improvised structure. A groundsheet or insulating pad reduces heat loss to the ground. Use rain protection and ventilation appropriate to conditions. Emergency blankets are temporary protection, not a substitute for a stable shelter."
      },
      {
        "title": "Pitching in ordinary conditions",
        "body": "Lay out the shelter clear of sharp objects. Attach manufacturer-supplied supports and guy lines to stable anchors, tension evenly and keep fabric clear of sleeping areas where possible. Arrange the entrance away from prevailing wind while preserving ventilation and a safe exit. Recheck anchors as the weather changes."
      },
      {
        "title": "Rain and ground protection",
        "body": "Keep a groundsheet within the footprint so it does not collect runoff beneath the shelter. Store dry clothing and bedding in protected bags. Avoid digging trenches that damage the area or divert water onto others. Move if water begins accumulating or the site becomes unsafe."
      },
      {
        "title": "Temperature and ventilation",
        "body": "In heat, use shade and airflow rather than sealing yourself inside a hot shelter. In cold or persistent rain, replace wet clothing with dry layers when possible, insulate from the ground and protect from wind. Confusion or worsening coordination after exposure requires urgent assessment. Never use charcoal, a stove or a fuel-burning heater inside a tent."
      },
      {
        "title": "When shelter is not enough",
        "body": "A tarp or ordinary tent is not appropriate protection from severe cyclone winds, storm surge, landslides or lightning on an exposed site. Relocate early to a designated safe shelter when severe weather is forecast. Do not attempt repairs in dangerous wind or under unstable trees."
      }
    ],
    "checklist": [
      "Inspect ground, drainage and overhead hazards.",
      "Keep a dry sleeping layer.",
      "Anchor and ventilate the shelter.",
      "Never burn fuel inside.",
      "Relocate before extreme conditions."
    ]
  },
  {
    "id": "power",
    "title": "Blackouts and household power safety",
    "category": "Infrastructure",
    "description": "Plan lighting, medical power, food storage and safe generator use during outages.",
    "art": "power",
    "sources": [
      {
        "label": "Ready.gov · Power outages",
        "url": "https://www.ready.gov/power-outages"
      },
      {
        "label": "FoodSafety.gov · Cold storage",
        "url": "https://www.foodsafety.gov/food-safety-charts/food-safety-during-power-outage"
      }
    ],
    "sections": [
      {
        "title": "Prepare for interruptions",
        "body": "Keep flashlights, headlamps and spare batteries in known places. Charge power banks and identify which essential equipment needs electricity. Have a non-electric way to receive local announcements. Arrange a backup plan for medical devices, refrigeration-dependent medicine and household members who need powered assistive equipment."
      },
      {
        "title": "First actions",
        "body": "Confirm whether the outage is local without approaching damaged equipment. Unplug sensitive nonessential appliances where safe. Keep refrigerator and freezer doors closed. Use battery lights rather than open flames. Monitor official restoration information and avoid assuming a fallen wire is de-energized."
      },
      {
        "title": "Generator and carbon monoxide safety",
        "body": "Operate a fuel-burning generator outdoors, at least about six metres (20 feet) from doors, windows and vents, with exhaust directed away from occupied buildings. Never run it inside a garage, even with its door open. Use working carbon monoxide alarms and manufacturer-approved connections. Do not connect a generator directly to household wiring without a professionally installed transfer system."
      },
      {
        "title": "Food and water",
        "body": "An unopened refrigerator generally preserves safe temperatures for about four hours; a full freezer about 48 hours and a half-full freezer about 24 hours. These are estimates, not guarantees. A thermometer is preferable. Discard perishable food if safe storage cannot be established. Water pumps and treatment systems may fail; follow official water advisories."
      },
      {
        "title": "Medical and heat planning",
        "body": "If a device battery or essential medication supply may run out, contact the provider or emergency services before the situation becomes critical. Ask a pharmacist how to handle medicine stored outside its required temperature range. During dangerous heat, relocate to a cooler safe location if possible. Never leave a person in a parked vehicle to charge a device."
      },
      {
        "title": "Restoration",
        "body": "When power returns, reconnect equipment gradually if local advice permits. Do not energize equipment that has been flooded or damaged; arrange professional inspection. Recharge batteries and replace spoiled food, water and used supplies. Review what was missing and update your plan."
      }
    ],
    "checklist": [
      "Locate battery lights.",
      "Keep cold-storage doors closed.",
      "Run generators safely outdoors.",
      "Protect essential medical equipment.",
      "Do not touch damaged wiring."
    ]
  },
  {
    "id": "food",
    "title": "Emergency food and safe storage",
    "category": "Food & water",
    "description": "Plan shelf-stable meals, prevent foodborne illness and manage supplies after flooding or power loss.",
    "art": "food",
    "sources": [
      {
        "label": "FoodSafety.gov · Food safety during outages",
        "url": "https://www.foodsafety.gov/food-safety-charts/food-safety-during-power-outage"
      }
    ],
    "sections": [
      {
        "title": "Plan a usable reserve",
        "body": "Choose familiar shelf-stable food that can be eaten with minimal water, fuel and preparation. Include dietary requirements, allergies, infant feeding needs and a manual can opener. Rotate supplies using the earliest-expiring items first, and keep food dry, protected from pests and separate from cleaning chemicals."
      },
      {
        "title": "Cooking and hygiene",
        "body": "Wash hands with safe water and soap before preparing food and after using the toilet. Separate raw foods from ready-to-eat items and clean utensils with safe water. Use a food thermometer where possible. Do not cook with a fuel-burning appliance in an enclosed living or sleeping area."
      },
      {
        "title": "Power outage thresholds",
        "body": "Keep cold-storage doors closed and track the outage duration. Refrigerated perishables generally require disposal after four hours without cooling unless safe temperatures can be confirmed. A full unopened freezer may stay cold for about 48 hours, half-full about 24. Frozen food that still has ice crystals or is at refrigerator temperature may be safe to refreeze; check official food-specific guidance."
      },
      {
        "title": "After flooding",
        "body": "Discard foods touched by floodwater unless authorities explicitly describe a safe recovery procedure for the particular intact commercial container. Do not rely on smell, taste or reheating to establish safety. Discard swollen, leaking or badly damaged cans. Protect clean containers from contaminated hands and surfaces."
      },
      {
        "title": "Wild food is not a fallback plan",
        "body": "Do not eat unknown plants, mushrooms or marine organisms based on an app, a single photograph or a supposed universal edibility test. Cooking does not reliably destroy every natural toxin. Prioritize known safe supplies and relief distribution. Learn identification with qualified local experts before relying on foraged foods."
      },
      {
        "title": "Distribution and illness",
        "body": "Keep a written count of meals and drinking water and plan resupply before reserves run out. Protect vulnerable people and avoid sharing utensils during gastrointestinal illness. Seek medical help for severe dehydration, bloody diarrhoea, persistent vomiting or neurological symptoms after eating."
      }
    ],
    "checklist": [
      "Rotate known safe shelf-stable foods.",
      "Use safe water and clean utensils.",
      "Track cold-storage temperatures.",
      "Discard flood-contaminated food.",
      "Avoid unverified wild foods."
    ]
  },
  {
    "id": "first-aid",
    "title": "First response and severe bleeding",
    "category": "First aid",
    "description": "Recognise a life-threatening emergency, summon help and provide immediate basic care.",
    "art": "aid",
    "sources": [
      {
        "label": "American Red Cross · Severe bleeding",
        "url": "https://www.redcross.org/take-a-class/resources/learn-first-aid/bleeding-life-threatening-external"
      },
      {
        "label": "Red Cross · Initial first aid steps",
        "url": "https://www.redcross.org/take-a-class/first-aid/performing-first-aid/first-aid-steps"
      }
    ],
    "sections": [
      {
        "title": "Scene safety",
        "body": "Before approaching, assess traffic, electrical hazards, fire, unstable structures, violence, floodwater and other dangers. Do not become another casualty. Use gloves or an appropriate barrier if available. Obtain consent from a responsive person when possible and explain what you are doing."
      },
      {
        "title": "Initial assessment and help",
        "body": "Check responsiveness, normal breathing and obvious life-threatening bleeding. Ask someone to contact local emergency services and retrieve an AED or first-aid kit. Give a precise location, access instructions, number of casualties and immediate hazards. If the person is unresponsive and not breathing normally, follow dispatcher CPR/AED instructions without delay."
      },
      {
        "title": "Severe external bleeding",
        "body": "Apply firm continuous direct pressure with a suitable dressing. If trained and equipped, use a commercial tourniquet for life-threatening limb bleeding as indicated by training. Do not remove deeply embedded objects; apply pressure around them and seek urgent care. Avoid repeatedly lifting a dressing to inspect the injury while trying to stop bleeding."
      },
      {
        "title": "Recognise deterioration",
        "body": "Pale or clammy skin, increasing weakness, confusion, rapid breathing or reduced responsiveness after injury may indicate serious blood loss or shock. Call for urgent care, protect the person from temperature extremes and monitor breathing and responsiveness. Do not give food or drink to a person with impaired consciousness."
      },
      {
        "title": "Suspected fractures and head injury",
        "body": "Avoid unnecessary movement of a person with possible neck, spine or major limb injury unless immediate danger or lifesaving care requires it. Support an injured limb in the position found if safe. Do not attempt to straighten a deformity. Worsening headache, repeated vomiting, confusion or loss of consciousness after a head injury requires urgent evaluation."
      },
      {
        "title": "Handover and preparation",
        "body": "Tell responders what happened, when symptoms began, what care was given and known allergies or medicines if available. Record any tourniquet application time. Restock used items and obtain formal hands-on first aid, CPR and AED training. This article does not replace training or cover all procedures, age groups or medical emergencies."
      }
    ],
    "checklist": [
      "Check scene safety.",
      "Contact emergency help.",
      "Check breathing and severe bleeding.",
      "Provide trained care and monitor.",
      "Give clear handover information."
    ]
  },
  {
    "id": "heat",
    "title": "Heat illness and dehydration",
    "category": "Weather & environment",
    "description": "Recognise heat exhaustion and heat stroke and reduce heat exposure in tropical climates.",
    "art": "heat",
    "sources": [
      {
        "label": "CDC · Heat-related illnesses",
        "url": "https://www.cdc.gov/niosh/heat-stress/about/illnesses.html"
      }
    ],
    "sections": [
      {
        "title": "Understand heat risk",
        "body": "High humidity reduces the effectiveness of sweat evaporation. Hard work, direct sun, poor airflow, certain medicines and some chronic conditions increase risk. Plan demanding travel or work for cooler hours and allow time for acclimatization. Take rest breaks in shade or a cooled area."
      },
      {
        "title": "Prevent heat illness",
        "body": "Wear suitable light clothing and sun protection. Have a reliable drinking water supply and drink regularly according to activity and individual medical needs. Do not force large volumes of water or use salt tablets indiscriminately. People with kidney, heart or other conditions affecting fluid balance should follow their medical plan."
      },
      {
        "title": "Recognise heat exhaustion",
        "body": "Symptoms can include headache, dizziness, nausea, heavy sweating, weakness and thirst. Stop activity, move the person to a cool area, loosen excess clothing and use cooling measures. Give small amounts of safe fluid only if the person is fully alert and able to swallow. Seek medical care if symptoms worsen or do not improve promptly."
      },
      {
        "title": "Recognise heat stroke",
        "body": "Altered mental status, collapse, seizures or severe overheating can indicate heat stroke, even if the person is sweating. Contact emergency medical services immediately. Begin active cooling at once while arranging transport: move to shade, remove excess clothing and cool with available water and airflow. Follow dispatcher advice."
      },
      {
        "title": "Avoid dangerous mistakes",
        "body": "Do not give oral fluid to a confused or unconscious person. Do not delay cooling while waiting for transport. Do not rely on a fan alone when environmental heat is extreme, or assume the absence of a measured fever rules out heat stroke. Keep children and dependent people out of parked vehicles."
      },
      {
        "title": "Recovery and resumption",
        "body": "Do not return immediately to strenuous work after a heat illness. Seek medical evaluation for severe symptoms, repeated episodes or persistent vomiting. Review work-rest arrangements, access to water, buddy checks and transport plans. Adjust the next outing to actual environmental conditions."
      }
    ],
    "checklist": [
      "Plan shade, rest and safe water.",
      "Watch group members for confusion.",
      "Stop activity when symptoms appear.",
      "Call for help and cool suspected heat stroke.",
      "Avoid fluids by mouth if consciousness is impaired."
    ]
  },
  {
    "id": "flood",
    "title": "Floods and safe evacuation",
    "category": "Natural disasters",
    "description": "Recognise rising-water hazards, leave early and protect yourself during recovery.",
    "art": "flood",
    "sources": [
      {
        "label": "Ready.gov · Floods",
        "url": "https://www.ready.gov/floods"
      }
    ],
    "sections": [
      {
        "title": "Plan before rainfall",
        "body": "Know whether the home or access roads are in a low-lying area, beside a river, below a dam or near a drainage channel. Learn the local warning system and a route to higher ground that does not require crossing flood-prone bridges. Keep an evacuation bag ready and identify who needs help leaving."
      },
      {
        "title": "Early evacuation",
        "body": "Follow local evacuation directions as soon as they are issued. Rapidly rising water may isolate streets long before it reaches a house. If your usual route is blocked, do not improvise a crossing. Contact local responders and use an approved alternative. Take documents and medicines only if doing so does not delay departure."
      },
      {
        "title": "During a flood",
        "body": "Never walk, swim or drive through floodwater. Its depth, current and road condition cannot be reliably judged by sight. If trapped in a building, move to a higher level and call for rescue; avoid a closed attic where you could become trapped. Go onto the roof only if necessary and signal for help."
      },
      {
        "title": "Hidden hazards",
        "body": "Treat fallen cables, submerged outlets and damaged electrical installations as dangerous. Floodwater may contain sewage, chemicals, sharp debris or animals. Cover existing wounds and avoid unnecessary contact. Do not enter unstable buildings or move debris that may conceal energized equipment."
      },
      {
        "title": "Clean-up and illness",
        "body": "Use safe drinking water and discard contaminated food. Wear protective equipment when cleaning, keep children away from contaminated materials and follow local public health guidance. If a wound was exposed to floodwater, clean it with safe water and obtain medical advice. Fever or serious illness after exposure needs prompt medical care."
      },
      {
        "title": "After water recedes",
        "body": "Wait until authorities declare access safe. Check for foundation damage, displaced utilities and further rainfall risk from a safe position. Arrange professional inspection of flooded electrical systems. Keep receipts and photographs if safe, and update the household plan based on what happened."
      }
    ],
    "checklist": [
      "Know higher-ground routes.",
      "Leave before access is cut.",
      "Never cross floodwater.",
      "Keep clear of damaged electrical systems.",
      "Return only when cleared."
    ]
  },
  {
    "id": "hygiene",
    "title": "Sanitation and hygiene after disasters",
    "category": "Water & hygiene",
    "description": "Prevent disease when toilets, water supplies and waste collection are disrupted.",
    "art": "hygiene",
    "sources": [
      {
        "label": "CDC · Emergency hygiene",
        "url": "https://www.cdc.gov/water-emergency/safety/guidelines-for-personal-hygiene-during-an-emergency.html"
      }
    ],
    "sections": [
      {
        "title": "Establish clean and dirty areas",
        "body": "Separate food preparation, clean water and personal supplies from toilets, waste, contaminated clothing and cleaning chemicals. Mark containers clearly. In a crowded shelter, follow designated sanitation arrangements rather than creating an uncontrolled waste site."
      },
      {
        "title": "Hand hygiene",
        "body": "Wash hands with soap and safe water, rubbing all surfaces for at least 20 seconds before rinsing. Prioritize after toilet use, diaper changes, handling waste and before food preparation or eating. If soap and clean water are unavailable, use an alcohol-based sanitizer containing at least 60% alcohol when hands are not visibly dirty."
      },
      {
        "title": "Toilet disruptions",
        "body": "Use functioning designated toilets or emergency facilities provided by authorities. If sewer service is compromised, follow municipal instructions before flushing. Keep human waste away from drinking water, kitchens and play areas. Provide hand-cleaning supplies at the toilet and arrange disposal through approved local systems."
      },
      {
        "title": "Personal care and wounds",
        "body": "Use water declared safe for the intended purpose. Avoid exposing open wounds to floodwater or contaminated coastal water. Keep wounds covered, change dirty dressings and seek advice for worsening redness, swelling, pain or fever. Provide privacy and safe disposal for menstrual and diaper supplies."
      },
      {
        "title": "Cleaning and chemicals",
        "body": "Remove visible dirt with soap and suitable water before disinfecting surfaces according to the product label. Keep chemicals in their original labelled containers. Never mix bleach with ammonia, acids or other cleaners. Ventilate the space and keep children away from chemicals and contaminated materials."
      },
      {
        "title": "Prevent spread in shared shelters",
        "body": "Report clusters of diarrhoea, vomiting or fever to shelter personnel. Separate sick individuals when advised and clean shared high-touch surfaces appropriately. Avoid preparing food for others while ill. Support access for people who cannot independently reach toilets or wash facilities."
      }
    ],
    "checklist": [
      "Separate clean supplies from waste.",
      "Wash hands at critical times.",
      "Use approved toilets and disposal.",
      "Protect wounds from dirty water.",
      "Never mix cleaning chemicals."
    ]
  },
  {
    "id": "communication",
    "title": "Emergency communication and signaling",
    "category": "Preparedness",
    "description": "Keep household contacts reachable and deliver usable distress information during network failures.",
    "art": "radio",
    "sources": [
      {
        "label": "Ready.gov · Emergency communication plan",
        "url": "https://www.ready.gov/plan"
      }
    ],
    "sections": [
      {
        "title": "Create a contact plan",
        "body": "Keep local emergency numbers, barangay and municipal disaster contacts, household contacts and an out-of-area contact on paper as well as on the phone. Agree on a meeting place outside the home and another outside the neighbourhood. Confirm the plan with schools, workplaces and caregivers."
      },
      {
        "title": "Send useful distress information",
        "body": "Report the nature of the emergency, exact location or last known landmark, number of people, injuries, immediate dangers and callback details. Provide coordinates with their accuracy when available. State whether you are staying put or evacuating and update responders if the plan changes."
      },
      {
        "title": "Network congestion",
        "body": "Use brief text messages for nonurgent updates if voice calls fail. Try the local emergency contact by available channels when life is at risk. Keep a written log of attempts, times and replies so the household does not duplicate requests or rely on an unconfirmed message."
      },
      {
        "title": "Battery conservation",
        "body": "Use low-power mode, reduce screen brightness and close unnecessary background activities. Preserve power for scheduled check-ins and emergency calls. A charged power bank, spare cable and battery radio can extend access. Do not sacrifice essential medical-device power for routine communication."
      },
      {
        "title": "Radio and visual signals",
        "body": "Listen to official broadcasts on an available battery radio. Use radio transmitters only according to local regulations, licensing and assigned emergency procedures. A whistle, light or high-visibility cloth may help rescuers find a safe stationary group. Avoid signaling from unstable roofs, cliffs or floodwater."
      },
      {
        "title": "Information reliability",
        "body": "Distinguish an official alert from a forwarded message. Record the issuing agency, location and time. Do not circulate unverified rescue requests as confirmed facts or post private information unnecessarily. When connectivity returns, notify contacts that you are safe and close outstanding rescue requests."
      }
    ],
    "checklist": [
      "Keep contacts on paper.",
      "Agree on meeting points.",
      "Report location and hazards clearly.",
      "Preserve phone power.",
      "Verify alerts before sharing."
    ]
  },
  {
    "id": "fire",
    "title": "Campfire, cooking and warmth safety",
    "category": "Wilderness",
    "description": "Choose safe heat sources, prevent wildfires and extinguish campfires completely.",
    "art": "fire",
    "sources": [
      {
        "label": "National Park Service · Campfires",
        "url": "https://www.nps.gov/articles/campfires.htm"
      }
    ],
    "sections": [
      {
        "title": "Decide whether fire is appropriate",
        "body": "Check local restrictions, wind, vegetation and access to water for extinguishing. A campfire may be unnecessary or prohibited, especially during dry conditions. Prefer appropriate clothing, insulation and a safe cooking appliance where permitted. If an open flame cannot be controlled, do not light one."
      },
      {
        "title": "Select a safe cooking location",
        "body": "Use established fire facilities where allowed. Stay away from dry vegetation, overhanging branches, tents and fuel stores. Place portable stoves on stable surfaces and follow manufacturer instructions. Keep children and loose clothing away. Maintain an unobstructed escape route."
      },
      {
        "title": "Supervision and fuel",
        "body": "Keep a responsible adult present whenever fire or cooking equipment is operating. Use only suitable fuel; never pour petrol or other accelerants onto a fire or hot equipment. Keep extinguishing water or suitable equipment ready and stop if wind or surrounding conditions change."
      },
      {
        "title": "Carbon monoxide prevention",
        "body": "Fuel-burning stoves, grills and charcoal produce dangerous gases. Never use them inside tents, enclosed rooms or other poorly ventilated spaces. Carbon monoxide cannot be reliably detected by smell. Headache, dizziness or confusion near fuel-burning equipment requires fresh air and emergency assessment."
      },
      {
        "title": "Extinguish before departure",
        "body": "Douse campfire embers thoroughly with water, stir the remaining material and add more water until no heat remains. Check the entire fire area, not merely visible flames. Do not bury hot coals and assume they are safe. Never leave an active fire unattended or go to sleep while it is burning."
      },
      {
        "title": "If fire escapes control",
        "body": "Move people to safety, warn others and contact local emergency services. Do not attempt to fight a spreading vegetation fire or an unsafe building fire. Follow evacuation directions and avoid smoke. For a burn or suspected inhalation injury, seek appropriate medical help."
      }
    ],
    "checklist": [
      "Check fire restrictions.",
      "Use a stable outdoor cooking site.",
      "Never leave flame unattended.",
      "Avoid indoor fuel combustion.",
      "Extinguish until fully cold."
    ]
  },
  {
    "id": "radiological",
    "title": "Radiological emergencies and sheltering",
    "category": "Radiological safety",
    "description": "Civilian protective actions for official radiological warnings and possible fallout.",
    "art": "radiological",
    "sources": [
      {
        "label": "Ready.gov · Nuclear explosion",
        "url": "https://www.ready.gov/nuclear-explosion"
      }
    ],
    "sections": [
      {
        "title": "Immediate protection",
        "body": "If a nuclear or radiological emergency is announced, seek the nearest suitable substantial building when safe. Do not delay entry to collect possessions or travel a long distance. If there is an immediate blast, protect yourself from flying debris and enter safe shelter once movement is possible."
      },
      {
        "title": "Select a sheltered location",
        "body": "Prefer a basement or central interior area of a substantial building away from exterior walls and windows where feasible. Keep the group together. Do not enter a building that is structurally unsafe, burning or otherwise presents immediate danger. Follow local emergency advice."
      },
      {
        "title": "Reduce outside contamination",
        "body": "If you may have been exposed to fallout, remove the outer layer of clothing carefully, keep it away from other people and pets, and wash exposed skin gently when safe water is available. Avoid aggressive scrubbing. Follow official instructions for handling contaminated items and for people who need help decontaminating."
      },
      {
        "title": "Stay informed",
        "body": "Use available radio or official channels to receive instructions. Do not leave shelter solely because an online message claims the area is clear. The appropriate duration depends on local conditions and official measurements. Evacuate if instructed or when the building poses an immediate life-threatening hazard."
      },
      {
        "title": "Food, water and medicines",
        "body": "Prefer sealed supplies that were protected indoors. Do not assume boiling or household filtering removes radioactive contamination. Follow public health instructions regarding water and food. Do not take potassium iodide or other medicines unless appropriate authorities or a clinician specifically advise it."
      },
      {
        "title": "Medical help and recovery",
        "body": "Seek urgent care for serious trauma, breathing problems or other life-threatening conditions and follow emergency dispatch instructions. Record possible exposure information for responders. Follow official decontamination, shelter and return guidance; this civilian overview is not a substitute for specialist radiation assessment."
      }
    ],
    "checklist": [
      "Get inside a suitable building.",
      "Move toward the interior.",
      "Reduce possible contamination.",
      "Monitor official instructions.",
      "Do not self-medicate for radiation."
    ]
  },
  {
    "id": "ordnance",
    "title": "Civilian safety around explosive remnants",
    "category": "Civilian conflict safety",
    "description": "Avoid suspicious objects and report possible unexploded hazards without approaching them.",
    "art": "warning",
    "sources": [
      {
        "label": "ICRC · Explosive remnants risk awareness",
        "url": "https://www.icrc.org/en/article/afghanistan-mines-unexploded-ordnance-endanger-communities"
      }
    ],
    "sections": [
      {
        "title": "Recognise uncertainty",
        "body": "Unexploded remnants may persist long after fighting or military activity has ended. Age, rust, weather or familiarity do not establish safety. Civilians should not attempt to identify an object closely or judge whether it is harmless from a photograph."
      },
      {
        "title": "If you notice a suspicious object",
        "body": "Do not touch, move, kick, collect, open or interfere with the object. Do not approach for a closer photograph. Keep other people away without approaching the hazard. If you suspect an area is contaminated, avoid further movement into unknown ground and seek instructions from trained authorities."
      },
      {
        "title": "Report from safety",
        "body": "When in a safe location, contact police, local emergency authorities or recognised humanitarian clearance teams. Describe the general location and nearby landmarks from memory. Do not return to the hazard to obtain additional details or place a marker beside it."
      },
      {
        "title": "Children and community safety",
        "body": "Teach children not to pick up unfamiliar objects in former conflict or military areas. Adults should model avoidance rather than demonstrating how an object works. Respect barriers, warning signs and restrictions even if other people appear to cross them."
      },
      {
        "title": "Injury or suspected contamination",
        "body": "Do not rush into a suspected contaminated area to retrieve an injured person; additional casualties can result. Contact emergency and qualified clearance personnel and follow their instructions. This article provides risk awareness only, not identification, handling, clearance or disposal procedures."
      }
    ],
    "checklist": [
      "Do not approach or touch.",
      "Keep others away from safety.",
      "Report the location from safety.",
      "Respect warning signs.",
      "Leave clearance to trained specialists."
    ]
  },
  {
    "id": "scenario",
    "title": "Fictional preparedness exercise",
    "category": "Preparedness",
    "description": "Use an imaginary scenario to practise real household continuity skills without confusing fiction with hazards.",
    "art": "scenario",
    "sources": [
      {
        "label": "CDC · Preparedness 101, 2011",
        "url": "https://stacks.cdc.gov/view/cdc/6023"
      }
    ],
    "sections": [
      {
        "title": "Purpose of the exercise",
        "body": "This is a fictional scenario inspired by a historical CDC preparedness campaign; it does not describe a real zombie disease. The useful lesson is how to organise a household under disrupted services, uncertainty and delayed resupply."
      },
      {
        "title": "Set the exercise conditions",
        "body": "Choose a safe tabletop scenario, such as several days without electricity, a closed road and intermittent communications. Write down the people involved, essential medicines, available transport and supplies. Do not stage frightening events or use unsafe equipment to simulate emergencies."
      },
      {
        "title": "Make decisions",
        "body": "Decide how the household will obtain reliable information, communicate, conserve resources and reach a safe evacuation centre. Introduce a realistic complication such as a missing charging cable or a temporary water advisory. Discuss alternatives rather than attempting dangerous improvisation."
      },
      {
        "title": "Review actual readiness",
        "body": "Check whether each person can locate the written contact plan and go-bag. Confirm safe water and food storage, accessible exits and arrangements for vulnerable people. Record gaps and assign realistic corrective actions. Test only safe household procedures."
      },
      {
        "title": "Transfer lessons to real emergencies",
        "body": "Apply the exercise to typhoons, earthquakes, outages and public health disruptions. In a real event, follow official instructions and avoid spreading fictional claims as actual warnings. Update the plan regularly and repeat with a different realistic scenario."
      }
    ],
    "checklist": [
      "Keep fiction clearly labelled.",
      "Practise communication and evacuation.",
      "Identify actual supply gaps.",
      "Avoid dangerous simulations.",
      "Apply findings to real hazards."
    ]
  }
];
export const guideFor=(id:string)=>guides.find(g=>g.id===id);
export const articlePath=(id:string)=>'#/survival-guides/'+encodeURIComponent(id);
export const aliases:Record<string,string>={'Wilderness Survival':'wilderness','Emergency Preparedness':'preparedness','Camping':'shelter','Earthquake Preparedness':'earthquake','Tropical Cyclones':'typhoon','Power Outages':'power','Nuclear Explosion':'radiological','Explosive Remnants of War':'ordnance','Preparedness 101: Zombie Pandemic':'scenario','International First Aid Guidelines 2025':'first-aid'};
