import {coreEntries, mech} from '../shared';
import type {Entry} from '../../catalog';
const articles: Entry[] = [
  {
    "id": "concrete-slump-cone",
    "title": "What a concrete slump cone can and cannot measure",
    "scientific": "Fresh concrete measurement",
    "category": "Engineering",
    "group": "Fresh concrete measurement",
    "aliases": [
      "concrete slump cone"
    ],
    "summary": "A cone test is about how fresh concrete moves, not the strength of the finished structure.",
    "classification": "Engineering · Fresh concrete measurement",
    "safety": "Educational reference.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "What the example shows",
        "body": "The metal form in the photo is tall and tapered rather than a straight-sided strength cylinder. A slump result records the vertical difference between the original molded height and the settled mass. It is a comparison of consistency before the material hardens."
      },
      {
        "title": "How to read the evidence",
        "body": "Slump does not prove compressive strength, durability or field acceptance on its own. The required test, acceptance conditions and consequences belong to the project specifications and qualified testing process."
      }
    ],
    "facts": [
      "Fresh consistency is different from cured strength.",
      "The form defines a repeatable starting geometry.",
      "The source photo shows equipment, not a reported result."
    ],
    "sources": [
      {
        "label": "Primary reference · Fresh concrete measurement",
        "url": "https://dot.ca.gov/programs/construction/construction-manual/section-6-3-field-tests"
      },
      {
        "label": "Original photograph and credits",
        "url": "https://commons.wikimedia.org/wiki/File:Cono_de_Abrams_01.jpg"
      }
    ],
    "photo": null,
    "related": [
      "compression-cylinders",
      "miri-cryocooler-hardware"
    ]
  },
  {
    "id": "compression-cylinders",
    "title": "Why a concrete compression cylinder sits between flat plates",
    "scientific": "Hardened concrete measurement",
    "category": "Engineering",
    "group": "Hardened concrete measurement",
    "aliases": [
      "compression cylinders"
    ],
    "summary": "Laboratory loads on a known specimen are used to measure resistance after curing.",
    "classification": "Engineering · Hardened concrete measurement",
    "safety": "Educational reference.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "What the example shows",
        "body": "The photograph places a straight-sided test cylinder between machine platens. The instrument records a force, while the cross-sectional area relates that force to a stress. The cylinder is a prepared specimen rather than an entire concrete member in a building."
      },
      {
        "title": "How to read the evidence",
        "body": "The color or appearance of the cylinder cannot establish a measured strength. Curing, sampling, machine alignment, testing and acceptance criteria all affect interpretation. This is a recognition example, not a construction or machine-use procedure."
      }
    ],
    "facts": [
      "A platen is the flat part of a test machine that bears on the specimen.",
      "Compression resistance comes from a load measurement, not a photograph.",
      "An individual cylinder is not a test of an entire structure."
    ],
    "sources": [
      {
        "label": "Primary reference · Hardened concrete measurement",
        "url": "https://rosap.ntl.bts.gov/view/dot/35771"
      },
      {
        "label": "Original photograph and credits",
        "url": "https://commons.wikimedia.org/wiki/File:Concrete_Compression_Testing.jpg"
      }
    ],
    "photo": null,
    "related": [
      "concrete-slump-cone",
      "miri-cryocooler-hardware"
    ]
  },
  {
    "id": "miri-cryocooler-hardware",
    "title": "Why Webb's mid-infrared camera needs its own active cooler",
    "scientific": "Space instrument cooling",
    "category": "Engineering",
    "group": "Space instrument cooling",
    "aliases": [
      "miri cryocooler hardware"
    ],
    "summary": "The cryocooler removes heat that would otherwise interfere with the Mid-Infrared Instrument's measurements.",
    "classification": "Engineering · Space instrument cooling",
    "safety": "Educational reference.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "What the example shows",
        "body": "The engineers in NASA's photo are inspecting MIRI cryocooler hardware before launch. Even a cold telescope emits some infrared radiation. The mid-infrared instrument has to operate colder than passive shading and radiation alone can provide, so a dedicated cooler transports heat away."
      },
      {
        "title": "How to read the evidence",
        "body": "The photo identifies hardware being inspected, not an operating temperature reading. It does not show the whole cooling path or every component that runs once Webb is in space."
      }
    ],
    "facts": [
      "MIRI is the Mid-Infrared Instrument.",
      "The cooling subsystem is separate from the instrument's optics.",
      "Keeping the detector cold reduces its thermal contribution to the measured signal."
    ],
    "sources": [
      {
        "label": "Primary reference · Space instrument cooling",
        "url": "https://science.nasa.gov/photojournal/inspecting-the-miri-cryocooler/"
      }
    ],
    "photo": null,
    "related": [
      "concrete-slump-cone",
      "compression-cylinders"
    ]
  },
  {
    "id": "webb-secondary-mirror",
    "title": "What Webb's secondary mirror does after the primary gathers light",
    "scientific": "Telescope alignment",
    "category": "Engineering",
    "group": "Telescope alignment",
    "aliases": [
      "webb secondary mirror"
    ],
    "summary": "A smaller reflector redirects collected light toward instruments behind the primary mirror.",
    "classification": "Engineering · Telescope alignment",
    "safety": "Educational reference.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "What the example shows",
        "body": "NASA's installation photograph documents the hardware before Webb was launched. Light collected by the large segmented primary is reflected to the secondary, which sends it back toward the center. The secondary's support structure holds it forward of the main mirror, where it can intercept the converging light."
      },
      {
        "title": "How to read the evidence",
        "body": "A support structure is not an extra optical surface. The picture cannot establish optical alignment by eye; test measurements establish whether the light follows the intended path."
      }
    ],
    "facts": [
      "The secondary is smaller than the primary.",
      "It redirects already collected light rather than beginning the collection.",
      "The image records work before launch, not Webb's final layout in space."
    ],
    "sources": [
      {
        "label": "Primary reference · Telescope alignment",
        "url": "https://science.nasa.gov/asset/webb/webbs-secondary-mirror-installation/"
      }
    ],
    "photo": null,
    "related": [
      "concrete-slump-cone",
      "compression-cylinders"
    ]
  },
  {
    "id": "ballscrew-recirculation",
    "title": "Where the balls return in a ball screw",
    "scientific": "Linear motion components",
    "category": "Engineering",
    "group": "Linear motion components",
    "aliases": [
      "ballscrew recirculation"
    ],
    "summary": "A return passage lets the same bearing balls circle back into the working groove.",
    "classification": "Engineering · Linear motion components",
    "safety": "Educational reference.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "What the example shows",
        "body": "The nut and shaft have matching helical raceways. The balls roll between them as rotation is converted into linear motion. At the end of a working path the balls are redirected into a return channel instead of leaving the nut. The disassembled example shows several balls and curved return fittings."
      },
      {
        "title": "How to read the evidence",
        "body": "An external return pipe is one design; other ball screws return balls through passages in or around the nut. The removed fittings explain the movement path, not the component's size, rating, or how to service it."
      }
    ],
    "facts": [
      "The shaft and nut are separate mating pieces.",
      "The balls pass repeatedly through a working path and a return path.",
      "A return pipe carries the balls back without carrying the same axial load as the working raceway."
    ],
    "sources": [
      {
        "label": "Primary reference · Linear motion components",
        "url": "https://www.thk.com/us/en/products/ball_screw/caged_ball/"
      },
      {
        "label": "Original photograph and credits",
        "url": "https://commons.wikimedia.org/wiki/File:BallScrewNut-showing-balls-recirculating-tubes.jpg"
      }
    ],
    "photo": null,
    "related": [
      "gold-filigree-hairnet"
    ]
  },
  {
    "id": "gold-filigree-hairnet",
    "title": "How filigree leaves open space in a gold hairnet",
    "scientific": "Fine metalwork",
    "category": "Engineering",
    "group": "Fine metalwork",
    "aliases": [
      "gold filigree hairnet"
    ],
    "summary": "Very thin twisted gold wires make a flexible-looking openwork structure around a solid central ornament.",
    "classification": "Engineering · Fine metalwork",
    "safety": "Educational reference.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "What the example shows",
        "body": "The Ptolemaic-period hair ornament uses visible fine wire in an open arrangement. The medallion sits at the center while the open framework follows the overall shape. The Met notes an opening clasp and a small loop that likely held an additional decoration."
      },
      {
        "title": "How to read the evidence",
        "body": "The term filigree refers to the wirework. The hairnet should not be described as cast solid simply because it looks continuous in a small photo. The lost decoration is an inference, not present evidence."
      }
    ],
    "facts": [
      "The surviving object is gold.",
      "Open spaces separate parts of the wirework.",
      "A photographed attachment loop can provide evidence even when the attached object is not preserved."
    ],
    "sources": [
      {
        "label": "Primary reference · Fine metalwork",
        "url": "https://www.metmuseum.org/art/collection/search/255890"
      }
    ],
    "photo": null,
    "related": [
      "ballscrew-recirculation"
    ]
  },
  {
    "id": "swot-array-folding",
    "title": "Why SWOT’s solar arrays are folded before launch",
    "scientific": "Deployable systems",
    "category": "Engineering",
    "group": "Deployable systems",
    "aliases": [
      "swot array folding"
    ],
    "summary": "A large collector area and a compact launch shape serve different phases of a satellite mission.",
    "classification": "Engineering · Deployable systems",
    "safety": "Educational reference.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "What the example shows",
        "body": "Once opened, the panels expose far more collection area than they occupy when stacked. Stowing panels allows the launch vehicle to carry them inside its limited envelope. Spacecraft cameras can provide an independent view of whether a deployment occurred, alongside data sent from the vehicle."
      },
      {
        "title": "How to read the evidence",
        "body": "The photograph is drawn from cameras on the spacecraft, not a simulation. A successful visual opening does not by itself show electrical output, performance under all orientations, or that identical panel geometry fits a different mission."
      }
    ],
    "facts": [
      "Folded arrays occupy a smaller space during transport.",
      "The open panels provide a larger area for sunlight.",
      "SWOT’s deployed arrays were photographed from aboard the spacecraft."
    ],
    "sources": [
      {
        "label": "Primary reference · Deployable systems",
        "url": "https://science.nasa.gov/photojournal/deployment-of-swots-solar-arrays/"
      }
    ],
    "photo": null,
    "related": [
      "watch-quarter-repeater"
    ]
  },
  {
    "id": "watch-quarter-repeater",
    "title": "How a quarter-repeating watch makes time audible",
    "scientific": "Mechanical signaling",
    "category": "Engineering",
    "group": "Mechanical signaling",
    "aliases": [
      "watch quarter repeater"
    ],
    "summary": "A repeating movement can encode the last hour and quarter in sounds on demand.",
    "classification": "Engineering · Mechanical signaling",
    "safety": "Educational reference.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "What the example shows",
        "body": "A repeater is not simply a clock that strikes whenever the hour changes. In the John Champion watch at the Met, a command at the stem caused its mechanism to strike the last whole hour and the last quarter against a bell in the inner case. The outer case and dial also help document how the object was presented for a particular market."
      },
      {
        "title": "How to read the evidence",
        "body": "The photo records the surviving watch and its case, not a recording of its bell. A museum attribution or historic rumor about ownership should not be treated as proof of a specific owner. Mechanical repeaters also differ in the intervals they report."
      }
    ],
    "facts": [
      "A quarter of an hour is fifteen minutes.",
      "A repeater can sound when requested rather than on a fixed schedule.",
      "The maker’s watch used separate inner and outer cases."
    ],
    "sources": [
      {
        "label": "Primary reference · Mechanical signaling",
        "url": "https://www.metmuseum.org/art/collection/search/194033"
      }
    ],
    "photo": null,
    "related": [
      "swot-array-folding"
    ]
  },
  {
    "id": "nuremberg-mirror-clock",
    "title": "How a Renaissance clock could also display the sky",
    "scientific": "Mechanical displays",
    "category": "Engineering",
    "group": "Mechanical displays",
    "aliases": [
      "nuremberg mirror clock"
    ],
    "summary": "Clockwork can move an astronomical display as time passes, instead of leaving the user to rotate it by hand.",
    "classification": "Engineering · Mechanical displays",
    "safety": "Educational reference.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "What the example shows",
        "body": "The large dial on the Met’s Nuremberg mirror clock includes a moving star pattern and a reference plate. Because the display is linked to the motion of clockwork, its parts can represent changes in the apparent sky through the day. The surviving Sun hand and the rings for time and lunar age were separate ways to display related information."
      },
      {
        "title": "How to read the evidence",
        "body": "The Moon hand is missing from the object today, so its absence in the photo does not mean the original system never had one. The display was configured for particular latitudes, not for every place. This is a historical mechanism, not a modern time or navigation reference."
      }
    ],
    "facts": [
      "A clock can drive more than one display.",
      "The large central dial incorporates astronomical information.",
      "Some original moving parts of the example no longer survive."
    ],
    "sources": [
      {
        "label": "Primary reference · Mechanical displays",
        "url": "https://www.metmuseum.org/art/collection/search/193609"
      }
    ],
    "photo": null,
    "related": [
      "mathematical-bridge"
    ]
  },
  {
    "id": "mathematical-bridge",
    "title": "Why Cambridge’s Mathematical Bridge looks curved despite straight timbers",
    "scientific": "Historical structures",
    "category": "Engineering",
    "group": "Historical structures",
    "aliases": [
      "mathematical bridge"
    ],
    "summary": "The apparent arch comes from a curved arrangement of individual straight pieces.",
    "classification": "Engineering · Historical structures",
    "safety": "Educational reference.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "What the example shows",
        "body": "Many visible members are laid approximately tangentially to a curve, while other pieces run more nearly radially and connect parts of the structure. The combination helps explain the bridge’s segmented appearance. The present bridge reflects rebuilds of an earlier design, so the date of the idea and the age of today's pieces differ."
      },
      {
        "title": "How to read the evidence",
        "body": "A photograph cannot describe the forces or condition of every member. Queens’ College also documents the use of fasteners; a common story that the bridge originally needed none is not supported by the archive."
      }
    ],
    "facts": [
      "The bridge crosses the River Cam.",
      "The wooden members can be straight even when the whole profile appears curved.",
      "William Etheridge designed the earlier bridge, not Isaac Newton."
    ],
    "sources": [
      {
        "label": "Primary reference · Historical structures",
        "url": "https://history.queens.cam.ac.uk/college/mathematical-bridge"
      },
      {
        "label": "Original photograph and credits",
        "url": "https://commons.wikimedia.org/wiki/File:Queens'_College_Mathematical_Bridge.jpg"
      }
    ],
    "photo": null,
    "related": [
      "nuremberg-mirror-clock"
    ]
  },
  {
    "id": "rover-rocker-bogie",
    "title": "How a rocker-bogie helps a rover stay in contact",
    "scientific": "Mobility mechanisms",
    "category": "Engineering",
    "group": "Mobility mechanisms",
    "aliases": [
      "rover rocker bogie"
    ],
    "summary": "Linked arms let a six-wheel rover adapt to changing ground height without keeping every wheel in one plane.",
    "classification": "Engineering · Mobility mechanisms",
    "safety": "Educational reference.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "What the observation shows",
        "body": "A rocker is one of the longer pivoting links on a side of the rover. A shorter two-wheel link, or bogie, can rotate as the ground under its wheels changes. The motion distributes changes in wheel height across the suspension instead of sending an abrupt tilt to the body whenever a single wheel climbs a bump."
      },
      {
        "title": "How to read the evidence",
        "body": "The 2010 clean-room photograph is a ramp test, not a picture of Curiosity on Mars. Actual traction and safe slope depend on wheel contact, surface properties, the rover’s center of mass, and how it is commanded. The assembly is a way to manage movement, not a guarantee against tipping."
      }
    ],
    "facts": [
      "Curiosity has six wheels.",
      "The test in the source photo took place at JPL.",
      "The suspension links can change angles relative to each other as the wheels climb."
    ],
    "sources": [
      {
        "label": "NASA Science · NASA Photojournal PIA13383",
        "url": "https://science.nasa.gov/photojournal/ramp-drive-test-for-curiosity-mars-rover/"
      }
    ],
    "photo": null,
    "related": [
      "high-gain-dish",
      "spacecraft-heat-shield"
    ]
  },
  {
    "id": "high-gain-dish",
    "title": "What a spacecraft gains from a directional antenna",
    "scientific": "Communication systems",
    "category": "Engineering",
    "group": "Communication systems",
    "aliases": [
      "high gain dish"
    ],
    "summary": "A dish concentrates radio communication into a narrow part of the sky rather than radiating equally everywhere.",
    "classification": "Engineering · Communication systems",
    "safety": "Educational reference.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "What the observation shows",
        "body": "A high-gain antenna can direct an outgoing signal toward a distant receiver. When receiving, the same directional property makes the antenna most sensitive in the direction it is pointed. That helps spacecraft such as Dawn exchange data across long distances with limited electrical power."
      },
      {
        "title": "How to read the evidence",
        "body": "A dish is not a source of extra radio power; it redistributes signal strength by direction. A narrow beam also makes pointing more important. The photo documents the installed antenna on the actual spacecraft, not the shape of a beam."
      }
    ],
    "facts": [
      "Dawn used a high-gain antenna for communication.",
      "Gain is relative to a reference pattern, not new energy.",
      "Good alignment matters more for a narrow beam."
    ],
    "sources": [
      {
        "label": "NASA Science · NASA Photojournal PIA12022",
        "url": "https://science.nasa.gov/photojournal/dawn-spacecraft-after-installation-of-high-gain-antenna/"
      }
    ],
    "photo": null,
    "related": [
      "rover-rocker-bogie",
      "spacecraft-heat-shield"
    ]
  },
  {
    "id": "spacecraft-heat-shield",
    "title": "Phoenix’s heat shield after it landed separately",
    "scientific": "Spacecraft recovery",
    "category": "Engineering",
    "group": "Spacecraft recovery",
    "aliases": [
      "spacecraft heat shield"
    ],
    "summary": "A Mars lander’s entry shield can protect the spacecraft and then be left behind.",
    "classification": "Engineering · Spacecraft recovery",
    "safety": "Educational reference.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "What the observation shows",
        "body": "Entry heating occurs as gas compresses and flows around a fast-moving spacecraft. The Mars Phoenix entry shield protected the lander during the high-heating part of descent. After the shield had served its purpose, it separated from the lander, which continued through later stages of the landing sequence."
      },
      {
        "title": "How to read the evidence",
        "body": "The crumpled object in the photo is a discarded artifact on the surface, not the lander. The mark beside it and its shape after reaching the ground do not by themselves reveal the temperature it experienced or what its surface looked like during entry."
      }
    ],
    "facts": [
      "Phoenix recorded the separated shield in September 2008.",
      "The shield was about 2.5 meters across.",
      "The adjacent dark mark was identified by NASA as an impact bounce mark."
    ],
    "sources": [
      {
        "label": "NASA Science · NASA Photojournal PIA11172",
        "url": "https://science.nasa.gov/photojournal/crumpled-heat-shield/"
      }
    ],
    "photo": null,
    "related": [
      "rover-rocker-bogie",
      "high-gain-dish"
    ]
  },
  {
    "id": "manggahan-floodway",
    "title": "How the Manggahan Floodway connects a river and a lake",
    "scientific": "Philippine flood infrastructure",
    "category": "Engineering",
    "group": "Philippine flood infrastructure",
    "aliases": [
      "Manggahan Floodway",
      "Marikina River",
      "Laguna de Bay"
    ],
    "summary": "A straight waterway visible over Metro Manila was engineered to divert some river flow toward Laguna de Bay.",
    "classification": "Engineering · Philippine flood infrastructure",
    "safety": "Educational reference; not a current hazard bulletin or navigation aid.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "What the observation shows",
        "body": "Unlike the winding Pasig River, the Manggahan Floodway stands out in astronaut photography as a long, nearly straight cut. It gives water from the Marikina River another path during high flows: toward Laguna de Bay rather than entirely toward the densely built city center. A diversion changes the route water can take, not the amount of rain that falls."
      },
      {
        "title": "How to read the evidence",
        "body": "Surface water levels on both sides and the state of regulating structures influence how water moves. An overhead photograph cannot reveal the current operating status, current capacity, or whether a place downstream will stay dry. Follow official warnings during floods."
      }
    ],
    "facts": [
      "The scene includes coastal Manila Bay and inland Laguna de Bay.",
      "The image was taken from the ISS in May 2016.",
      "The straight floodway and the winding Pasig River are different channels."
    ],
    "sources": [
      {
        "label": "NASA Science · Astronaut photograph ISS047-E-99713",
        "url": "https://science.nasa.gov/earth/earth-observatory/manila-philippines-88643/"
      },
      {
        "label": "PAGASA · Pasig–Marikina–Tullahan flood forecasting",
        "url": "https://pasig-marikina-tullahanffws.pagasa.dost.gov.ph/about/aboutus.do"
      }
    ],
    "photo": null,
    "related": [
      "rover-rocker-bogie",
      "high-gain-dish"
    ]
  },
  {
    "id": "sewing-shuttle-thread",
    "title": "What a loom shuttle carries",
    "scientific": "Weaving mechanisms",
    "category": "Engineering",
    "group": "Weaving mechanisms",
    "aliases": [
      "Weaving mechanisms"
    ],
    "summary": "A shuttle carries weft across a space between the raised and lowered warp threads.",
    "classification": "Engineering · Weaving mechanisms",
    "safety": "Educational reference. Do not use a photograph to certify field suitability or current conditions.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "What the mechanism does",
        "body": "The warp runs lengthwise in the developing cloth. A gap called the shed gives the weft a path between groups of warp threads. In a boat shuttle, a cavity can hold a pirn or bobbin so the thread feeds out as the shuttle moves."
      },
      {
        "title": "What this example cannot tell you",
        "body": "Shuttles vary across loom traditions. The photographed shuttle documents one design, not every Philippine weaving method and not a guide to adjusting a powered loom."
      }
    ],
    "facts": [
      "Weft crosses the lengthwise warp.",
      "The shed is an opening among the warp threads.",
      "Not all shuttles carry thread on a pirn."
    ],
    "sources": [
      {
        "label": "Original artifact photograph · Shuttle, pirn and thread outlet",
        "url": "https://commons.wikimedia.org/wiki/File:Wool_weaving_shuttle,_showing_pirn_and_eyes..JPG"
      }
    ],
    "photo": null,
    "related": []
  },
  {
    "id": "bevel-gear-sets",
    "title": "How bevel gears turn motion between intersecting shafts",
    "scientific": "Gear geometry",
    "category": "Engineering",
    "group": "Gear geometry",
    "aliases": [
      "Gear geometry"
    ],
    "summary": "A pair of gears with conical working surfaces can transfer rotation across an angle.",
    "classification": "Engineering · Gear geometry",
    "safety": "Educational reference. A historical photograph does not establish present conditions or field suitability.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "Meeting at a common point",
        "body": "With two ordinary bevel gears, the imaginary cones on which their teeth are laid out meet at the same point. This differs from a spur-gear pair, whose shafts are usually parallel."
      },
      {
        "title": "Angles and offsets",
        "body": "Ninety degrees is common but not part of the definition. An offset automotive hypoid set has different geometry. The photo identifies the arrangement; it does not determine load limits or alignment requirements."
      }
    ],
    "facts": [
      "Bevel gears need not use a right angle.",
      "Conical pitch surfaces meet at their apex in the conventional arrangement.",
      "A bevel gear is not a rack."
    ],
    "sources": [
      {
        "label": "KHK · Gear basics",
        "url": "https://khkgears.net/pdf/gearabc_a1.pdf#page=4"
      },
      {
        "label": "Original photograph and credits",
        "url": "https://commons.wikimedia.org/wiki/File:Engranaje_c%C3%B3nico%2C_Nymphenburg%2C_M%C3%BAnich%2C_Alemania3.JPG"
      }
    ],
    "photo": null,
    "related": [
      "dovetail-joint",
      "flyball-governor"
    ]
  },
  {
    "id": "dovetail-joint",
    "title": "What makes a wooden dovetail interlock",
    "scientific": "Joinery profiles",
    "category": "Engineering",
    "group": "Joinery profiles",
    "aliases": [
      "Joinery profiles"
    ],
    "summary": "Flared tails and matching sockets make two pieces resist separation in a chosen direction.",
    "classification": "Engineering · Joinery profiles",
    "safety": "Educational reference. A historical photograph does not establish present conditions or field suitability.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "Why the shape interlocks",
        "body": "A dovetail has sloped sides. As the tail widens away from its narrow neck it cannot simply pull straight through a tighter opening. A finished corner often exposes the outline of tails and pins at an end."
      },
      {
        "title": "What appearance cannot prove",
        "body": "That visible shape does not indicate the joint’s capacity. Wood species, grain, moisture, dimensions, workmanship and loading affect strength. This is recognition, not instruction for repairing a load-bearing part."
      }
    ],
    "facts": [
      "A flared profile resists withdrawal in a particular direction.",
      "A through dovetail can leave both patterns visible.",
      "A photograph cannot establish connection strength."
    ],
    "sources": [
      {
        "label": "U.S. Forest Service · Dovetails and Broadaxes, historic log construction",
        "url": "https://www.fs.usda.gov/t-d/pubs/pdfpubs/pdf15232802/Part02-Pages-01-20.pdf"
      },
      {
        "label": "Original photograph and credits",
        "url": "https://commons.wikimedia.org/wiki/File:Dovetail_joint_P9070478.jpg"
      }
    ],
    "photo": null,
    "related": [
      "bevel-gear-sets",
      "flyball-governor"
    ]
  },
  {
    "id": "flyball-governor",
    "title": "How a flyball governor pushed back against speed changes",
    "scientific": "Mechanical feedback",
    "category": "Engineering",
    "group": "Mechanical feedback",
    "aliases": [
      "Mechanical feedback"
    ],
    "summary": "Spinning weights and a linkage help a historical engine respond to changes in speed.",
    "classification": "Engineering · Mechanical feedback",
    "safety": "Educational reference. A historical photograph does not establish present conditions or field suitability.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "From motion to feedback",
        "body": "As a governor spins faster, its weighted arms swing outward and move a sleeve. In a Watt engine the linkage from the sleeve acts on a throttle, reducing steam flow when the speed rises."
      },
      {
        "title": "Limits of mechanical feedback",
        "body": "This illustrates negative feedback: the response tends to oppose the change that triggered it. A nineteenth-century engine and a digital controller can share that idea without sharing any parts. This is not servicing guidance."
      }
    ],
    "facts": [
      "A linkage turns the weights’ movement into a control action.",
      "Feedback depends on the connection to the throttle.",
      "A flyball governor does not measure boiler pressure."
    ],
    "sources": [
      {
        "label": "Science Museum Group · Boulton and Watt rotative engine",
        "url": "https://collection.sciencemuseumgroup.org.uk/objects/co50948/rotative-steam-engine-by-boulton-and-watt-1788"
      },
      {
        "label": "Original photograph and credits",
        "url": "https://commons.wikimedia.org/wiki/File:Centrifugal_flyball_governor.jpg"
      }
    ],
    "photo": null,
    "related": [
      "bevel-gear-sets",
      "dovetail-joint"
    ]
  },
  {
    "id": "san-juanico-main-span",
    "title": "Reading the San Juanico Bridge’s main span",
    "scientific": "Philippine bridge structures",
    "category": "Engineering",
    "group": "Philippine bridge structures",
    "aliases": [
      "Philippine bridge structures"
    ],
    "summary": "A photograph shows one of the bridge’s steel spans crossing the strait between Leyte and Samar.",
    "classification": "Engineering · Philippine bridge structures",
    "safety": "Educational reference. A historical photograph does not establish present conditions or field suitability.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "Reading the photographed framing",
        "body": "The San Juanico Bridge provides a permanent connection between Leyte and Samar. The main-span photograph shows how the steel framing rises above parts of the roadway. That visible geometry is a useful starting point for identifying members, but it is not a bridge plan."
      },
      {
        "title": "What a photograph cannot establish",
        "body": "Older images cannot confirm the bridge’s current condition, vehicle restrictions or closures. Defer to current DPWH guidance for those decisions. This reference explains what is visible, not how the structure should be repaired."
      }
    ],
    "facts": [
      "The bridge is in Eastern Visayas.",
      "Visible framing is not a complete inventory of structural parts.",
      "A historical image does not show current access rules."
    ],
    "sources": [
      {
        "label": "DPWH circular · San Juanico Bridge context",
        "url": "https://www.dpwh.gov.ph/dpwh/sites/default/files/issuances/dmc_041_s2025.pdf#page=2"
      },
      {
        "label": "Original photograph and credits",
        "url": "https://commons.wikimedia.org/wiki/File:San_Juanico_Bridge_(001)_2023-11-18.jpg"
      }
    ],
    "photo": null,
    "related": [
      "bevel-gear-sets",
      "dovetail-joint"
    ]
  },
  {
    "id": "dent-cogs",
    "title": "When a worm gear turns motion through an angle",
    "scientific": "Screw-like drive and a toothed wheel",
    "category": "Engineering",
    "group": "Mechanisms and materials",
    "aliases": [
      "Screw-like drive and a toothed wheel"
    ],
    "summary": "A screw-shaped worm can turn a meshing wheel whose shaft points in a different direction.",
    "classification": "Engineering · Screw-like drive and a toothed wheel",
    "safety": "Educational reference. A photograph does not verify current conditions or suitability for field use.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "Motion through meshing",
        "body": "As the worm rotates, its thread pushes against the wheel teeth. The number of thread starts and the number of teeth control the ratio. This is distinct from a rack and pinion: both shafts turn instead of moving a toothed bar linearly."
      },
      {
        "title": "Wear and limitations",
        "body": "Sliding at the meshing surfaces makes lubrication and wear important. Some arrangements resist being turned backward, but this is not guaranteed. Do not infer that an unidentified worm drive can safely hold a load from its shape or apparent ratio."
      }
    ],
    "facts": [
      "Worm and wheel rotate.",
      "A large ratio can fit in a compact space.",
      "A worm drive is not automatically a brake."
    ],
    "sources": [
      {
        "label": "KHK · Worm gear engineering reference",
        "url": "https://khkgears.net/pdf/2023/worm-gears.pdf#page=4"
      }
    ],
    "photo": null,
    "related": [
      "boat-fenders"
    ]
  },
  {
    "id": "boat-fenders",
    "title": "What a boat fender protects",
    "scientific": "Contact and cushioning",
    "category": "Engineering",
    "group": "Mechanisms and materials",
    "aliases": [
      "Contact and cushioning"
    ],
    "summary": "A boat fender cushions minor contact between a hull and a dock or another vessel.",
    "classification": "Engineering · Contact and cushioning",
    "safety": "Educational reference. A photograph does not verify current conditions or suitability for field use.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "Why cushioning helps",
        "body": "A fender sits in the contact zone so the hull does not take the first impact directly. As a suitable fender deforms, it spreads loading over more time or area than a hard contact. The suspended round fender in the photograph is one portable design."
      },
      {
        "title": "Limits of a portable fender",
        "body": "A portable boat fender serves a different scale of work than an engineered dock fender system. It is not a substitute for a sound docking arrangement and does not guarantee collision protection. Do not use this reference to select structural equipment or assess a berth."
      }
    ],
    "facts": [
      "Not all fenders are fixed to the dock.",
      "A fender can cushion minor contact.",
      "A small-boat fender and a structural pier system are not interchangeable."
    ],
    "sources": [
      {
        "label": "BoatUS Foundation · Fenders and docking arrangements",
        "url": "https://boatus.org/study-guide/the-boat/boat-capacities/"
      },
      {
        "label": "Alaska DOT · Marine fender systems and the absorption of berthing energy",
        "url": "https://dot.alaska.gov/stwddes/research/assets/pdf/fhwa_ak_rd_13_03.pdf#page=51"
      }
    ],
    "photo": null,
    "related": [
      "dent-cogs"
    ]
  },
  {
    "id": "rack-and-pinion-motion",
    "title": "How a rack and pinion moves in a straight line",
    "category": "Engineering",
    "group": "Motion conversion",
    "aliases": [],
    "scientific": "",
    "summary": "A rotating gear meshing with a straight row of teeth converts rotation to translation.",
    "classification": "Engineering · Motion conversion",
    "safety": "Educational reference.",
    "food": "not-applicable",
    "facts": [
      "The pinion is the round gear.",
      "The rack is the straight toothed member.",
      "Controlled play and support matter in real mechanisms."
    ],
    "sections": [
      {
        "title": "How it works",
        "body": "As the pinion turns, successive teeth engage the rack. If the rack is guided so it can only slide, the contact moves it in a straight direction. A restrained rack can instead guide a moving pinion along itself."
      },
      {
        "title": "What it does and does not show",
        "body": "In the exhibit, the circular pinion is next to the toothed straight rack. On a railway, the same principle can drive a vehicle along a fixed rack instead. This is not a maintenance, load-rating or design instruction."
      }
    ],
    "sources": [
      {
        "label": "KHK · Converting to linear motion",
        "url": "https://khkgears.us/media/wjon4hs3/gear-solutions_khk_converting-to-linear-motion-using-rack-and-pinion.pdf#page=1"
      }
    ],
    "photo": null,
    "related": [
      "rolling-element-bearings"
    ]
  },
  {
    "id": "differential-gear-turns",
    "title": "Why vehicles use differentials",
    "category": "Engineering",
    "group": "Transmission",
    "aliases": [],
    "scientific": "",
    "summary": "A differential lets linked wheels turn at different speeds while being driven.",
    "classification": "Engineering · Transmission",
    "safety": "Educational reference.",
    "food": "not-applicable",
    "facts": [
      "On a bend, the outside wheel usually travels farther.",
      "The left and right outputs need not turn at the same speed.",
      "A differential does not itself guarantee traction."
    ],
    "sections": [
      {
        "title": "How it works",
        "body": "When a vehicle turns or one wheel follows a different path length, rigidly forcing both wheels to the same speed would make at least one scrub. A conventional differential uses a set of gears to share rotation while permitting relative speed differences."
      },
      {
        "title": "What it does and does not show",
        "body": "A museum model can reveal how the gears are arranged without showing the limitations of a specific vehicle. Do not infer a drivetrain’s behavior on slippery ground from this picture or use it as a repair guide."
      }
    ],
    "sources": [
      {
        "label": "Toyota · Differential gear publication",
        "url": "https://patents.google.com/patent/JP2024071237A/en"
      }
    ],
    "photo": null,
    "related": [
      "rack-and-pinion-motion"
    ]
  },
  {
    "id": "hydraulic-ram-concept",
    "title": "How a hydraulic ram pump uses moving water",
    "category": "Engineering",
    "group": "Water machinery",
    "aliases": [],
    "scientific": "",
    "summary": "A hydraulic ram can raise part of a water flow using energy from a larger downhill flow.",
    "classification": "Engineering · Water machinery",
    "safety": "Educational reference.",
    "food": "not-applicable",
    "facts": [
      "The supply needs a difference in height.",
      "A sudden change of flow creates a pressure pulse.",
      "Only part of the incoming water goes to the higher delivery outlet."
    ],
    "sections": [
      {
        "title": "How it works",
        "body": "Flow entering a ram builds momentum. A valve cycle briefly changes that flow, producing a pressure pulse that moves a portion of water into the delivery side. Other water is discharged lower down, so a pump working without electricity still uses energy."
      },
      {
        "title": "What it does and does not show",
        "body": "The concept does not certify any installation, pipe, source or water quality. Pressure equipment and water supply design need site-specific checks and appropriately rated components."
      }
    ],
    "sources": [
      {
        "label": "Clemson Extension · Hydraulic ram pump principle",
        "url": "https://lgpress.clemson.edu/publication/homemade-hydraulic-ram-pump-for-livestock-water/"
      }
    ],
    "photo": null,
    "related": [
      "inclined-planes"
    ]
  },
  {
    "id": "bridge-expansion-joints",
    "title": "Why some bridge decks have expansion joints",
    "category": "Engineering",
    "group": "Structures",
    "summary": "An engineered moving joint can accommodate length changes without treating adjoining deck sections as one rigid piece.",
    "related": [
      "truss-bridges",
      "rolling-element-bearings"
    ],
    "aliases": [],
    "scientific": "",
    "classification": "Engineering · Structures",
    "safety": "Educational reference.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "How it works",
        "body": "A bridge’s materials expand as they warm and contract as they cool. Designers can place a joint where separated structural parts are intended to move relative to each other. Some joints use interleaving steel fingers; others use flexible seals or multiple small gaps. Bearings and joints have related but different jobs: a bearing transfers load to a support and may allow movement or rotation."
      },
      {
        "title": "What it does and does not show",
        "body": "Not every visible gap is a designed joint, and some bridges reduce or eliminate deck joints with another design. A photograph is not enough to assess the safety of a gap, and a rail or roadway is not a place to stop for inspection."
      }
    ],
    "facts": [
      "An intentionally moving detail can reduce stress elsewhere rather than showing that the entire deck is loose.",
      "An expansion joint allows motion while still providing a crossing surface for traffic when designed for that purpose.",
      "Supporting a load and accommodating relative deck movement are separate jobs."
    ],
    "sources": [
      {
        "label": "Federal Highway Administration",
        "url": "https://www.fhwa.dot.gov/bridge/pubs/hif17019.pdf"
      }
    ],
    "photo": null
  },
  {
    "id": "rolling-element-bearings",
    "title": "How rolling-element bearings carry a turning shaft",
    "category": "Engineering",
    "group": "Mechanisms",
    "summary": "Balls or rollers transfer load between rings while allowing controlled rotation.",
    "related": [
      "bridge-expansion-joints",
      "pulleys-and-load-sharing"
    ],
    "aliases": [],
    "scientific": "",
    "classification": "Engineering · Mechanisms",
    "safety": "Educational reference.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "How it works",
        "body": "A common rolling bearing has two rings, with balls or rollers following tracks called raceways. The load passes through the rolling elements. In many designs a cage holds them apart. Compared with direct sliding at the same joint, this arrangement can reduce friction, though rolling contacts still need suitable surfaces, lubrication and seals."
      },
      {
        "title": "What it does and does not show",
        "body": "A bearing intended for force across a shaft is not automatically suitable for strong force along it. Selection depends on how the bearing was designed and loaded, not just its outside diameter."
      }
    ],
    "facts": [
      "The term rolling element includes cylindrical and tapered rollers as well as balls.",
      "The smooth tracks that contact the balls are called raceways.",
      "A bearing can be loaded across the shaft, along the shaft, or in both directions."
    ],
    "sources": [
      {
        "label": "SKF Bearing Technical References",
        "url": "https://www.skf.com/group/products/rolling-bearings/principles-of-rolling-bearing-selection/general-bearing-knowledge/bearing-basics"
      },
      {
        "label": "SKF Bearing Technical References",
        "url": "https://www.skf.com/in/products/rolling-bearings/principles-of-rolling-bearing-selection/general-bearing-knowledge/bearing-basics/components-and-materials"
      }
    ],
    "photo": null
  },
  {
    "id": "inclined-planes",
    "title": "How a ramp trades distance for force",
    "category": "Engineering",
    "group": "Simple machines",
    "aliases": [
      "inclined plane",
      "ramp mechanical advantage",
      "rise over run"
    ],
    "summary": "A ramp can reduce the force needed in the direction of travel by extending the distance over which that force acts.",
    "facts": [
      "Rise and path length are not the same.",
      "An ideal ramp does not create energy.",
      "Real systems require more information than slope alone."
    ],
    "related": [
      "levers-mechanical-advantage",
      "pulleys-and-load-sharing"
    ],
    "scientific": "The inclined plane as a simple machine",
    "classification": "Engineering · Simple machines",
    "safety": "Educational reference.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "How it works",
        "body": "An ideal frictionless ramp lets an object gain the same height over a longer path. Raising the same object through the same vertical height changes its gravitational potential energy by the same amount, even when the required force along the ramp is lower. Actual ramps also involve friction, stability and usable space."
      },
      {
        "title": "Example and limits",
        "body": "A gentler slope can ease the transition between levels but requires more room to reach the same elevation. The ideal-force explanation is not a specification for a wheelchair ramp or a safe loading setup; those require applicable accessibility and engineering requirements."
      }
    ],
    "sources": [
      {
        "label": "OpenStax Physics · Simple machines",
        "url": "https://openstax.org/books/physics/pages/9-3-simple-machines"
      },
      {
        "label": "OpenStax Physics · Inclined planes",
        "url": "https://openstax.org/books/physics/pages/5-4-inclined-planes"
      }
    ],
    "photo": null
  },
  {
    "id": "truss-bridges",
    "title": "How a bridge truss carries loads",
    "category": "Engineering",
    "group": "Structures",
    "aliases": [
      "truss bridge",
      "bridge triangulation",
      "tension compression"
    ],
    "summary": "A bridge truss uses connected members arranged so that forces have a path toward the supports.",
    "facts": [
      "Different members can carry different kinds of force.",
      "The deck is distinct from the truss frame.",
      "The ideal pin-joint model does not describe every real force."
    ],
    "related": [
      "levers-mechanical-advantage"
    ],
    "scientific": "Connected straight members and load paths",
    "classification": "Engineering · Structures",
    "safety": "Educational reference.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "How it works",
        "body": "In the introductory idealization, members are pin-connected and loaded at their joints, so a member is primarily in tension or compression. Triangular patterns can prevent the frame from changing shape without changing the lengths of members. Real bridges also need stable connections, decks, lateral bracing and inspections."
      },
      {
        "title": "Example and limits",
        "body": "On a through-truss, the deck passes between side trusses. Looking at an example can help identify where the deck, members and supports meet. Photographs alone cannot establish load rating, damage, or whether a crossing is safe."
      }
    ],
    "sources": [
      {
        "label": "FHWA · Bridge inspection",
        "url": "https://www.fhwa.dot.gov/bridge/inspection/index.cfm"
      },
      {
        "label": "New Jersey DOT · Somerset historic bridge survey",
        "url": "https://dot.nj.gov/transportation/works/environment/pdf/Historic_BR_Somerset.pdf#page=67"
      }
    ],
    "photo": null
  },
  {
    "id": "drafting-pantograph",
    "title": "How a drafting pantograph copies at another scale",
    "category": "Engineering",
    "group": "Mechanical linkages",
    "aliases": [
      "pantograph",
      "copying linkage",
      "drawing enlarger"
    ],
    "summary": "A drawing pantograph links a tracing point and a drawing point so one follows a scaled version of the other.",
    "facts": [
      "Some settings enlarge and others reduce.",
      "Drafting and railway pantographs use the name for different applications.",
      "A scale setting is not an accuracy guarantee."
    ],
    "related": [
      "ratio-scale-models",
      "levers-mechanical-advantage"
    ],
    "scientific": "Linked bars preserve proportions",
    "classification": "Engineering · Mechanical linkages",
    "safety": "Educational reference.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "How it works",
        "body": "The linked arms preserve a geometric relationship as the linkage moves around a fixed point. With the correct choice of attachment points, one point travels a consistently scaled copy of the other. The proportional relationship applies to lengths; it does not make area scale by that same factor."
      },
      {
        "title": "Example and limits",
        "body": "A setting that halves the traced lengths gives a copy with about one-quarter the area if the mechanism and tracing are ideal. Loose joints and play in the points affect the result, even if the scale setting is correctly chosen."
      }
    ],
    "sources": [
      {
        "label": "Smithsonian · Pantographs",
        "url": "https://www.si.edu/spotlight/pantographs"
      }
    ],
    "photo": null
  }
];

export const subjectEntries: Entry[] = [...articles, ...coreEntries([
{id:'levers-mechanical-advantage',title:'Why a lever multiplies force',topic:'Pivot, moment arm and mechanical advantage',category:'Engineering',group:'Simple machines',aliases:['fulcrum','pivot','mechanical advantage','lever arm'],summary:'A longer input moment arm can balance a larger force acting closer to the pivot.',body:'For a rigid lever in equilibrium, clockwise and counterclockwise torques balance. Torque depends on force and on the perpendicular distance from the pivot to the force’s line of action. An ideal lever can trade distance for force, but it does not create energy. Friction and deformation change real performance.',example:'In a simple drawing, a downward force 30 cm from the pivot balances three times that force applied in the opposite rotational direction 10 cm from the pivot. The example describes torque balance, not a safe lifting capacity.',facts:['A lever rotates about a fulcrum.','A force aimed directly through the pivot produces no turning torque.','A longer effort arm can increase ideal force advantage.'],refs:mech,related:['pulleys-and-load-sharing']},
{id:'pulleys-and-load-sharing',title:'Fixed and movable pulleys',topic:'Ideal load sharing',category:'Engineering',group:'Simple machines',aliases:['block and tackle','fixed pulley','mechanical advantage'],summary:'A fixed pulley can redirect a pull; a movable pulley can let more than one rope segment support a load.',body:'In an ideal arrangement, a light rope passing through frictionless pulleys has equal tension throughout. A fixed pulley by itself changes the direction of force without changing its magnitude. If two vertical rope segments each support the moving load, each can carry half its weight in the ideal example; the operator must pull more rope than the load rises.',example:'Actual lifting equipment has friction, anchor limits and load ratings. Do not use an ideal diagram to judge a working load, design a rig, or support a person.',facts:['Count the rope segments that lift the moving assembly, not just the number of wheels.','A fixed pulley can redirect a force without multiplying it.','Reduced ideal input force requires increased pull distance.'],refs:mech,related:['levers-mechanical-advantage']}
])];
