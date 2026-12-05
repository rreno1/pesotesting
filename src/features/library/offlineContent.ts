// Original concise field summaries, not copies of publishers' manuals.
// Source URLs are retained on each reference. Use formal training for high-risk tasks.
export const offlineContent:Record<string,string[]> = {
'Wilderness Survival':[
'Before travel: leave a route, expected return time and emergency contacts with a trusted person. Carry water, appropriate clothing, first aid, a light, a map and a means of signaling.',
'If lost: stop moving aimlessly; assess immediate dangers, conserve energy and decide whether staying in a safe visible location is more sensible than attempting a route. Contact rescuers if possible.',
'Prioritize shelter from weather, safe drinking water and rescue signals. Do not consume unfamiliar plants or untreated water. Practice these skills with qualified instructors before a trip.'
],
'Emergency Preparedness':[
'Make a household emergency plan. Identify evacuation routes, meeting points, people who need assistance and a contact outside the affected area. Practice the plan.',
'Prepare water, food, essential medications, first-aid supplies, lighting, a radio, charged power banks, documents and cash. Check expiration dates and replace supplies regularly.',
'Follow barangay, municipal and national emergency instructions. Evacuate early when instructed; do not enter unsafe areas to retrieve belongings.'
],
'Camping':[
'Choose a legal, stable campsite away from flood channels, unstable slopes and falling branches. Check the weather before departure.',
'Use appropriate shelter and clothing. Keep drinking water separate from waste, wash hands and protect food from contamination and wildlife.',
'Keep cooking equipment outdoors and away from tents. Follow fire restrictions and leave the site clean. Carry a first-aid kit and know your route out.'
],
'Orienteering':[
'Use a map at a scale appropriate to your trip. Identify north, the map legend, terrain features and major paths. Check your starting position against recognizable landmarks.',
'Plan a route with checkpoints and alternatives. Compare the terrain to your map regularly; do not continue blindly when observations disagree.',
'A GPS receiver can help, but bring a paper map and compass as a backup. Practice navigation in a familiar area before relying on it in remote terrain.'
],
'Earthquake Preparedness':[
'Before an earthquake: secure heavy furniture, identify sturdy cover and plan how household members will reunite.',
'When shaking starts, lower yourself, protect your head and neck under sturdy cover if available, and hold on until shaking stops. Avoid windows and falling objects.',
'After the shaking, move to safety when safe to do so. Expect aftershocks; follow PHIVOLCS and local authorities. If near the coast and shaking is strong or prolonged, follow tsunami evacuation guidance and move away from the coast when safe.'
],
'Tropical Cyclones':[
'Prepare before landfall: secure loose outdoor objects, charge communication devices, protect documents and prepare an emergency kit.',
'Follow PAGASA and local disaster officials. Low coastal areas may be exposed to storm surge; evacuate early to the designated safe place when instructed.',
'Stay away from floodwater, damaged power lines and unstable structures. Do not assume a brief calm means the cyclone has passed. Do not use a static map or elevation reading alone to decide whether a route is safe.'
],
'Explosive Remnants of War':[
'Unexploded ordnance can remain dangerous long after fighting ends. Do not touch, move, collect or attempt to dismantle suspicious objects.',
'Stay away and warn others without approaching the object. Report the location from a safe distance to local authorities or trained humanitarian clearance teams.',
'Use established safe routes and obey warning markers, restrictions and evacuation instructions. This is civilian safety information, not ordnance identification or clearance training.'
],
'Preparedness 101: Zombie Pandemic':[
'This is a fictional preparedness exercise, not a claim that zombies exist.',
'Use the scenario to practice a household communication plan, meeting point, evacuation routes and emergency supply checks.',
'Adapt the exercise to real hazards such as storms, earthquakes, disrupted utilities and disease outbreaks. Follow public health and disaster-management advice during real emergencies.'
],
'Power Outages':[
'Keep flashlights, spare batteries, a charged phone and backup power for essential equipment. Plan ahead for medicines or devices that require electricity.',
'Keep refrigerator and freezer doors closed as much as possible. Discard food when safe storage cannot be established; do not taste food to test its safety.',
'Never use fuel-burning generators, grills or stoves inside a home, garage or enclosed space. Avoid damaged electrical equipment and downed wires.'
],
'Nuclear Explosion':[
'If a nuclear emergency occurs, seek shelter inside a substantial building as soon as it is safe to do so. Move away from windows toward a basement or interior area when available.',
'Stay sheltered and monitor official emergency instructions using a radio or available communication channels. Leave only when authorities advise or remaining poses an immediate danger.',
'Do not assume that distance, an ordinary map or an app can determine fallout safety. Follow official radiation and evacuation guidance.'
],
'International First Aid Guidelines 2025':[
'Check that the scene is safe before approaching. Call emergency services or arrange evacuation when serious injury or illness is suspected.',
'Check responsiveness and breathing. Follow emergency-dispatch instructions and use first-aid measures within your training. For serious bleeding, seek urgent help and apply firm direct pressure with an appropriate dressing when safe.',
'Keep the person under observation and protect them from the environment. This short note is not a complete resuscitation or treatment protocol; obtain practical first-aid training and use the original guidelines for detailed instruction.'
],
'First Aid Merit Badge':[
'Maintain a first-aid kit and know the location of medical assistance along planned routes. Review allergies, medications and individual needs with appropriate consent.',
'Learn scene safety, assessment, calling for help and basic care through hands-on training. Do not attempt unfamiliar procedures beyond your ability.',
'Inspect the kit regularly and replace used, damaged or expired supplies. Practice how to summon help when mobile coverage is unavailable.'
],
'Plants of the World Online':[
'Scientific names help distinguish plants that share a common name. Record the name, location, visible characteristics and source of identification.',
'Compare multiple features and reliable botanical references. Plant appearance changes with growth stage and season; a photograph or common name alone may be insufficient.',
'Do not eat, brew or apply an unidentified plant. This database describes taxonomy and distribution; it does not establish that an individual specimen is safe to consume.'
],
'Agricultural Training Institute':[
'For a household garden, choose crops suited to local climate, available water and soil. Begin with a manageable area and record planting dates.',
'Use safe irrigation water, good drainage and appropriate pest-management guidance. Avoid applying unknown chemicals or using unverified treatment recipes.',
'Seek local agricultural extension advice for crop-specific varieties, disease identification, fertilizer use and planting schedules.'
],
'Poison Control':[
'Keep hazardous substances in their labeled original containers away from food and children. Do not mix chemicals unless explicitly directed by the label.',
'If poisoning is suspected, seek local emergency or poison-information help. Keep the product label or identifying information available for responders when safe.',
'Do not induce vomiting or use improvised antidotes unless instructed by a qualified medical professional. The linked Poison Control service is US-based; use the appropriate local service elsewhere.'
],
'Practical Action':[
'Define the problem and constraints before designing a repair or technology. Consider available materials, maintenance, safety, energy and water requirements.',
'Use simple, maintainable solutions and test prototypes in safe conditions. Document parts and inspect for wear or failure.',
'Do not improvise repairs to energized equipment, pressure vessels, structural supports or other high-risk systems; use qualified help.'
],
'Engineering Merit Badge':[
'Identify requirements, hazards and constraints; sketch alternatives before selecting a design. Record measurements and units.',
'Build and test a small prototype, compare its behavior to requirements, and revise the design when needed.',
'Use appropriate tools and protective equipment. Keep hazardous systems isolated and seek competent supervision for work beyond your training.'
]};
export function contentFor(title:string){return offlineContent[title]??[]}
