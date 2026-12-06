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
      },
      {
        "label": "CDC · Drinking water advisories",
        "url": "https://www.cdc.gov/water-emergency/about/drinking-water-advisories-an-overview.html"
      }
    ],
    "sections": [
      {
        "title": "Immediate priorities",
        "body": "Use sealed drinking water or a supply specifically declared safe by authorities. After a flood, assume a submerged well or compromised distribution line is unsafe until assessed. Reserve safe water for drinking, preparing food, brushing teeth, making ice and mixing infant formula. People with prescribed fluid restrictions should follow their clinician’s emergency plan rather than a generic consumption target."
      },
      {
        "title": "Selecting a source",
        "body": "A protected supply is preferable to a stream, pond or runoff. Avoid seawater, floodwater, sources downstream of industry or sewage, and water with suspected fuel, pesticides or other chemicals. Clear appearance and a pleasant smell do not establish safety. Use another supply when **chemical or radioactive contamination** is plausible; ordinary boiling, tablets and backpacking filters cannot solve that problem."
      },
      {
        "title": "Collecting and settling",
        "body": "Keep a separate container for untreated water. If water is muddy, allow suspended solids to settle and pour the clearer portion through a clean cloth or coffee filter. This is a **pretreatment, not disinfection**. Avoid dipping hands or dirty utensils into a treated-water container. Collect from a safe bank without entering moving water."
      },
      {
        "title": "Boiling",
        "body": "1. Bring clarified water to a vigorous **rolling boil for one minute**; above approximately 1,980 metres (6,500 feet), **boil for three minutes**.\n2. Let it cool naturally in a clean covered container.\n\n Use a stable stove or other safe heat source outdoors where required. Prevent scalds, especially in crowded evacuation centres."
      },
      {
        "title": "Filters and disinfectants",
        "body": "Check the specific product’s organism-removal rating and operating instructions. Many portable filters do not reliably remove viruses; combine filtration with a validated disinfection method when required. Follow drinking-water tablet instructions exactly, including water volume, temperature and contact time. Do not improvise doses with unknown bleach concentrations or scented cleaners."
      },
      {
        "title": "Storage and distribution",
        "body": "Use **clean, food-grade containers** with tight lids. Clearly label raw and treated supplies and use separate funnels. Pour rather than scoop. Store away from sunlight, fuels and pesticides. Do not reuse containers that held chemicals. Keep a reserve appropriate for your household and follow local water advisories before resuming normal supply."
      },
      {
        "title": "When to get help",
        "body": "Persistent vomiting, bloody diarrhoea, confusion, inability to drink or **markedly reduced urination** warrant **urgent medical assessment**. Young children, older people and those with chronic illness may deteriorate quickly. Use oral rehydration solution according to its directions and only with safe water; seek clinical advice for people with fluid or electrolyte restrictions."
      },
      {
        "title": "A decision tree for unfamiliar water",
        "body": "Imagine two jars: one contains cloudy water with soil, and the other contains clear water with dissolved fuel. A cloth can remove some soil from the first jar but cannot reliably remove either dissolved fuel or microorganisms. Clarity is not the same as safety. If the contamination is unknown, ask the water supplier or disaster office before treating it. A **do-not-drink or do-not-use notice** is different from a **boil-water notice**.\n\nWhen a confirmed drinking supply is available, use it instead of attempting to treat river or floodwater. When authorities confirm that **microbial contamination** is the concern, boiling or an appropriately validated treatment becomes useful. If the source is suspected of chemical contamination, seek an alternative source even if boiling equipment is available."
      },
      {
        "title": "Equipment and a clean workflow",
        "body": "Set up a raw-water container, a pot with lid, a clean receiving container, a safe heat source and a timer. A funnel and disposable prefilter can be useful, but keep them on the correct side of the process. Think of this as a one-way kitchen production line: dirty things enter at one end and clean things leave the other. Do not send a used raw-water cup back into the finished batch.\n\n1. Choose the **least hazardous source** available.\n2. Clarify suspended particles if necessary.\n3. Treat the water using the appropriate method and **required contact time**.\n4. Let it cool covered, then transfer using **clean equipment**.\n5. Mark the container with the date, treatment and intended use.\n\n If you are unsure whether a container is clean, do not use it for treated water."
      },
      {
        "title": "Worked example: a household reserve",
        "body": "For inventory planning, imagine four people each assigned a three-litre daily drinking and basic food-preparation allowance, with additional water planned for hygiene and other needs. That example consumes twelve litres per day and thirty-six litres over three days. It is arithmetic, not an individualized hydration prescription. Actual requirements vary with weather, cooking, age, health and local recommendations. Keep an extra supply for dependent people and pets.\n\nRather than moving one very heavy drum, divide a reserve among clean manageable containers. The practical advantage is that a single leak does not destroy the entire reserve. Store them where they remain accessible if the usual storage area floods. Inspect caps and seals periodically, label each container and follow storage-life guidance."
      },
      {
        "title": "Field tips, mistakes and troubleshooting",
        "body": "A filter's stated pore size or organism claims are more useful than advertising terms such as pure or natural. A cloth prefilter is not a replacement for disinfection. Keep treated water away from raw produce and dirty utensils. If the water tastes flat after boiling, cooling it in a protected container is safer than adding untreated water or ice. If a filter freezes, cracks or stops operating as intended, consult its instructions; do not assume it remains effective.\n\nExample: after a typhoon, the tap runs brown and smells of fuel. A neighbour offers chlorine tablets. Do not use tablets as the answer to possible fuel contamination. Find confirmed safe bottled or distributed water and inform the water provider. When the provider later issues a **boil-water notice** specifically for microbial risk, follow that notice. If anyone develops severe illness, arrange medical evaluation rather than relying on a home water-treatment experiment."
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
        "body": "Identify flood, coastal inundation, landslide, earthquake, fire and prolonged utility outage risks at home, school and work. Ask the barangay or local disaster office about evacuation centres and routes. A route that is safe for one hazard may be unsafe for another. Write a **primary and alternate plan** rather than relying on a single road or relative."
      },
      {
        "title": "People and responsibilities",
        "body": "Agree on **meeting points**, an **out-of-area contact** and who assists children, older adults, disabled relatives and pets. Include transport and accessibility needs. Give each household member a paper copy of essential numbers and addresses. Practise how to communicate if phones are unavailable; no one should return to an unsafe building to retrieve supplies."
      },
      {
        "title": "Go-bag and home reserve",
        "body": "Keep a **portable bag** with drinking water, ready-to-eat food, a headlamp, spare batteries, radio, power bank, hygiene items, basic first aid, personal medicines, copies of identification, cash and suitable clothing. Prepare a larger **home reserve** separately. Consider infant feeding supplies, eyeglasses, menstrual products, pet needs and assistive-device power."
      },
      {
        "title": "Medication and documents",
        "body": "Maintain a written list of medicines, doses, allergies and emergency contacts. Ask the treating clinician or pharmacist how to preserve temperature-sensitive medicine and arrange refills during disruptions. Seal essential documents in water-resistant storage, keep copies elsewhere, and do not share sensitive identification unnecessarily."
      },
      {
        "title": "Evacuation decisions",
        "body": "**Leave early when instructed**. Establish a threshold for leaving before roads flood or winds become dangerous. Bring the portable kit only if it is immediately accessible; **saving lives takes priority over belongings**. Never use floodwater as a shortcut. Notify the household contact of your destination when safe."
      },
      {
        "title": "Maintenance and drills",
        "body": "Check dates, battery charge, leaks and changing household needs on a regular schedule. **Rehearse** a night-time exit, family contact procedure and transport to a designated safe location. After each drill, record what failed and replace items that were too heavy or hard to find. Keep the written plan available offline."
      },
      {
        "title": "Build a household risk profile",
        "body": "Walk through the home with the household in daylight. Identify two exits if feasible, the nearest open safe area and where everyone sleeps. Outside, note hazards that could block departure, including narrow roads, drainage channels, coastal exposure and unstable slopes. Use the official local hazard information rather than assuming a familiar road is always safe. Discuss where to go if the designated centre is unavailable.\n\nAn emergency plan is like a backup of important data: it is only useful if the restore process actually works. Writing the name of an evacuation centre is not enough if no one knows how to reach it or whether it is accessible to a wheelchair user. Ask local officials about current arrangements and **rehearse** the route in normal conditions."
      },
      {
        "title": "Pack by system, not by shopping list",
        "body": "Divide your kit into water and food, light and communications, health and hygiene, clothing and shelter, documents and payment, and special needs. Put frequently needed items where they can be reached without unpacking the whole bag. Waterproof medicines and identification separately from liquids. Add a whistle and a flashlight you have actually tested. Avoid buying equipment whose operation no household member understands.\n\nCheck the weight by walking a short safe distance with the intended carrier. A large reserve is useful at home but may be impossible to carry during evacuation. Separate the go-bag from the home stockpile. Prepare child-sized or accessible kits where appropriate, but do not assign children heavy loads. Keep medicines in original labelled packaging and discuss supply continuity with the clinician."
      },
      {
        "title": "A realistic three-day exercise",
        "body": "On paper, assume the power is off, the usual shop is closed and the family has to leave before dark. \n\n1. **Account for everyone**.\n2. Select the confirmed **safe destination**.\n3. Check **essential medicines**, water, lights and contact information.\n4. Send a short update to the agreed contact.\n5. Walk through the departure routine under safe conditions and note anything left behind.\n\nFor instance, a family with an older relative may discover their bag is too heavy to carry while assisting that person. Assign a second adult to equipment and arrange appropriate transport before the storm. A household with a pet may need to ask which evacuation centres accept animals. Fix these practical problems in advance rather than expecting a responder to improvise the entire plan."
      },
      {
        "title": "Budget, rotation and review",
        "body": "You do not need to purchase every emergency item at once. Begin with existing safe drinking water containers, known foods, working lights, a paper plan and **essential medication** arrangements. Add items that solve the most likely failures first. Keep a simple inventory with expiration dates, quantities and a responsible person. Store the list inside the kit and a copy on the phone.\n\nUse food and other consumables before their expiry, replacing them with new stock. Test batteries and charging cables under safe conditions. Review the plan whenever household members, medicines, addresses or routes change. After an actual incident, record what was unavailable, what proved unnecessary and which actions took too long. Avoid treating gear ownership as proof of preparedness."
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
      },
      {
        "label": "PAGASA · Storm surge",
        "url": "https://pagasa.dost.gov.ph/information/storm-surge"
      }
    ],
    "sections": [
      {
        "title": "Understand the hazard",
        "body": "A tropical cyclone can bring destructive winds, prolonged rain, flooding, landslides and coastal inundation. **Storm surge** is seawater driven inland by the storm; a home may be exposed even when it is not raining heavily. Local topography, tide and storm characteristics matter. Do not interpret a wind signal as a complete description of flood or surge risk."
      },
      {
        "title": "Before the storm",
        "body": "Monitor PAGASA bulletins and instructions from local officials. Charge lights and phones, replenish safe water and secure loose items while it is still safe to work outside. Put documents and essential medicines in protected bags. Move vehicles and animals early if authorities advise it. Do not climb roofs or trees as winds increase."
      },
      {
        "title": "Evacuation",
        "body": "Know your barangay’s **designated evacuation centre** and alternate route. Leave low-lying coastal areas or unstable slopes when directed, well before travel becomes dangerous. Bring identification, supplies and assistive equipment if readily available. Tell your contact where you are going and never wait for visible surge as a signal to leave."
      },
      {
        "title": "Sheltering during the cyclone",
        "body": "Use a sound structure away from known inundation and landslide areas. **Stay away from windows** and glass; choose an interior area where practical. A **brief lull** may be the eye of the storm, not the end. Continue monitoring official messages. If **floodwater** rises, move to a higher safe level or evacuate by a safe route as directed."
      },
      {
        "title": "Floodwater and electricity",
        "body": "**Do not walk or drive through moving or uncertain-depth floodwater**. Hidden holes, debris, currents and energized lines can be fatal. Stay away from fallen cables and damaged equipment. Do not touch wet electrical panels. If a structure is unsafe or has exposed utilities, wait for **qualified assessment**."
      },
      {
        "title": "After passage",
        "body": "Wait for **official clearance** before returning to evacuated zones. Inspect from a safe distance for unstable walls, leaning trees, damaged roofs and debris. Discard contaminated food and use a confirmed safe water supply. Photograph losses only when safe; seek assistance for wounds, fever or illness following **floodwater** exposure."
      },
      {
        "title": "Read the warning as several hazards",
        "body": "Wind warnings describe a wind threat, while rainfall, **storm surge** and landslide warnings describe different dangers. Think of a cyclone as several hazards travelling together, not a single number. A house that withstands strong wind may still be unsafe if seawater or river water reaches it. Likewise a hillside property may be far inland but vulnerable to saturated ground.\n\nCheck official bulletins for the location named, the issue time and the forecast period. Local officials may issue an evacuation order even when conditions outside still look calm. That lead time is a safety advantage. Do not compare only the cyclone category to an old storm and decide your house is safe because it survived last time."
      },
      {
        "title": "A practical pre-landfall sequence",
        "body": "1. While travel and outdoor work remain safe, contact family members and confirm the evacuation destination.\n2. Charge devices, collect medicines and waterproof documents, bring loose outdoor objects inside, prepare safe water and ready-to-eat food, and check lighting.\n3. Arrange early transport for people who cannot leave quickly.\n4. If you have pets or livestock, make appropriate arrangements before warnings escalate.\n\nAt the point local officials direct evacuation, **stop household preparation and leave**. Lock or secure the property only if immediately safe. Bring a small portable bag, identification and medication. Communicate where you are going. Do not postpone departure to watch the shoreline, repair a roof, film winds or wait for a preferred vehicle."
      },
      {
        "title": "Coastal example: storm surge versus rainfall",
        "body": "Consider a coastal barangay where it has rained only lightly but officials warn that seawater could move inland. A household may be tempted to remain because the street is dry. The correct planning question is not whether the current rain is heavy; it is whether the expected surge can inundate the area and whether a **safe evacuation route** will remain open.\n\nFollow the local designated route toward the approved safe area before access is compromised. A seawall or ordinary second floor does not automatically make a property a designated safe shelter. Do not assume the highest floor of an unfamiliar building is safe from structural damage. If the usual road is blocked, request instructions rather than attempting a **floodwater** crossing."
      },
      {
        "title": "Recovery, electricity and practical records",
        "body": "After the storm, check official announcements for renewed rainfall, flash floods and access restrictions. Do not approach damaged cables, leaning poles or roofs. If the home is flooded, do not operate wet switches or panels; have the electrical system assessed by a qualified person. Stay out of structures showing signs of instability. Keep children and pets away from debris.\n\nRecord the time, location and description of damage only from safe positions. Retain receipts and copies of relevant documents for assistance or insurance. Use confirmed safe water, discard contaminated food and seek health advice for flood-exposed wounds or illness. The calm after a storm is the beginning of recovery, not permission to ignore continuing hazards."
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
      },
      {
        "label": "PHIVOLCS · Tsunami warning signs",
        "url": "https://www.phivolcs.dost.gov.ph/press-release-are-you-ready-know-what-to-do-in-case-of-a-tsunami/"
      }
    ],
    "sections": [
      {
        "title": "Prepare your space",
        "body": "Anchor tall furniture and secure heavy items before an earthquake. Keep exits clear, place shoes and a flashlight where they can be reached in the dark and identify sturdy cover. Learn the local tsunami evacuation zone and practise walking to designated **high ground** or inland areas."
      },
      {
        "title": "During shaking indoors",
        "body": "Lower yourself to the floor, shelter your head and neck beneath sturdy furniture if available, and hold on until shaking stops. If no cover is available, **protect your head and neck** away from glass and falling objects. Do not run down stairs or toward the exit while objects are falling. **Do not use elevators**."
      },
      {
        "title": "Outdoors and in vehicles",
        "body": "If outside, move away from buildings, walls, trees and power lines if it is safe to do so. If driving, pull over safely away from overpasses, bridges and cables, remain in the vehicle until shaking subsides, and assess the road before continuing. Do not stop in a place where collapse or traffic presents a greater risk."
      },
      {
        "title": "Tsunami natural warnings",
        "body": "In a coastal area, **strong or prolonged shaking**, sudden unusual sea-level change or a loud ocean roar may indicate a tsunami. Once shaking allows safe movement, leave the coast immediately for **high ground** or farther inland along local evacuation routes. Do not wait for a message, go to the beach to investigate or return after a single wave."
      },
      {
        "title": "After the earthquake",
        "body": "Expect further shaking. Avoid damaged structures, broken glass and utility leaks. If trapped, conserve energy, cover your mouth against dust and signal rescuers rather than shouting continuously. Use text messages when networks are congested. Follow instructions from emergency officials and building safety personnel."
      },
      {
        "title": "Returning and recovery",
        "body": "A building that looks intact may have hidden **structural damage**. Do not re-enter a damaged building without clearance. Maintain supplies for **aftershocks** and interruptions. Remain outside tsunami danger zones until the competent authorities issue an all-clear; later waves can be dangerous."
      },
      {
        "title": "Prepare rooms, not just a bag",
        "body": "Inspect the places where people sleep, study and work. A high bookshelf, unsecured cabinet, heavy wall hanging or glass partition may injure someone even if a building remains standing. Ask a qualified person about securing furniture or structural concerns; ordinary wall anchors are not suitable for every material. Keep a clear path from the bed to an exit and place shoes and a flashlight where they are accessible.\n\nPicture a room during sudden braking in a vehicle: objects can move before the occupants have time to decide what to do. Earthquake shaking also gives little time for complicated decisions. Practise the protective position at the actual place you spend time, and identify alternatives if a sturdy table is not immediately available."
      },
      {
        "title": "Actions during shaking: practise in advance",
        "body": "1. At the onset of strong shaking, **get low** so you are less likely to fall.\n2. **Protect the head and neck**, using sturdy nearby furniture for cover when possible.\n3. **Hold the cover** and adjust with it if it moves.\n\n When no cover is available, shield the head and neck in a safer nearby position away from glass. Do not cross a room full of falling objects to reach a preferred table.\n\nIf you use a wheelchair or other mobility aid, plan a suitable protective position in advance with local accessibility and disaster guidance. Lock wheels where appropriate, protect the head and neck, and avoid an unsafe transfer during shaking. Once it stops, assess hazards before moving, and assist other people only when you can do so without becoming injured."
      },
      {
        "title": "Coastal decision example",
        "body": "Suppose a household near the shore experiences strong prolonged shaking and the phone has no signal. This is a situation in which waiting to see an official message or seawater withdrawal could waste precious time. Once the shaking permits safe movement, use the established route **inland or uphill**. **Do not go to the coast** to verify a tsunami. Make this decision in advance so it does not depend on everyone agreeing during the emergency.\n\nTsunami evacuation and earthquake protection are different actions at different moments. First protect yourself from shaking; then leave a coastal danger zone if **natural warning signs** or official instructions indicate danger. A tsunami may involve multiple waves. Remain outside the hazard area until an **official all-clear**."
      },
      {
        "title": "Aftershock and damage checklist",
        "body": "Expect **aftershocks** and remain ready to protect yourself again. Check for injuries, obvious fire or utility hazards, and whether exits are safe. Avoid damaged buildings and keep away from exposed wires, broken glass and unstable walls. If there is a suspected gas leak, leave the area and contact qualified responders from safety; do not operate switches or create a flame.\n\nKeep the family together at an approved safe location, send a concise status message, and follow local instructions on shelter and return. A building can hide **structural damage** even if doors still open and lights still work. Arrange competent inspection rather than judging safety by appearance alone. Review the household plan after the event and replace used emergency supplies."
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
      },
      {
        "label": "NPS · Hiking safety",
        "url": "https://www.nps.gov/thingstodo/learn-about-hiking-safety.htm"
      }
    ],
    "sections": [
      {
        "title": "Prevent an emergency",
        "body": "Choose a route within the ability of the least experienced person. Check access, weather, daylight and local restrictions. Share the route, companions, expected return and escalation time with a trusted person. Carry navigation tools, lighting, water, food, protection from rain, first aid and a signalling device even on short trips."
      },
      {
        "title": "When you realise you are lost",
        "body": "Stop unnecessary travel, check for immediate hazards, and take a moment to organise what you know. Determine **last confirmed location**, time, direction of travel and available resources. Contact rescuers if possible. A **safe stationary location** is usually easier to find than someone who keeps moving without a reliable plan."
      },
      {
        "title": "Assess immediate danger",
        "body": "Move only as necessary to avoid an imminent hazard such as a rising stream, falling rocks or an unsafe tree. Select a visible location with shelter and avoid unnecessary climbing, crossings or shortcuts. In tropical weather, seek shade and protect yourself from rain while reducing effort during the hottest part of the day."
      },
      {
        "title": "Communicating your location",
        "body": "Send **coordinates**, last known landmark, number of people, injuries, clothing colours, remaining supplies and your intention to stay or move. Record the time and **preserve battery**. Use a whistle, visible fabric or light to signal when appropriate. Keep your location predictable and inform rescuers if you must move."
      },
      {
        "title": "Managing supplies and group safety",
        "body": "Inventory potable water, food, shelter and first aid. Protect the group from exposure, ration effort rather than withholding necessary drinking water, and avoid experimenting with unfamiliar plants or fungi. Assign one person to monitor weather and another to check group members. **Stay together** unless a safe, coordinated rescue plan requires otherwise."
      },
      {
        "title": "Rescue and decisions",
        "body": "If rescue is expected and your location is safe, make it easier to locate you rather than attempting a risky route. If staying is unsafe and no contact is possible, move only by a defensible plan using known landmarks and leave information about direction and time when practical. Never follow a river blindly; it may lead to waterfalls, gorges or unsafe crossings."
      },
      {
        "title": "Trip planning and turnaround rules",
        "body": "Set a departure time, destination, intended route, **turnaround time** and expected return. The turnaround time is the latest point at which the group reverses course even if the destination is close. Allow for daylight, the slowest walker, weather, rest breaks and the possibility that the return journey takes longer. Carry a charged phone, independent navigation aids, light, suitable footwear, water and basic protection from the elements.\n\nShare the plan with someone who will notice an overdue return, not merely someone in the hiking group. Specify when they should contact authorities. A beautiful photograph or a social-media trail description is not proof that a route is open or appropriate. Ask local land managers or qualified guides about present access and conditions."
      },
      {
        "title": "Stop, think, observe and plan",
        "body": "1. If the path disappears or landmarks no longer match your expectations, **stop at a safe place**.\n2. Think about the **last point you could identify** with confidence and the direction of travel.\n3. **Observe terrain, weather, time**, physical condition and remaining resources.\n4. Then plan: can you return along a **known safe route** without guessing, or is it better to remain visible and **request rescue**?\n\n Avoid making a series of uncertain moves merely to feel productive.\n\nImagine searching for a friend in a mall who keeps walking between floors while you look for them. The same coordination problem becomes much more serious outdoors. A stable, communicated location can simplify rescue. If you must move to avoid immediate danger, tell rescuers if possible and keep a record of the new location and reason."
      },
      {
        "title": "Navigation and signaling equipment",
        "body": "Use a paper map and compass with training before a trip, and carry downloaded navigation information where permitted. A phone coordinate is an estimate, not a guarantee that a safe path connects two locations. Compare the terrain with known landmarks and avoid following an apparent shortcut through unfamiliar steep ground, dense vegetation or moving water.\n\nKeep a whistle and flashlight within reach, not buried at the bottom of a bag. Signal from a safe visible position when rescuers may be nearby. If you have a supported satellite communicator, learn how its distress functions work before leaving and keep the subscription and battery ready. Do not climb a dangerous ridge only to improve reception."
      },
      {
        "title": "Example: a delayed day hike in tropical rain",
        "body": "A group misses a trail junction, daylight is fading, and rain is increasing. Instead of splitting up to search multiple paths, the group stops away from the streambed, checks injuries and available water, and attempts to contact local rescue. It prepares rain protection and communicates the last reliable landmark and intended stationary location. It avoids guessing a route down a river.\n\nTips: carry dry clothing in waterproof packaging, keep navigation and lights accessible, check the weather before the return leg, and stop when one person becomes unusually weak or confused. Do not consume unknown plants or untreated water just because the intended trip was short. The goal is a safe return, not reaching a destination at any cost."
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
      },
      {
        "label": "NPS · Camping safely",
        "url": "https://www.nps.gov/articles/camp-safety-before-the-trip.htm"
      }
    ],
    "sections": [
      {
        "title": "Choose the site before the shelter",
        "body": "Avoid stream channels, dry gullies, unstable slopes, exposed ridges and damaged trees. Check above for **dead branches** and below for drainage. A comfortable-looking flat spot may be a flood path. Prefer an established legal site, sound ground and a location where rescuers could find you."
      },
      {
        "title": "Select shelter equipment",
        "body": "A suitable tent, tarp or emergency bivy provides a more reliable starting point than an unfamiliar improvised structure. A **groundsheet** or insulating pad reduces heat loss to the ground. Use rain protection and **ventilation** appropriate to conditions. Emergency blankets are temporary protection, not a substitute for a stable shelter."
      },
      {
        "title": "Pitching in ordinary conditions",
        "body": "Lay out the shelter clear of sharp objects. Attach manufacturer-supplied supports and guy lines to stable anchors, tension evenly and keep fabric clear of sleeping areas where possible. Arrange the entrance away from prevailing wind while preserving **ventilation** and a safe exit. Recheck anchors as the weather changes."
      },
      {
        "title": "Rain and ground protection",
        "body": "Keep a **groundsheet** within the footprint so it does not collect runoff beneath the shelter. Store **dry clothing** and bedding in protected bags. Avoid digging trenches that damage the area or divert water onto others. Move if water begins accumulating or the site becomes unsafe."
      },
      {
        "title": "Temperature and ventilation",
        "body": "In heat, use shade and airflow rather than sealing yourself inside a hot shelter. In cold or persistent rain, replace wet clothing with dry layers when possible, insulate from the ground and protect from wind. Confusion or worsening coordination after exposure requires urgent assessment. **Never use charcoal**, a stove or a fuel-burning heater inside a tent."
      },
      {
        "title": "When shelter is not enough",
        "body": "A tarp or ordinary tent is not appropriate protection from severe cyclone winds, storm surge, landslides or lightning on an exposed site. Relocate early to a designated safe shelter when severe weather is forecast. Do not attempt repairs in dangerous wind or under unstable trees."
      },
      {
        "title": "Shelter as a system of layers",
        "body": "A shelter is not simply a roof. Think of it as three jobs: keep weather off the person, separate the body from wet or cold ground, and allow safe airflow. A tarp may solve the first job but not the second or third. A waterproof bag protecting spare clothing is another independent layer. If one part fails, the other parts can still help.\n\nFor typical tropical rain, choose breathable clothing, a rain cover, a **groundsheet** and dry storage. A lightweight insulating pad may be valuable even in a warm climate after a long wet night. For more extreme conditions use equipment designed for the expected exposure and seek suitable permanent shelter rather than attempting a makeshift camp."
      },
      {
        "title": "Setting up a basic tarp safely",
        "body": "Practise with your own manufacturer's instructions in a benign campsite. \n\n1. First identify **firm ground** away from **drainage lines**, **dead branches** and unstable slopes.\n2. Lay out the tarp and check wind direction.\n3. Use suitable supplied poles or stable permitted anchors.\n4. Tension the supplied lines evenly and ensure water can run away rather than pooling.\n5. Keep **ventilation** and an **obvious exit**.\n\n1. Place the **groundsheet** entirely beneath the protected area.\n2. Keep bags out of drainage paths and **dry clothing** protected.\n3. Walk around the perimeter to identify loose lines, trip hazards or weak anchors.\n\n Do not attach equipment to unstable trees, damage vegetation or rely on a tarp for protection against **severe storms**. **Reassess after rain** or changing wind."
      },
      {
        "title": "Example: rain entering a campsite",
        "body": "If rain starts flowing under a sleeping area, the problem is not always the tarp. The ground may be acting like the bottom of a shallow bowl, or the **groundsheet** may extend beyond the canopy and collect runoff. Do not attempt to divert a stream or dig a channel that worsens flooding for neighbours. Move to an established safe site if the area is becoming wet or hazardous.\n\nIf gear is soaked, protect the remaining **dry clothing**, seek appropriate shelter and monitor people for cold-related symptoms even in the tropics. Do not use charcoal or a stove inside the tent to dry equipment. Wet clothing, wind and fatigue can combine to create dangerous exposure."
      },
      {
        "title": "Practical mistakes and packing tips",
        "body": "Test the shelter at home or a suitable campsite before relying on it in an emergency. Pack the matching poles, lines and stakes, and learn how to repair minor fabric damage using manufacturer-recommended materials. Store the sleeping equipment separately from wet tarps. Avoid closing every **ventilation** opening because condensation can wet the interior even without a leak.\n\nInspect the site whenever conditions change. Lightning, rising water, landslide risk and severe winds require relocation to an appropriate safe place, not a stronger knot. If a person is becoming confused, unusually drowsy or unable to coordinate movement, seek urgent medical help. Never leave a dependent person alone in a hot enclosed tent."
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
      },
      {
        "label": "CDC · Carbon monoxide safety",
        "url": "https://www.cdc.gov/natural-disasters/psa-toolkit/avoiding-carbon-monoxide-poisoning.html"
      }
    ],
    "sections": [
      {
        "title": "Prepare for interruptions",
        "body": "Keep flashlights, headlamps and spare batteries in known places. Charge power banks and identify which essential equipment needs electricity. Have a non-electric way to receive local announcements. Arrange a backup plan for **medical devices**, refrigeration-dependent medicine and household members who need powered assistive equipment."
      },
      {
        "title": "First actions",
        "body": "Confirm whether the outage is local without approaching damaged equipment. Unplug sensitive nonessential appliances where safe. Keep refrigerator and freezer doors closed. Use battery lights rather than open flames. Monitor official restoration information and avoid assuming a fallen wire is de-energized."
      },
      {
        "title": "Generator and carbon monoxide safety",
        "body": "Operate a fuel-burning generator **outdoors**, at least about six metres (20 feet) from doors, windows and vents, with exhaust directed away from occupied buildings. **Never run it inside a garage**, even with its door open. Use working **carbon monoxide** alarms and manufacturer-approved connections. Do not connect a generator directly to household wiring without a **professionally installed transfer system**."
      },
      {
        "title": "Food and water",
        "body": "An unopened refrigerator generally preserves safe temperatures for about **four hours**; a full freezer about **48 hours** and a half-full freezer about **24 hours**. These are estimates, not guarantees. A thermometer is preferable. Discard perishable food if safe storage cannot be established. Water pumps and treatment systems may fail; follow official water advisories."
      },
      {
        "title": "Medical and heat planning",
        "body": "If a device battery or essential medication supply may run out, contact the provider or emergency services before the situation becomes critical. Ask a pharmacist how to handle medicine stored outside its required temperature range. During dangerous heat, relocate to a cooler safe location if possible. Never leave a person in a parked vehicle to charge a device."
      },
      {
        "title": "Restoration",
        "body": "When power returns, reconnect equipment gradually if local advice permits. Do not energize equipment that has been flooded or damaged; arrange professional inspection. Recharge batteries and replace spoiled food, water and used supplies. Review what was missing and update your plan."
      },
      {
        "title": "Work out what must stay powered",
        "body": "List the actual loads: essential **medical devices**, communications, lighting, refrigeration and any other critical equipment. Record the rated watts and battery capacity where available. Separate essential items from convenience items. A battery reserve is like a water tank: every extra load drains a finite supply, and the apparent capacity does not guarantee all of it can be delivered to a device.\n\nFor a simple example, a 200 watt-hour portable battery powering a 20-watt light has a theoretical ten-hour runtime. Actual usable time is shorter because of conversion losses, device variability and battery limits. Do not use this estimate to decide whether a life-support device is safe; follow the device manufacturer's approved **backup power** and clinician or provider plan."
      },
      {
        "title": "First hour and ongoing routine",
        "body": "1. Note the approximate outage start time.\n2. Check that everyone is safe, locate battery lights, close refrigerator doors and confirm whether emergency equipment has **backup power**.\n3. Contact the utility or relevant authorities from a safe place if necessary.\n4. Unplug sensitive equipment only when this can be done safely.\n\n **Do not touch** electrical installations that are wet, damaged or sparking.\n\nKeep a shared log of restoration notices and battery charge. Prioritize charging the phone used for household contact rather than leaving multiple screens on continuously. Arrange assistance or relocation early if a medical device or safe indoor temperature cannot be maintained. A predicted restoration time may change; do not make safety depend on that estimate."
      },
      {
        "title": "Generator placement and common errors",
        "body": "A generator's exhaust behaves like an invisible contaminant, not like a harmless outdoor smell. Wind can carry gases through openings, so an open garage door does not make indoor operation safe. Locate equipment according to the manufacturer's instructions and the required separation from openings, keep exhaust directed away from occupied areas, and use functioning **carbon monoxide** alarms. Never use a generator in rain or wet conditions contrary to the manufacturer's safety instructions.\n\nDo not improvise a connection that sends power into household wiring or utility lines. Such backfeeding can endanger residents and utility workers. Use approved connections and a professionally installed transfer arrangement when required. If anyone near combustion equipment becomes dizzy, confused or develops headache or nausea, move to fresh air if safe and request emergency assessment."
      },
      {
        "title": "Food, heat and restoration example",
        "body": "A refrigerator loses power during an evening storm. The household records the time, avoids unnecessary opening and plans a safe alternative if the outage extends beyond the recommended window. It uses a suitable thermometer if available and discards unsafe perishables rather than tasting them. It contacts the pharmacist separately about medicine stored outside its required temperature range; food rules do not determine medication safety.\n\nWhen service returns, inspect equipment from a safe position and do not energize **flood-damaged systems**. Recharge backup batteries, replace consumed supplies and review which equipment had insufficient runtime. A second outage or voltage interruption may follow. Maintain a reserve and follow local utility instructions."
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
      },
      {
        "label": "FoodSafety.gov · Disaster food safety",
        "url": "https://www.foodsafety.gov/keep-food-safe/food-safety-in-disaster-or-emergency"
      }
    ],
    "sections": [
      {
        "title": "Plan a usable reserve",
        "body": "Choose familiar **shelf-stable food** that can be eaten with minimal water, fuel and preparation. Include dietary requirements, allergies, infant feeding needs and a manual can opener. Rotate supplies using the **earliest-expiring items** first, and keep food dry, protected from pests and separate from cleaning chemicals."
      },
      {
        "title": "Cooking and hygiene",
        "body": "Wash hands with safe water and soap before preparing food and after using the toilet. Separate raw foods from ready-to-eat items and clean utensils with safe water. Use a **food thermometer** where possible. Do not cook with a fuel-burning appliance in an enclosed living or sleeping area."
      },
      {
        "title": "Power outage thresholds",
        "body": "Keep cold-storage doors closed and track the outage duration. Refrigerated perishables generally require disposal after **four hours** without cooling unless **safe temperatures** can be confirmed. A full unopened freezer may stay cold for about **48 hours**, half-full about 24. Frozen food that still has ice crystals or is at refrigerator temperature may be safe to refreeze; check official food-specific guidance."
      },
      {
        "title": "After flooding",
        "body": "Discard foods touched by **floodwater** unless authorities explicitly describe a safe recovery procedure for the particular intact commercial container. Do not rely on smell, taste or reheating to establish safety. Discard swollen, leaking or badly damaged cans. Protect clean containers from contaminated hands and surfaces."
      },
      {
        "title": "Wild food is not a fallback plan",
        "body": "Do not eat unknown plants, mushrooms or marine organisms based on an app, a single photograph or a supposed universal edibility test. Cooking does not reliably destroy every natural toxin. Prioritize **known safe supplies** and relief distribution. Learn identification with qualified local experts before relying on foraged foods."
      },
      {
        "title": "Distribution and illness",
        "body": "Keep a written count of meals and drinking water and plan resupply before reserves run out. Protect vulnerable people and avoid sharing utensils during gastrointestinal illness. Seek medical help for **severe dehydration**, bloody diarrhoea, persistent vomiting or neurological symptoms after eating."
      },
      {
        "title": "Design a reserve around real meals",
        "body": "Write down the meals household members actually eat. Select commercially packaged shelf-stable items appropriate for their dietary needs and plan combinations that require little water or fuel. For example, a family may pair a sealed ready-to-eat food with shelf-stable crackers and safe drinking water. Check labels for allergens, storage instructions and dietary restrictions. Include a manual opener if cans require one.\n\nA reserve is more useful when it is rotated through daily life. Put newly purchased items behind older unexpired items and mark the earliest use-by dates. Keep the reserve away from flood-prone floors, direct heat, pests and chemicals. Smaller packages may be more practical when refrigeration is unavailable because opened portions cannot always be safely saved."
      },
      {
        "title": "A simple meal and fuel inventory",
        "body": "Imagine three people each needing three planned meals per day. Over three days, that is twenty-seven individual meal portions, plus an appropriate reserve and snacks. This is an inventory example, not a nutrition prescription. Check how much safe water each planned meal requires, whether cooking is needed and what equipment is available. Include special food or infant feeding supplies appropriate to the household.\n\nMake a written list of foods that can be eaten without heating, foods that need only safe hot water and foods that require normal refrigeration. Start with the foods that remain safe to use under the actual conditions, not necessarily the ones you most want to eat. Do not try to preserve perishable items by storing them outdoors in warm weather."
      },
      {
        "title": "Cold chain example and safe decisions",
        "body": "The refrigerator is like an insulated box with a limited cold reserve. Opening the door repeatedly lets that reserve escape. \n\n1. Keep the doors shut and note when power failed.\n2. Use a **food thermometer** when available; **never taste questionable food** to determine safety.\n3. If the food has exceeded safe time and temperature conditions, **discard it**.\n\n Reheating cannot reliably eliminate all hazards from improper storage.\n\nFor a prolonged outage, move food into a properly iced cooler only if you can maintain **safe temperatures**. Follow the food-specific official guidance for frozen items and use a measured temperature rather than relying solely on touch. In tropical heat, food outside temperature control can become unsafe quickly. Make a conservative decision when the storage history is unknown."
      },
      {
        "title": "Practical hygiene and mistakes to avoid",
        "body": "Prepare food on a clean surface with safe water, washed hands and separate utensils for raw and ready-to-eat items. Protect opened items from flies and contaminated surfaces. Never use containers that held chemicals for food storage. If a commercial package is bulging, leaking, damaged or has been in **floodwater**, follow the appropriate disposal guidance rather than trying to salvage its contents.\n\nDo not experiment with unfamiliar mushrooms, plants, shellfish or homemade preservation methods during a disaster. A person who becomes seriously ill will need water, transport and medical attention when those may already be scarce. Seek medical care for severe symptoms and document which food was eaten and when. Food safety is a prevention strategy, not a challenge to consume every remaining item."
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
        "body": "1. Check responsiveness, **normal breathing** and obvious **life-threatening bleeding**.\n2. Ask someone to contact local **emergency services** and retrieve an AED or first-aid kit.\n3. Give a precise location, access instructions, number of casualties and immediate hazards.\n\n If the person is unresponsive and not breathing normally, follow **dispatcher CPR/AED instructions** without delay."
      },
      {
        "title": "Severe external bleeding",
        "body": "Apply **firm continuous direct pressure** with a suitable dressing. If trained and equipped, use a commercial tourniquet for life-threatening limb bleeding as indicated by training. **Do not remove deeply embedded objects**; apply pressure around them and seek **urgent care**. Avoid repeatedly lifting a dressing to inspect the injury while trying to stop bleeding."
      },
      {
        "title": "Recognise deterioration",
        "body": "Pale or clammy skin, increasing weakness, confusion, rapid breathing or reduced responsiveness after injury may indicate serious blood loss or shock. Call for **urgent care**, protect the person from temperature extremes and monitor breathing and responsiveness. Do not give food or drink to a person with **impaired consciousness**."
      },
      {
        "title": "Suspected fractures and head injury",
        "body": "Avoid unnecessary movement of a person with possible neck, spine or major limb injury unless immediate danger or lifesaving care requires it. Support an injured limb in the position found if safe. Do not attempt to straighten a deformity. Worsening headache, repeated vomiting, confusion or loss of consciousness after a head injury requires urgent evaluation."
      },
      {
        "title": "Handover and preparation",
        "body": "Tell responders what happened, when symptoms began, what care was given and known allergies or medicines if available. Record any tourniquet application time. Restock used items and obtain formal hands-on first aid, CPR and AED training. This article does not replace training or cover all procedures, age groups or medical emergencies."
      },
      {
        "title": "Prepare before an emergency",
        "body": "A useful kit is organized by function: protective gloves and barriers, clean dressings, gauze and tape, a suitable emergency blanket, basic wound-care supplies and personal items specified by the household's health plan. Choose equipment you know how to use and inspect packaging and expiry dates. Store it where another person can find it without asking you. Formal first aid, CPR and AED instruction should be practised before a real event.\n\nFirst aid is a bridge to professional treatment, like a temporary support while the actual repair team arrives. The purpose is to protect life and prevent avoidable deterioration, not to diagnose a complex injury or perform procedures beyond your training. In a dangerous scene, professional rescue may be required before first aid can safely begin."
      },
      {
        "title": "A scene-to-handover example",
        "body": "Imagine a person injured by a falling object after a storm. \n\n1. First look for ongoing danger: unstable debris, power lines and moving traffic.\n2. If the location is safe, approach, check responsiveness and **normal breathing**, and ask a bystander to contact **emergency services**.\n3. Assign another person to fetch the first aid kit or AED.\n4. If there is **serious external bleeding**, apply **firm direct pressure** as appropriate and follow dispatcher instructions.\n\nDo not have everyone crowd around the casualty. One person can communicate, one can provide care within training and another can help guide responders to the location. If the patient becomes unresponsive and is not breathing normally, follow the dispatcher and **AED prompts immediately**. **Do not delay lifesaving action** to finish a checklist or take a photograph."
      },
      {
        "title": "Burns, wounds and warning signs",
        "body": "For a thermal burn, stop the burning process only when safe and cool the affected area with clean, cool running water. Avoid ice, grease, toothpaste and other home remedies. Remove jewellery or loose clothing near the area if it is not stuck to the skin. Cover loosely with an appropriate clean dressing and seek urgent advice for large, deep, electrical, chemical or otherwise serious burns. Electrical and chemical incidents can require special procedures; avoid exposure and follow emergency instructions.\n\nFor minor cuts, use clean safe water and an appropriate dressing. Deep wounds, uncontrollable bleeding, embedded objects, major contamination, or worsening pain, redness, fever or swelling require medical evaluation. An injured person may need tetanus assessment. Never assume a small external wound rules out internal injury."
      },
      {
        "title": "Monitoring and communication",
        "body": "Reassess breathing, responsiveness and signs of bleeding while waiting for help. Keep the casualty protected from weather without unnecessarily moving a suspected spinal injury. Do not give food or drink to an unconscious or confused person. Record changes and the time of care, and tell responders which interventions were performed. If you used a tourniquet under training or dispatcher direction, communicate the application time and leave further management to medical professionals.\n\nPractical tip: keep a paper notepad or use a phone note for the incident timeline when another person can safely record it. Give a concise handover including mechanism of injury, observed symptoms, care provided and changes. Do not share patient photographs or sensitive information publicly. This guide is limited to initial response and does not substitute for certified skills training."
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
      },
      {
        "label": "CDC Yellow Book · Heat and cold illness",
        "url": "https://www.cdc.gov/yellow-book/hcp/environmental-hazards-risks/heat-and-cold-illness-in-travelers.html"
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
        "body": "**Altered mental status**, collapse, seizures or severe overheating can indicate **heat stroke**, even if the person is sweating. Contact emergency medical services immediately. Begin active cooling at once while arranging transport: move to shade, remove excess clothing and cool with available water and airflow. Follow dispatcher advice."
      },
      {
        "title": "Avoid dangerous mistakes",
        "body": "**Do not give oral fluid** to a confused or unconscious person. Do not delay cooling while waiting for transport. Do not rely on a fan alone when environmental heat is extreme, or assume the absence of a measured fever rules out **heat stroke**. Keep children and dependent people out of parked vehicles."
      },
      {
        "title": "Recovery and resumption",
        "body": "Do not return immediately to strenuous work after a heat illness. Seek medical evaluation for severe symptoms, repeated episodes or persistent vomiting. Review work-rest arrangements, access to water, buddy checks and transport plans. Adjust the next outing to actual environmental conditions."
      },
      {
        "title": "Why humidity matters",
        "body": "Sweating cools the body when water evaporates from skin. In humid air the evaporation process works less efficiently. Imagine trying to dry a towel in a damp bathroom: even if it is wet, it may not dry quickly. Direct sunlight, heavy clothing and sustained effort can increase the burden. The absence of severe thirst is not proof that a person is coping well.\n\nPlan physically demanding tasks for cooler hours where possible, use shaded rest locations and gradually adapt to heat. Check on companions, particularly those who are older, very young, taking relevant medication or managing chronic illness. Heat risk varies from person to person; do not assume everyone in the same group can maintain the same pace."
      },
      {
        "title": "Recognize the difference and act",
        "body": "**Heat exhaustion** can present with weakness, headache, dizziness, nausea and heavy sweating. \n\n1. Stop the activity, move to a cooler place, loosen excess clothing and begin cooling.\n2. An alert person who can swallow may take appropriate **safe fluids**.\n3. Monitor closely and **seek medical advice** if symptoms persist, worsen or there are important underlying health conditions.\n\n**Heat stroke** is a **medical emergency**, particularly when confusion, collapse or seizures occur in a hot environment. \n\n1. Call emergency help and start **rapid cooling immediately**.\n2. Where safely available and supervised, **cold-water immersion** can be effective, but **protect the airway** and follow dispatcher instructions.\n3. If it is not feasible, use wet skin or clothing, airflow and available cooling materials.\n\n Do not give oral fluids to a person with **impaired consciousness**."
      },
      {
        "title": "Worked example: a midday work group",
        "body": "A person carrying supplies begins stumbling, responds strangely to simple questions and is very hot. Treat this as a possible **heat stroke** rather than ordinary tiredness. Stop work, arrange urgent medical transport, move to shade if safe and begin active cooling. Assign one person to communicate with responders while another observes breathing and responsiveness. **Do not wait to find a thermometer** before acting.\n\nBy contrast, a fully alert person with mild dizziness after exertion should still stop and cool down, and should not be sent back to work merely because a short rest has passed. If there is uncertainty about severity, seek professional assessment. Watch for changes in mental status and worsening symptoms."
      },
      {
        "title": "Planning fluids and rest safely",
        "body": "Bring safe drinking water and arrange resupply before an outing. Regular opportunities to drink and rest are more useful than waiting until the group becomes exhausted. Do not use rigid one-size-fits-all fluid volumes, force excessive drinking or take salt tablets without appropriate advice. People with prescribed fluid or electrolyte restrictions need individualized plans from their medical team.\n\nCheck the route for shaded rest points and an accessible way to leave if someone becomes ill. Carry sun protection, lightweight suitable clothing and a communication device. After a heat-related illness, do not immediately resume strenuous activity; review the cause and follow medical advice. Avoid unventilated vehicles and sleeping spaces during heat emergencies."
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
      },
      {
        "label": "CDC · Floodwater safety",
        "url": "https://www.cdc.gov/floods/safety/floodwater-after-a-disaster-or-emergency-safety.html"
      }
    ],
    "sections": [
      {
        "title": "Plan before rainfall",
        "body": "Know whether the home or access roads are in a low-lying area, beside a river, below a dam or near a drainage channel. Learn the local warning system and a route to **higher ground** that does not require crossing flood-prone bridges. Keep an evacuation bag ready and identify who needs help leaving."
      },
      {
        "title": "Early evacuation",
        "body": "Follow local evacuation directions as soon as they are issued. Rapidly rising water may isolate streets long before it reaches a house. If your usual route is blocked, do not improvise a crossing. Contact local responders and use an approved alternative. Take documents and medicines only if doing so does not delay departure."
      },
      {
        "title": "During a flood",
        "body": "**Never walk, swim or drive through floodwater**. Its depth, current and road condition cannot be reliably judged by sight. If trapped in a building, move to a higher level and call for rescue; avoid a closed attic where you could become trapped. Go onto the roof only if necessary and signal for help."
      },
      {
        "title": "Hidden hazards",
        "body": "Treat fallen cables, submerged outlets and damaged electrical installations as dangerous. Floodwater may contain sewage, chemicals, sharp debris or animals. Cover existing wounds and avoid unnecessary contact. Do not enter unstable buildings or move debris that may conceal **energized equipment**."
      },
      {
        "title": "Clean-up and illness",
        "body": "Use safe drinking water and discard contaminated food. Wear protective equipment when cleaning, keep children away from contaminated materials and follow local public health guidance. If a wound was exposed to floodwater, clean it with safe water and obtain medical advice. Fever or serious illness after exposure needs prompt medical care."
      },
      {
        "title": "After water recedes",
        "body": "Wait until authorities declare access safe. Check for foundation damage, displaced utilities and further rainfall risk from a safe position. Arrange professional inspection of flooded electrical systems. Keep receipts and photographs if safe, and update the household plan based on what happened."
      },
      {
        "title": "Read the landscape and plan a route",
        "body": "A flood can cover an access road before it reaches the front door. A household's safe exit may depend on a low bridge, roadside canal or river crossing. Identify those choke points while conditions are normal and ask local officials which routes and centres are appropriate. Plan to leave before they become unsafe. Do not treat a remembered road depth from a previous storm as a reliable forecast.\n\nThink of evacuation as leaving a building before the only stairwell fills with smoke: the route matters as much as the starting room. Flooding can develop upstream and travel into an area where rainfall is lighter. Use current **official warnings** and local observations from safe positions, without approaching water to measure it."
      },
      {
        "title": "Early departure and trapped-person actions",
        "body": "1. When authorities advise evacuation, account for people.\n2. Take essential medicines and portable supplies if ready.\n3. Use the **designated safe route**.\n4. Tell a contact your intended destination.\n\n Do not wait for property damage before leaving, and do not attempt a flooded road or footpath. A familiar vehicle can lose control or become stranded in water of uncertain depth and current.\n\nIf already trapped, contact emergency responders, report your **exact location** and any injuries, and move to a **higher safe part** of the building when possible. Avoid a **sealed attic without an exit**. If the building itself is unstable or fire or electrical danger is present, follow emergency instructions. **Do not enter floodwater** to retrieve possessions."
      },
      {
        "title": "Example: a blocked bridge",
        "body": "During heavy rainfall a household approaches a bridge on the usual route and sees water covering the deck. It should turn away from the hazard and use a confirmed safe alternative or contact authorities for help. Do not follow another vehicle simply because it crossed a moment earlier; the road surface or current may have changed. Do not walk ahead to test the depth.\n\nIf no safe route is available, communicate the location and number of people needing assistance. Preserve battery and stay in a safe accessible location while awaiting instructions. The right outcome is reaching safety, not completing the route originally chosen. An evacuation plan needs alternatives for precisely this reason."
      },
      {
        "title": "Clean-up and long-term recovery",
        "body": "Floodwater may contain sewage, chemicals and hidden sharp objects. Keep children away from contaminated rooms and materials. Wear suitable protective gear for authorized clean-up, wash exposed skin with safe water and obtain health advice for contaminated wounds. Discard affected food according to official guidance. If mold or structural damage is extensive, seek **qualified assessment** rather than attempting all repairs alone.\n\nNever operate a wet electrical panel or enter an unstable structure to rescue belongings. Photograph damage from a safe position only and document expenses and contacts. Check local advice about drinking water and waste disposal. In areas exposed to leptospirosis or other flood-related infections, seek **prompt medical advice** if fever or other symptoms develop following exposure."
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
        "body": "Wash hands with **soap and safe water**, rubbing all surfaces for **at least 20 seconds** before rinsing. Prioritize after toilet use, diaper changes, handling waste and before food preparation or eating. If soap and clean water are unavailable, use an alcohol-based sanitizer containing **at least 60% alcohol** when hands are not **visibly dirty**."
      },
      {
        "title": "Toilet disruptions",
        "body": "Use functioning **designated toilets** or emergency facilities provided by authorities. If sewer service is compromised, follow municipal instructions before flushing. Keep human waste away from drinking water, kitchens and play areas. Provide hand-cleaning supplies at the toilet and arrange disposal through approved local systems."
      },
      {
        "title": "Personal care and wounds",
        "body": "Use water declared safe for the intended purpose. Avoid exposing open wounds to floodwater or contaminated coastal water. Keep wounds covered, change dirty dressings and seek advice for worsening redness, swelling, pain or fever. Provide privacy and safe disposal for menstrual and diaper supplies."
      },
      {
        "title": "Cleaning and chemicals",
        "body": "Remove visible dirt with soap and suitable water before disinfecting surfaces according to the product label. Keep chemicals in their original labelled containers. **Never mix bleach** with ammonia, acids or other cleaners. Ventilate the space and keep children away from chemicals and contaminated materials."
      },
      {
        "title": "Prevent spread in shared shelters",
        "body": "**Report clusters** of diarrhoea, vomiting or fever to shelter personnel. Separate sick individuals when advised and clean shared high-touch surfaces appropriately. Avoid preparing food for others while ill. Support access for people who cannot independently reach toilets or wash facilities."
      },
      {
        "title": "Design a temporary handwashing station",
        "body": "Choose a clean, stable water container with a tap or other controlled outlet, soap and a way to collect or safely drain wastewater. Place the station near the toilet or food preparation area as appropriate, keeping dirty runoff away from stored drinking water. Use a separate clean towel or other hygienic drying method. Do not share a bowl of standing dirty water for repeated handwashing.\n\nThink of contamination as invisible paint: a person can carry it from a toilet handle to a cooking utensil without seeing anything change. A convenient handwashing station interrupts that transfer. The station should be easy for children and people with mobility limitations to use, and someone should be responsible for refilling it and keeping the surroundings clean."
      },
      {
        "title": "Handwashing sequence and supplies",
        "body": "1. Wet hands using safe water.\n2. Apply soap.\n3. Rub palms, backs of hands, between fingers, fingertips and thumbs for **at least twenty seconds**.\n4. Rinse and dry hygienically.\n\n Prioritize after using the toilet, assisting someone with toileting, handling waste and before preparing or eating food. When hands are **visibly dirty**, use **soap and water** rather than assuming sanitizer will remove the dirt.\n\nIf soap and water are temporarily unavailable, use appropriate alcohol-based sanitizer on hands that are not visibly dirty, following the label. Keep sanitizer away from flames and out of children's unsupervised reach. Replace soap and water before the station runs out rather than after an entire group has lost access."
      },
      {
        "title": "Manage waste without contaminating water",
        "body": "Use **designated toilets** and **approved waste disposal** arrangements. Keep clean water containers closed, utensils separated and rubbish collected away from cooking and sleeping areas. If sewer systems are damaged, ask authorities before flushing or using affected facilities. Avoid improvised waste disposal near wells, drainage channels or places where people collect water.\n\nFor diapering or menstrual care, provide privacy, handwashing access, clean supplies and approved disposal containers. Clean surfaces according to appropriate public health guidance. Avoid reusing containers that held waste for food or drinking water. If a household member has vomiting or diarrhoea, prevent contamination of shared food preparation and seek advice if illness is severe."
      },
      {
        "title": "Example: a crowded evacuation centre",
        "body": "A shared shelter has one handwashing station and several families. A designated helper checks its supplies, reports leaks or blocked drains and keeps the clean-water reserve separate from waste. Families know which toilets to use and where rubbish belongs. People with symptoms notify shelter staff instead of quietly preparing shared meals. These small routine actions make the space safer for everyone.\n\nDo not mix cleaning products, including bleach with acids or ammonia. Product labels matter because concentrations and intended surfaces differ. Ventilate areas where approved chemicals are used, protect children and avoid applying household disinfectants to skin. Seek medical advice for serious illness or persistent signs of wound infection."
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
        "body": "Keep local emergency numbers, barangay and municipal disaster contacts, household contacts and an **out-of-area contact** on paper as well as on the phone. Agree on a meeting place outside the home and another outside the neighbourhood. Confirm the plan with schools, workplaces and caregivers."
      },
      {
        "title": "Send useful distress information",
        "body": "Report the nature of the emergency, **exact location** or last known landmark, **number of people**, injuries, immediate dangers and **callback details**. Provide coordinates with their accuracy when available. State whether you are staying put or evacuating and update responders if the plan changes."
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
        "body": "Listen to **official broadcasts** on an available battery radio. Use radio transmitters only according to local regulations, licensing and assigned emergency procedures. A whistle, light or high-visibility cloth may help rescuers find a safe stationary group. Avoid signaling from unstable roofs, cliffs or floodwater."
      },
      {
        "title": "Information reliability",
        "body": "Distinguish an official alert from a forwarded message. Record the **issuing agency**, location and time. Do not circulate unverified rescue requests as confirmed facts or post private information unnecessarily. When connectivity returns, notify contacts that you are safe and close outstanding rescue requests."
      },
      {
        "title": "Build an offline contact sheet",
        "body": "Write down local emergency contacts verified for your municipality, the barangay disaster office, household members, care providers and an agreed **out-of-area contact**. Include meeting places and safe destination details. Store a copy in the go-bag and give appropriate copies to household members. Update the sheet after moves or changes in service providers. Do not rely on a single phone that may lose power or be damaged.\n\nThink of the contact plan as a network with backup routes. If everyone calls one person who is inside the affected area, the whole plan may fail when local service goes down. An agreed contact outside the affected area can help relay safe status updates, but only if household members know the contact details and what to report."
      },
      {
        "title": "A distress message that responders can use",
        "body": "1. State what happened.\n2. Report where you are, with a recognizable landmark and **coordinates with stated accuracy** if available.\n3. Report how many people are involved.\n4. Describe injuries or **immediate hazards**.\n5. Explain how responders can reach you and the intended plan to stay or move.\n\n Avoid uncertain claims presented as confirmed facts. If you cannot provide an exact address, explain what you know and what you do not.\n\nExample: a fictional hiking group reports that three people are at the signed trail junction, one has an injured ankle, all are staying away from rising water, and the reporting phone has limited battery. This is much more useful than a message saying only help us, because it gives responders a location, **number of people**, hazard and plan."
      },
      {
        "title": "Battery and communication schedule",
        "body": "Keep the **primary communication device** available for urgent calls. Reduce nonessential screen time, turn off unnecessary features if they do not affect emergency communication and use charged power banks with suitable cables. Agree on reasonable check-in times where appropriate, and record whether messages were sent, received or **acknowledged**. A sent icon is not always proof someone read the message.\n\nIf ordinary calls fail, try appropriate available emergency channels and keep information concise. Listen to official broadcast updates using a battery radio. Radio transmission must comply with applicable licensing and emergency procedures. Do not use distress channels for nonurgent chatter or attempt unsafe travel to get a stronger signal."
      },
      {
        "title": "Verify and close the loop",
        "body": "For an evacuation notice, check the **issuing agency**, location, **timestamp** and whether the message is still current. An old screenshot may be accurate for a previous event but dangerous if applied now. Share confirmed information and label uncertainty. Do not publish a vulnerable person's private medical details or home address in a public group unless necessary and appropriately authorized.\n\nOnce safe, inform the agreed contact and relevant responders of the changed situation. If a rescue request is no longer needed, notify the relevant service directly where possible. A well-managed communication plan avoids sending people toward a location after the group has already moved. Review failed contacts, dead batteries and confusing messages after the incident."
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
        "body": "Fuel-burning stoves, grills and charcoal produce dangerous gases. **Never use them inside tents**, enclosed rooms or other poorly ventilated spaces. **Carbon monoxide** cannot be reliably detected by smell. Headache, dizziness or confusion near fuel-burning equipment requires fresh air and emergency assessment."
      },
      {
        "title": "Extinguish before departure",
        "body": "Douse campfire embers thoroughly with water, stir the remaining material and add more water until **no heat remains**. Check the entire fire area, not merely visible flames. **Do not bury hot coals** and assume they are safe. **Never leave an active fire unattended** or go to sleep while it is burning."
      },
      {
        "title": "If fire escapes control",
        "body": "**Move people to safety**, warn others and contact local emergency services. Do not attempt to fight a spreading vegetation fire or an unsafe building fire. Follow evacuation directions and avoid smoke. For a burn or suspected inhalation injury, seek appropriate medical help."
      },
      {
        "title": "Decide whether to use fire at all",
        "body": "The safest fire is often the one you do not need. Dry clothing, an insulating layer, a suitable sleeping pad and commercially prepared food can reduce dependence on a flame. Check current **fire restrictions**, the weather and site rules before considering a campfire. If a safe permitted site and reliable extinguishing water are not available, choose a non-fire alternative.\n\nThink of flame as a tool with an ongoing cost: someone must supervise it, protect surrounding material, maintain safe separation and extinguish it completely. A group that is exhausted, distracted or preparing to sleep may not be able to do those tasks safely. **Never light a fire** merely to imitate a survival demonstration."
      },
      {
        "title": "Safe cooking and heat management",
        "body": "Use an approved outdoor cooking appliance according to its instructions where permitted. Place it on stable ground and maintain clear space from tents, dry vegetation, loose clothing and fuel. Keep children supervised and a safe escape path available. Inspect the appliance before use and stop if it leaks, is damaged or behaves unexpectedly. Do not improvise connections or use an unsuitable fuel.\n\nKeep cooking and sleeping areas separate. If a flame is permitted, assign an adult who will remain with it until it is fully extinguished. Avoid adding fuel to hot equipment, never use flammable liquids to accelerate a campfire, and stop when wind or surrounding conditions become unsafe."
      },
      {
        "title": "An extinguishing routine",
        "body": "For a permitted ordinary campfire, finish cooking before departure time so there is enough time to put it out. \n\n1. Use water to extinguish embers.\n2. Stir the material and repeat until **no heat remains**.\n3. Check the perimeter and remaining fuel without touching hot material.\n\n **Do not bury hot coals** or leave because the flames have disappeared. Follow site-specific rules for disposal of cold ash.\n\nIf a fire spreads or cannot safely be controlled, move people away and notify local emergency services. Do not fight a spreading wildfire or enter smoke-filled structures. **Do not attempt to extinguish an electrical or fuel fire with water**; use appropriate emergency procedures and trained assistance. Keep evacuation routes unobstructed."
      },
      {
        "title": "Example: cold rain and a tent",
        "body": "A group is wet after a rainy hike and wants to bring a charcoal grill into the tent. This can expose everyone to **carbon monoxide** and fire. Instead, change into protected dry clothing where available, insulate from the ground and seek suitable shelter. Cook only in a **safe outdoor location** if conditions and equipment permit. A person with serious exposure symptoms needs medical assessment, not an improvised heater.\n\nCarbon monoxide is colorless and odorless. Opening a small tent vent does not make fuel combustion inside safe. A smoke alarm alone is not a substitute for a carbon monoxide alarm in an appropriate building. If someone becomes dizzy or confused near a combustion source, get to fresh air safely and seek emergency help."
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
      },
      {
        "label": "CDC · Radiation emergency actions",
        "url": "https://www.cdc.gov/radiation-emergencies/response/"
      }
    ],
    "sections": [
      {
        "title": "Immediate protection",
        "body": "If a nuclear or radiological emergency is announced, seek the nearest suitable **substantial building** when safe. Do not delay entry to collect possessions or travel a long distance. If there is an immediate blast, protect yourself from flying debris and enter safe shelter once movement is possible."
      },
      {
        "title": "Select a sheltered location",
        "body": "Prefer a basement or **central interior area** of a **substantial building** away from exterior walls and windows where feasible. Keep the group together. Do not enter a building that is structurally unsafe, burning or otherwise presents immediate danger. Follow local emergency advice."
      },
      {
        "title": "Reduce outside contamination",
        "body": "If you may have been exposed to fallout, remove the **outer layer** of clothing carefully, keep it away from other people and pets, and wash exposed skin gently when safe water is available. Avoid aggressive scrubbing. Follow **official instructions** for handling contaminated items and for people who need help decontaminating."
      },
      {
        "title": "Stay informed",
        "body": "Use available radio or official channels to receive instructions. **Do not leave shelter** solely because an online message claims the area is clear. The appropriate duration depends on local conditions and official measurements. Evacuate if instructed or when the building poses an **immediate life-threatening hazard**."
      },
      {
        "title": "Food, water and medicines",
        "body": "Prefer sealed supplies that were protected indoors. Do not assume boiling or household filtering removes **radioactive contamination**. Follow public health instructions regarding water and food. **Do not take potassium iodide** or other medicines unless appropriate authorities or a clinician specifically advise it."
      },
      {
        "title": "Medical help and recovery",
        "body": "Seek **urgent care** for serious trauma, breathing problems or other life-threatening conditions and follow emergency dispatch instructions. Record possible exposure information for responders. Follow official decontamination, shelter and return guidance; this civilian overview is not a substitute for specialist radiation assessment."
      },
      {
        "title": "Understand exposure and contamination",
        "body": "Exposure means radiation reaches a person; contamination means radioactive material is present on or in something. Imagine sunlight reaching your skin versus dust sticking to a jacket: the analogy is imperfect, but it helps distinguish being exposed from carrying material that may be spread. Neither can be reliably assessed by smell, taste or appearance. Radiation measurement and incident-specific advice require competent authorities.\n\nSheltering reduces potential exposure and contact with material outdoors. Do not use a historical fallout sign, household detector or informal online map as proof of present safety. Follow current **official instructions** and use the nearest suitable building rather than spending additional time outside searching for an ideal one."
      },
      {
        "title": "Practical shelter sequence",
        "body": "1. Enter a suitable **substantial building** as soon as safe.\n2. Move **away from windows** and exterior walls toward the best available interior protection.\n3. Close doors and windows and follow **official instructions** about ventilation when appropriate and safe.\n4. Keep an emergency radio and phone available, and account for household members without sending someone back outdoors to collect possessions.\n\nIf someone may have radioactive material on clothing, carefully remove the **outer layer** when feasible, avoid shaking it, isolate it in a bag away from people and pets, and gently wash exposed skin with safe water. Follow official decontamination guidance. **Do not scrub aggressively** or use household chemicals on skin. Immediate life-threatening medical needs remain urgent."
      },
      {
        "title": "A household decision example",
        "body": "An emergency announcement instructs residents to shelter. One family member is at a shop and wants to drive home. The safer initial action generally is to enter a suitable nearby building and contact the household from inside when possible. Reuniting immediately can increase exposure if it requires unnecessary travel through the affected area. Follow the specific instructions for the incident and location.\n\nUse protected food, safe water and prescribed medication as directed. **Do not take potassium iodide** without the relevant authority or medical advice; it has a limited specific purpose and does not protect against all radiation or radioactive material. Boiling water does not remove **radioactive contamination**. Listen for instructions about supplies and medical screening."
      },
      {
        "title": "Common mistakes and recovery",
        "body": "Do not interpret a quiet street, absence of visible smoke or a neighbour's decision to leave as proof that the emergency is over. Avoid unnecessary outdoor trips, unverified evacuation routes and sharing rumors. A serious structural, fire or medical danger may require leaving or seeking **urgent care**; contact responders and follow their instructions rather than staying in an immediately dangerous place.\n\nAuthorities may issue different instructions to different areas based on measurements. Record the location, time and relevant exposure circumstances if requested, and follow authorized screening, food and water advice. Do not attempt to conduct independent cleanup of suspected radioactive material. This is a civilian protection guide, not a radiation measurement or remediation manual."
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
        "body": "**Do not touch, move, kick, collect, open or interfere** with the object. Do not approach for a closer photograph. Keep other people away without approaching the hazard. If you suspect an area is contaminated, avoid further movement into unknown ground and seek instructions from **trained authorities**."
      },
      {
        "title": "Report from safety",
        "body": "When in a safe location, contact police, local emergency authorities or recognised humanitarian clearance teams. Describe the general location and nearby landmarks from memory. **Do not return** to the hazard to obtain additional details or place a marker beside it."
      },
      {
        "title": "Children and community safety",
        "body": "Teach children not to pick up unfamiliar objects in former conflict or military areas. Adults should model avoidance rather than demonstrating how an object works. Respect barriers, warning signs and restrictions even if other people appear to cross them."
      },
      {
        "title": "Injury or suspected contamination",
        "body": "**Do not rush into** a suspected contaminated area to retrieve an injured person; additional casualties can result. Contact emergency and qualified clearance personnel and follow their instructions. This article provides risk awareness only, not identification, handling, clearance or disposal procedures."
      },
      {
        "title": "Why appearances are misleading",
        "body": "A suspicious object can remain hazardous even when it looks old, rusted or incomplete. A photograph or a person's guess does not establish safety. Treat the decision like noticing a damaged live electrical cable: the important question is not whether you can identify its exact type, but how to avoid exposure and obtain competent help. Do not try to establish a safe distance by experiment.\n\nBe especially cautious in places authorities identify as affected by conflict or military activity. Use established permitted routes and obey closure notices and warning markers. Do not collect souvenirs from these areas. Avoid spreading pictures with confident claims that an object is harmless."
      },
      {
        "title": "A safe civilian reporting sequence",
        "body": "1. If you notice something suspicious, **do not approach or touch it**.\n2. Warn people nearby from a **safe position** and avoid moving further into an area of **suspected contamination**.\n3. **From safety**, contact the appropriate authorities or **recognized clearance organization**.\n4. Describe the general location and familiar landmarks you already know, without going back for measurements or photographs.\n\nFollow instructions from **trained authorities** about any movement or restriction. Keep the public from entering the suspected area without approaching the object yourself. Do not attempt to move it away from a road, place a marker beside it, dismantle it or otherwise interfere. **Clearance is a specialist responsibility**."
      },
      {
        "title": "Example: children find an unfamiliar object",
        "body": "A child tells an adult there is an unusual object near an area with a history of conflict. The adult should instruct the child to stay away, alert other people without approaching the location, and contact appropriate local authorities **from safety**. Do not ask the child to retrieve it, demonstrate what it does or lead someone back into a suspected area to confirm the report.\n\nIf someone has been injured in suspected contaminated ground, **do not rush into** the area. Request emergency and trained clearance assistance and follow their directions. A well-intentioned rescue attempt can expose additional people. Share clear information with responders and protect the dignity and privacy of those affected."
      },
      {
        "title": "Community preparedness and follow-up",
        "body": "Teach a simple consistent message: avoid suspicious objects, respect restrictions and tell a trusted adult or authorities **from safety**. Use official risk education materials appropriate for the community and age group. Do not use real suspicious objects as teaching props. Discuss which authorities to contact and make that information accessible offline.\n\nAfter reporting, **do not return** to check whether the object has been removed. Wait for competent authorities to communicate that restrictions have changed. If a warning sign has been damaged, report it from safety instead of replacing it yourself. The objective is prevention and safe reporting, never civilian investigation or handling."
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
        "body": "This is a **fictional scenario** inspired by a historical CDC preparedness campaign; it **does not describe a real zombie disease**. The useful lesson is how to organise a household under disrupted services, uncertainty and delayed resupply."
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
      },
      {
        "title": "Make the exercise useful, not frightening",
        "body": "Choose an ordinary realistic service disruption as the basis of the fictional story. For example, assume electricity is unavailable, shops have closed and the usual route is blocked. Everyone involved should understand that the scenario is imaginary. Avoid simulated violence, frightening children or unsafe experiments. The exercise should measure household readiness rather than performance in a dramatic story.\n\nThink of it as a fire drill without the actual fire. You want to learn whether the plan works before the emergency, not reproduce its hazards. Give participants a written scenario, a few constraints and a clear endpoint. Provide an alternative way to participate for anyone uncomfortable with the fictional framing."
      },
      {
        "title": "Run a tabletop exercise",
        "body": "1. List the people, essential medicines, available water, transport and communication equipment.\n2. Identify two plausible safe destinations and what official instructions would be needed.\n3. Give the group a complication, such as a dead battery or closed store.\n4. Agree on **safe alternatives** and responsibilities.\n5. Record what was missing and assign a **corrective action**.\n\nFor example, the primary phone is assumed to be unavailable. Ask the group to find the written contact sheet, identify the backup communication device and formulate a concise status message. **Do not actually disable** access to emergency communication. Check the answer against the **household plan** and revise the document if instructions were unclear."
      },
      {
        "title": "Measure readiness and review",
        "body": "Use a few observable questions: Can each person find the go-bag? Are the water and food reserves usable? Do people know the confirmed meeting place? Is the plan appropriate for children, older adults, disabled relatives and pets? Are essential medicines and medical device backup arrangements documented? The goal is to identify gaps, not give a household a competitive survival score.\n\nRecord the issue, the person responsible and a realistic **corrective action**. For instance, if the only flashlight requires unavailable batteries, replace the batteries and test the light. If a planned destination is not accessible to a wheelchair user, confirm a better arrangement with relevant authorities. Repeat safe practice after making changes."
      },
      {
        "title": "Transfer the exercise to real hazards",
        "body": "Compare the fictional complications to **actual local risks**: typhoons may interrupt communications and road access, earthquakes may damage structures, and blackouts may affect refrigeration and medical equipment. In a real emergency, the relevant **official hazard guidance** overrides the **imaginary scenario**. Do not describe the fictional premise as an actual disease or public warning.\n\nKeep the final **household plan** short enough to use under pressure, with detailed backup information available separately. Review it after actual emergencies and whenever household circumstances change. The success of the exercise is a safer, more practical routine in real life, not accumulating specialized equipment or inventing dangerous challenges."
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
