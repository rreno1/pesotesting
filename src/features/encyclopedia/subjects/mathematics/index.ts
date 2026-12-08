import {coreEntries, reference, si} from '../shared';
import type {Entry} from '../../catalog';
const articles: Entry[] = [
  {
    "id": "jali-nested-grid",
    "title": "Reading two scales of repetition in a carved marble jali",
    "scientific": "Nested geometric patterns",
    "category": "Mathematics",
    "group": "Nested geometric patterns",
    "aliases": [
      "jali nested grid"
    ],
    "summary": "A larger grid organizes several small patterns in one pierced window screen.",
    "classification": "Mathematics · Nested geometric patterns",
    "safety": "Educational reference.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "What the example shows",
        "body": "The Mughal marble screen photographed by The Met has thick members enclosing repeated geometric cutouts. From far away, the heavier divisions organize the scene. From nearer by, each enclosed portion has a smaller pattern. A boundary can keep a fine pattern from connecting continually across the entire screen."
      },
      {
        "title": "How to read the evidence",
        "body": "The shape of the arch limits the repeated field, so the outside edge does not repeat like the inner grid. The open spaces are actual holes through the stone; they are not painted marks on the photo."
      }
    ],
    "facts": [
      "A repeat unit can be bigger than one cutout.",
      "Two scales of repetition can occupy one object.",
      "The arch defines a boundary, not an extra tile in the grid."
    ],
    "sources": [
      {
        "label": "Primary reference · Nested geometric patterns",
        "url": "https://www.metmuseum.org/art/collection/search/453261"
      }
    ],
    "photo": null,
    "related": [
      "star-hexagonal-tile-panel"
    ]
  },
  {
    "id": "star-hexagonal-tile-panel",
    "title": "Why a star-and-hexagon tile panel needs more than one shape",
    "scientific": "Mixed-shape tiling",
    "category": "Mathematics",
    "group": "Mixed-shape tiling",
    "aliases": [
      "star hexagonal tile panel"
    ],
    "summary": "A historical tile panel shows how differently shaped pieces share edges without behaving like a regular hexagon grid.",
    "classification": "Mathematics · Mixed-shape tiling",
    "safety": "Educational reference.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "What the example shows",
        "body": "The panel combines turquoise hexagonal pieces with cobalt star-shaped pieces. Every shared edge belongs to two neighboring tiles, but the motif painted inside one tile does not control the outline where it meets the next. At the outer border, the full arrangement ends at the display edge."
      },
      {
        "title": "How to read the evidence",
        "body": "Use this object to distinguish the geometry of tile outlines from the repeating motifs inside them. A finite historic panel shows one arrangement; it does not prove that arbitrary stars and hexagons will cover a flat surface."
      }
    ],
    "facts": [
      "A tiling pattern can contain multiple tile shapes.",
      "An internal floral motif is different from a shared tile edge.",
      "The star shapes are individual documented ceramic pieces rather than gaps that were left unfilled."
    ],
    "sources": [
      {
        "label": "Primary reference · Mixed-shape tiling",
        "url": "https://www.metmuseum.org/art/collection/search/449137"
      }
    ],
    "photo": null,
    "related": [
      "jali-nested-grid"
    ]
  },
  {
    "id": "leibniz-stepped-drum",
    "title": "What the stepped drum changes in Leibniz’s calculator",
    "scientific": "Calculating instruments",
    "category": "Mathematics",
    "group": "Calculating instruments",
    "aliases": [
      "leibniz stepped drum"
    ],
    "summary": "A stepped drum converts a selected digit into a corresponding number of engaged teeth.",
    "classification": "Mathematics · Calculating instruments",
    "safety": "Educational reference.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "What the example shows",
        "body": "The drum has teeth of different lengths. Changing the relative position of the gear selects how many teeth can engage during a turn. A calculator can use that repeated motion to add a chosen value into a register. Moving between place values and repeating additions provide the arithmetic basis of multiplication."
      },
      {
        "title": "How to read the evidence",
        "body": "The photographed calculator illustrates the mechanism’s historical lineage, not a claim that its carry was flawless or that all later calculators copied the same design exactly. A register holding the result and the input selector serve different roles."
      }
    ],
    "facts": [
      "One revolution does not always engage the same number of teeth.",
      "The input selector controls the amount added.",
      "The stepped-drum layout appeared in later calculating machines too."
    ],
    "sources": [
      {
        "label": "Primary reference · Calculating instruments",
        "url": "https://www.americanhistory.si.edu/collections/object-groups/calculating-machines/stepped-drum-calculating-machines"
      },
      {
        "label": "Original photograph and credits",
        "url": "https://commons.wikimedia.org/wiki/File:Leibnitzrechenmaschine.jpg"
      }
    ],
    "photo": null,
    "related": [
      "harmonograph-decay",
      "brachistochrone-exhibit"
    ]
  },
  {
    "id": "harmonograph-decay",
    "title": "Why a harmonograph can draw loops that shrink",
    "scientific": "Motion and curves",
    "category": "Mathematics",
    "group": "Motion and curves",
    "aliases": [
      "harmonograph decay"
    ],
    "summary": "The marks come from combining mechanical motions that gradually lose amplitude.",
    "classification": "Mathematics · Motion and curves",
    "safety": "Educational reference.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "What the example shows",
        "body": "A harmonograph uses pendulum motions to change a pen’s position relative to paper over time. Combining motions along different directions can produce curves that cross or repeat. Friction and air resistance remove mechanical energy, so later loops often cover less area than early ones."
      },
      {
        "title": "How to read the evidence",
        "body": "A drawing can show timing relationships, but not all harmonograph patterns come from a single frequency ratio or a pair of perfectly independent pendulums. The photograph shows the apparatus rather than substituting a simulated curve."
      }
    ],
    "facts": [
      "Pendulums supply the motions.",
      "Damping reduces amplitude over time.",
      "A curve depends on relative frequency and phase as well as damping."
    ],
    "sources": [
      {
        "label": "Primary reference · Motion and curves",
        "url": "https://ucscphysicsdemo.sites.ucsc.edu/harmonograph/"
      },
      {
        "label": "Original photograph and credits",
        "url": "https://commons.wikimedia.org/wiki/File:The_Harmonograph_Pendulum_Drawing_Apparatus.jpg"
      }
    ],
    "photo": null,
    "related": [
      "leibniz-stepped-drum",
      "brachistochrone-exhibit"
    ]
  },
  {
    "id": "brachistochrone-exhibit",
    "title": "Why the quickest downhill path need not be the shortest",
    "scientific": "Motion and curves",
    "category": "Mathematics",
    "group": "Motion and curves",
    "aliases": [
      "brachistochrone exhibit"
    ],
    "summary": "A steeper initial slope can give a rolling object speed earlier, changing its total travel time.",
    "classification": "Mathematics · Motion and curves",
    "safety": "Educational reference.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "What the example shows",
        "body": "A straight segment minimizes distance between two points, but distance and speed both determine travel time. A deeper early descent can exchange more gravitational potential energy for motion before the object reaches the flatter final part. In the ideal frictionless point-mass problem with uniform gravity, the minimum-time curve is a cycloid."
      },
      {
        "title": "How to read the evidence",
        "body": "A physical demonstration uses rolling objects and tracks with friction, so it illustrates the tradeoff rather than proving every mathematical assumption. Equal release height is an important distinction from giving one object a head start."
      }
    ],
    "facts": [
      "The shortest distance and least travel time are different objectives.",
      "A steeper start can produce speed earlier.",
      "The classical result assumes idealized motion and gravity."
    ],
    "sources": [
      {
        "label": "Primary reference · Motion and curves",
        "url": "https://instructional-resources.physics.uiowa.edu/1d1550-brachistochrone"
      },
      {
        "label": "Original photograph and credits",
        "url": "https://commons.wikimedia.org/wiki/File:Brachistochrone1.JPG"
      }
    ],
    "photo": null,
    "related": [
      "leibniz-stepped-drum",
      "harmonograph-decay"
    ]
  },
  {
    "id": "armillary-sphere-model",
    "title": "What the rings of an armillary sphere represent",
    "scientific": "Physical geometry",
    "category": "Mathematics",
    "group": "Physical geometry",
    "aliases": [
      "armillary sphere model"
    ],
    "summary": "A set of linked rings makes certain circles on an imaginary sky sphere visible in three dimensions.",
    "classification": "Mathematics · Physical geometry",
    "safety": "Educational reference.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "What the example shows",
        "body": "A globe has a continuous surface, whereas an armillary sphere emphasizes selected reference circles. Rings can show how the equatorial plane and an inclined plane relate, or how a reference axis passes through the model. Turning a ring lets a viewer compare positions without first projecting the whole arrangement onto a page."
      },
      {
        "title": "How to read the evidence",
        "body": "Different makers included different rings and scales. The museum piece demonstrates the arrangement, not the orbit sizes or positions of real celestial objects. A tilted ring is not by itself evidence of which quantity a maker intended it to represent."
      }
    ],
    "facts": [
      "The visible circles share a common center in many models.",
      "The spaces between rings have no printed sky surface.",
      "Three-dimensional models and flat astrolabe projections represent reference geometry differently."
    ],
    "sources": [
      {
        "label": "Primary reference · Physical geometry",
        "url": "https://maius.uj.edu.pl/en-GB/wystawy/wystawy-stale/libraria"
      },
      {
        "label": "Original photograph and credits",
        "url": "https://commons.wikimedia.org/wiki/File:Armillary_sphere.jpg"
      }
    ],
    "photo": null,
    "related": [
      "leibniz-stepped-drum",
      "harmonograph-decay"
    ]
  },
  {
    "id": "sector-proportions",
    "title": "How a sector carries a proportion along its two arms",
    "scientific": "Calculating instruments",
    "category": "Mathematics",
    "group": "Calculating instruments",
    "aliases": [
      "sector proportions"
    ],
    "summary": "Scales running from the hinge let a sector turn similar triangles into a calculating tool.",
    "classification": "Mathematics · Calculating instruments",
    "safety": "Educational reference.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "What the example shows",
        "body": "The arms of a sector pivot at a shared hinge. On corresponding scales, points at the same distance from the pivot form the ends of a line across the opening. For one angle, these crosswise distances stay proportional to the distances measured along the arms. Historical scales used that property to represent numerical relationships."
      },
      {
        "title": "How to read the evidence",
        "body": "A sector is not an ordinary angular protractor. The markings differ among historical examples, and not all visible lines use the same scale. The mathematical principle is distinct from how a particular maker labeled an instrument."
      }
    ],
    "facts": [
      "The hinge forms a common vertex.",
      "With a fixed opening, similar triangles preserve ratios.",
      "Historical scales can represent more than straight lengths."
    ],
    "sources": [
      {
        "label": "Primary reference · Calculating instruments",
        "url": "https://americanhistory.si.edu/collections/object-groups/trigonometry-in-the-plane/plane-trigonometry-rules-sectors"
      },
      {
        "label": "Original photograph and credits",
        "url": "https://commons.wikimedia.org/wiki/File:Compas_de_proportion_1.jpg"
      }
    ],
    "photo": null,
    "related": [
      "planispheric-astrolabe"
    ]
  },
  {
    "id": "planispheric-astrolabe",
    "title": "How an astrolabe represents a curved sky on a flat plate",
    "scientific": "Geometric models",
    "category": "Mathematics",
    "group": "Geometric models",
    "aliases": [
      "planispheric astrolabe",
      "stereographic projection latitude plates"
    ],
    "summary": "A planispheric astrolabe brings a sky model and a local reference grid together on a flat instrument.",
    "classification": "Mathematics · Geometric models",
    "safety": "Educational reference.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "What the example shows",
        "body": "A projection assigns positions on a sphere to positions on a plane. In a planispheric astrolabe, the moving openwork disk marks selected stars, while a plate underneath carries reference circles for a particular latitude. Rotating the movable part shows how one pattern can move with respect to the other. The instrument models a relationship in the sky rather than making the sky physically flat."
      },
      {
        "title": "How to read the evidence",
        "body": "Not every plate is useful at every latitude. This example is a historical brass instrument and its engraved lines and pointers are not a current observing chart. Reading them also depends on which plate and time reference are in use."
      }
    ],
    "facts": [
      "The movable star disk is called the rete.",
      "A stationary plate can represent a chosen horizon and latitude.",
      "A geometric projection is not a literal miniature of space."
    ],
    "sources": [
      {
        "label": "Primary reference · Geometric models",
        "url": "https://www.metmuseum.org/art/collection/search/451699"
      }
    ],
    "photo": null,
    "related": [
      "sector-proportions"
    ]
  },
  {
    "id": "tangram-equal-area",
    "title": "Why tangram shapes can share an area but not an outline",
    "scientific": "Mathematics in objects",
    "category": "Mathematics",
    "group": "Mathematics in objects",
    "aliases": [
      "tangram shapes can share an area but not an outline"
    ],
    "summary": "A tangram rearranges the same seven pieces into different figures.",
    "classification": "Mathematics · Mathematics in objects",
    "safety": "Educational reference.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "How to understand the example",
        "body": "Each piece has a fixed area. When it is moved or turned without overlap, the area stays unchanged; the final figure has the sum of the seven areas."
      },
      {
        "title": "What the example cannot tell you",
        "body": "The outside perimeter can change because different edges become internal. This holds for one physical set; enlarging a printed copy also scales the area."
      }
    ],
    "facts": [
      "A tangram has seven pieces.",
      "Moving a piece does not change its area.",
      "The same pieces can form different perimeters."
    ],
    "sources": [
      {
        "label": "Smithsonian · Tangram plane dissection",
        "url": "https://americanhistory.si.edu/collections/object/nmah_1075902"
      },
      {
        "label": "Original photograph and credits",
        "url": "https://commons.wikimedia.org/wiki/File:Tangram_(Geometric_puzzle).jpg"
      }
    ],
    "photo": null,
    "related": [
      "napier-rods",
      "pascaline-carry"
    ]
  },
  {
    "id": "napier-rods",
    "title": "How Napier’s rods organize multiplication",
    "scientific": "Mathematics in objects",
    "category": "Mathematics",
    "group": "Mathematics in objects",
    "aliases": [
      "Napier’s rods organize multiplication"
    ],
    "summary": "Numbered rods arrange products by digit and place value.",
    "classification": "Mathematics · Mathematics in objects",
    "safety": "Educational reference.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "How to understand the example",
        "body": "A rod shows multiples of its top digit. Diagonal partitions separate tens from units. Lining up rods brings the corresponding places together so that the partial values can be added."
      },
      {
        "title": "What the example cannot tell you",
        "body": "Napier also studied logarithms, but the marks on the rods are ordinary digit multiples. The process still requires placing digits correctly and handling carries."
      }
    ],
    "facts": [
      "Each rod represents a digit.",
      "Diagonal cells bring like place values together.",
      "The rods use digit products, not logarithmic steps."
    ],
    "sources": [
      {
        "label": "Science Museum Group · Napier’s Bones",
        "url": "https://collection.sciencemuseumgroup.org.uk/objects/co60130/napiers-bones"
      },
      {
        "label": "Original photograph and credits",
        "url": "https://commons.wikimedia.org/wiki/File:Napier's_Bones_circa_1700%2C_Computer_History_Museum.jpg"
      }
    ],
    "photo": null,
    "related": [
      "tangram-equal-area",
      "pascaline-carry"
    ]
  },
  {
    "id": "pascaline-carry",
    "title": "Carrying a digit in a Pascaline",
    "scientific": "Mathematics in objects",
    "category": "Mathematics",
    "group": "Mathematics in objects",
    "aliases": [
      "Carrying a digit in a Pascaline"
    ],
    "summary": "A Pascaline performs the carry operation mechanically rather than on paper.",
    "classification": "Mathematics · Mathematics in objects",
    "safety": "Educational reference.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "How to understand the example",
        "body": "In a decimal position, the next position advances as the first wheel passes from nine to zero. The result can be read through windows once the proper register is understood."
      },
      {
        "title": "What the example cannot tell you",
        "body": "Some currency models were built for accounts with nondecimal subdivisions. Do not assume all wheels on a surviving specimen represent decimal places."
      }
    ],
    "facts": [
      "A carry advances a neighboring place.",
      "Windows can display result digits.",
      "Some historic currency subdivisions were not decimal."
    ],
    "sources": [
      {
        "label": "Computer History Museum · Pascaline replica",
        "url": "https://www.computerhistory.org/revolution/artifact/48/197"
      },
      {
        "label": "Original photograph and credits",
        "url": "https://commons.wikimedia.org/wiki/File:Machine_a_Calculer_Blaise_Pascale_1642_-_Mus%C3%A9e_des_arts_et_m%C3%A9tiers.jpg"
      }
    ],
    "photo": null,
    "related": [
      "tangram-equal-area",
      "napier-rods"
    ]
  },
  {
    "id": "finite-difference-engine",
    "title": "How finite differences make a table",
    "scientific": "Mathematics in objects",
    "category": "Mathematics",
    "group": "Mathematics in objects",
    "aliases": [
      "finite differences make a table"
    ],
    "summary": "The differences between successive values can be used to extend a table.",
    "classification": "Mathematics · Mathematics in objects",
    "safety": "Educational reference.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "How to understand the example",
        "body": "The square numbers 1, 4, 9 and 16 have differences 3, 5 and 7. The differences of those differences are all 2, so the table can be extended using addition alone."
      },
      {
        "title": "What the example cannot tell you",
        "body": "The photographed construction is a later realization of Babbage’s design. It is not an assembled machine surviving from his lifetime."
      }
    ],
    "facts": [
      "Squares have constant second differences.",
      "Higher-degree polynomials can need more orders of differences.",
      "The exhibited engine was constructed after Babbage’s lifetime."
    ],
    "sources": [
      {
        "label": "Computer History Museum · How the engine works",
        "url": "https://www.computerhistory.org/babbage/howitworks"
      },
      {
        "label": "Original photograph and credits",
        "url": "https://commons.wikimedia.org/wiki/File:Babbage_Difference_Engine.jpg"
      }
    ],
    "photo": null,
    "related": [
      "tangram-equal-area",
      "napier-rods"
    ]
  },
  {
    "id": "curta-registers",
    "title": "What a Curta’s three registers keep separate",
    "scientific": "Mathematics in objects",
    "category": "Mathematics",
    "group": "Mathematics in objects",
    "aliases": [
      "a Curta’s three registers keep separate"
    ],
    "summary": "A Curta has separate places for entering numbers, displaying a result and counting turns.",
    "classification": "Mathematics · Mathematics in objects",
    "safety": "Educational reference.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "How to understand the example",
        "body": "The crank supplies mechanical motion. Shifting between decimal positions changes the weight of an operation, and a separate counter keeps track of repeated turns."
      },
      {
        "title": "What the example cannot tell you",
        "body": "The handheld cylinder does not run a digital program. Its layout is one implementation of decimal arithmetic, not a standard interface for all mechanical calculators."
      }
    ],
    "facts": [
      "A crank supplies mechanical motion.",
      "The counter and result registers are separate.",
      "Shifting the carriage changes decimal position."
    ],
    "sources": [
      {
        "label": "Science Museum Group · Curta Type II",
        "url": "https://collection.sciencemuseumgroup.org.uk/objects/co59918/curta-type-ii-hand-calculator-by-contina-ltd-mauren"
      },
      {
        "label": "Original photograph and credits",
        "url": "https://commons.wikimedia.org/wiki/File:Curta-95.jpg"
      }
    ],
    "photo": null,
    "related": [
      "tangram-equal-area",
      "napier-rods"
    ]
  },
  {
    "id": "tower-of-hanoi",
    "title": "Why the Tower of Hanoi doubles and adds one",
    "scientific": "Mathematics in objects",
    "category": "Mathematics",
    "group": "Mathematics in objects",
    "aliases": [
      "the Tower of Hanoi doubles and adds one"
    ],
    "summary": "The standard puzzle uses three pegs, with no larger disk allowed above a smaller disk.",
    "classification": "Mathematics · Mathematics in objects",
    "safety": "Educational reference.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "How to understand the example",
        "body": "The largest disk’s move needs the smaller stack out of the way. Then the smaller stack has to move back onto it. This makes the minimum twice the smaller problem plus one."
      },
      {
        "title": "What the example cannot tell you",
        "body": "With one disk the minimum is one move; with four it is fifteen. That sequence is specific to the standard rules and does not carry over automatically to extra pegs."
      }
    ],
    "facts": [
      "The standard puzzle has three pegs.",
      "Moving the largest disk separates two smaller subproblems.",
      "Four disks need at least fifteen moves in the standard puzzle."
    ],
    "sources": [
      {
        "label": "Carnegie Mellon · Recursion and Hanoi",
        "url": "https://www.cs.cmu.edu/~cburch/survey/recurse/hanoi.html"
      },
      {
        "label": "Original photograph and credits",
        "url": "https://commons.wikimedia.org/wiki/File:Domaine_de_Chanteloup%2C_jeux_5.JPG"
      }
    ],
    "photo": null,
    "related": [
      "tangram-equal-area",
      "napier-rods"
    ]
  },
  {
    "id": "catenary-chain",
    "title": "Why a hanging chain makes a catenary",
    "scientific": "Hanging curves",
    "category": "Mathematics",
    "group": "Hanging curves",
    "aliases": [
      "Hanging curves"
    ],
    "summary": "A freely hanging chain under its own weight sags into a catenary, not a parabola.",
    "classification": "Mathematics · Hanging curves",
    "safety": "Educational reference. A historical photograph does not establish present conditions or field suitability.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "A chain under its own weight",
        "body": "Gravity pulls on each part of the chain. Tension pulls along the chain, so it tilts more steeply closer to the supports. With uniform weight per unit length and no other loads, the balance produces a catenary."
      },
      {
        "title": "What changes with a deck load",
        "body": "A cable supporting a bridge deck has a different load arrangement. Under an ideal load uniform across horizontal distance its shape can be parabolic. A silhouette alone cannot tell you how a real cable is loaded."
      }
    ],
    "facts": [
      "The curve assumes a flexible chain.",
      "Unequal support heights can shift its lowest point.",
      "A shallow catenary may look like part of a parabola."
    ],
    "sources": [
      {
        "label": "IIT course material · Flexible cable under its own weight",
        "url": "https://archive.nptel.ac.in/content/storage2/courses/105101085/Slides/Module-3/Lecture-3/3.3_3.html"
      },
      {
        "label": "Original photograph and credits",
        "url": "https://commons.wikimedia.org/wiki/File:Kette_Kettenkurve_Catenary_2008_PD.JPG"
      }
    ],
    "photo": null,
    "related": [
      "football-polyhedron",
      "self-similarity-romanesco"
    ]
  },
  {
    "id": "football-polyhedron",
    "title": "Why a classic football pairs pentagons and hexagons",
    "scientific": "Solid geometry",
    "category": "Mathematics",
    "group": "Solid geometry",
    "aliases": [
      "Solid geometry"
    ],
    "summary": "A familiar stitched football resembles a truncated icosahedron, especially in the pattern of its panels.",
    "classification": "Mathematics · Solid geometry",
    "safety": "Educational reference. A historical photograph does not establish present conditions or field suitability.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "Putting two panel shapes together",
        "body": "In the ideal solid, truncating the corners of an icosahedron makes twelve pentagonal faces. The original triangular faces become twenty hexagons. The combination accounts for the familiar pattern without requiring every modern ball to use it."
      },
      {
        "title": "Where the model stops",
        "body": "A real ball’s panels and seams bow outward as the ball is inflated. The photograph shows the layout, not a solid with perfectly flat faces or exactly straight edges."
      }
    ],
    "facts": [
      "The ideal polyhedron has 32 faces.",
      "The two face shapes play different roles.",
      "The pictured layout is not universal in football manufacture."
    ],
    "sources": [
      {
        "label": "Peter G. Doyle, Dartmouth · One Ball to Rule Them All",
        "url": "https://math.dartmouth.edu/~doyle/docs/soccer/soccer.pdf"
      },
      {
        "label": "Original photograph and credits",
        "url": "https://commons.wikimedia.org/wiki/File:Bal%C3%B3n_de_f%C3%BAtbol_01.jpg"
      }
    ],
    "photo": null,
    "related": [
      "catenary-chain",
      "self-similarity-romanesco"
    ]
  },
  {
    "id": "self-similarity-romanesco",
    "title": "How a Romanesco head suggests self-similarity",
    "scientific": "Repeating shapes",
    "category": "Mathematics",
    "group": "Repeating shapes",
    "aliases": [
      "Repeating shapes"
    ],
    "summary": "Smaller florets echo the larger outline, but only over a limited span of scales.",
    "classification": "Mathematics · Repeating shapes",
    "safety": "Educational reference. A historical photograph does not establish present conditions or field suitability.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "Nested shapes",
        "body": "A Romanesco head has clusters arranged around larger cone-like shapes. Looking at a smaller part can reveal a similar shape again. That resemblance is what self-similarity describes; it need not imply that the smaller parts are exact copies."
      },
      {
        "title": "Similar is not identical",
        "body": "Mathematical fractals may have structure at arbitrarily fine scales. A real plant has a finite number of steps and physical limits. A photo of repeating shapes does not tell you the growth rules or prove an exact fractal dimension."
      }
    ],
    "facts": [
      "Similarity need not mean identical size.",
      "A real plant has a smallest meaningful scale.",
      "Repeating shapes alone do not measure fractal dimension."
    ],
    "sources": [
      {
        "label": "Azpeitia and colleagues · Primary study of cauliflower fractal forms",
        "url": "https://pubmed.ncbi.nlm.nih.gov/34244409/"
      },
      {
        "label": "Original photograph and credits",
        "url": "https://commons.wikimedia.org/wiki/File:Romanesco_broccoli_pattern.jpg"
      }
    ],
    "photo": null,
    "related": [
      "catenary-chain",
      "football-polyhedron"
    ]
  },
  {
    "id": "hyperboloid-towers",
    "title": "How straight bars can outline a curved tower",
    "scientific": "Ruled surfaces",
    "category": "Mathematics",
    "group": "Ruled surfaces",
    "aliases": [
      "Ruled surfaces"
    ],
    "summary": "A hyperboloid can be built from straight lines even though its profile curves.",
    "classification": "Mathematics · Ruled surfaces",
    "safety": "Educational reference. A historical photograph does not establish present conditions or field suitability.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "Two crossing families of lines",
        "body": "A ruled surface contains straight lines lying along it. A one-sheet hyperboloid has two line families. Bars placed along these families can cross and trace a narrow waist between wider rings."
      },
      {
        "title": "What the photograph shows",
        "body": "The photo can show a straight member following a curved overall form. It cannot establish structural soundness, and not every tower with a narrow middle is an exact hyperboloid."
      }
    ],
    "facts": [
      "A straight segment can lie within a curved surface.",
      "The two line families cross.",
      "Shape does not determine structural certification."
    ],
    "sources": [
      {
        "label": "Original Shukhov tower photograph",
        "url": "https://commons.wikimedia.org/wiki/File:Worlds_First_Hyperboloid_structure_photo_by_Sergei_Arssenev.jpg"
      },
      {
        "label": "Original photograph and credits",
        "url": "https://commons.wikimedia.org/wiki/File:World_First_Hiperboloid_structure_by_Vladimir_Shukhov.jpg"
      }
    ],
    "photo": null,
    "related": [
      "catenary-chain",
      "football-polyhedron"
    ]
  },
  {
    "id": "mobius-strip",
    "title": "Why a Möbius strip has one continuous side",
    "scientific": "A surface with a half-twist",
    "category": "Mathematics",
    "group": "Geometry",
    "aliases": [
      "A surface with a half-twist"
    ],
    "summary": "Joining the short ends of a strip after one half-twist produces a one-sided surface with one boundary.",
    "classification": "Mathematics · A surface with a half-twist",
    "safety": "Educational reference. A photograph does not verify current conditions or suitability for field use.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "Following a surface",
        "body": "Imagine a dot moving along the center of a paper band without jumping. On a Möbius strip it can return to the starting position on what would have been the opposite face of the unjoined paper. That reversal cannot happen on an ordinary untwisted band."
      },
      {
        "title": "Following the edge",
        "body": "Following an edge on a finished strip eventually visits both of the original long edges and returns to the start. Real paper has thickness, but the mathematical model treats the strip as a surface; the distinction matters when interpreting a physical photograph."
      }
    ],
    "facts": [
      "One half-twist is enough.",
      "The mathematical strip has one boundary component.",
      "An untwisted paper band has two boundary components."
    ],
    "sources": [
      {
        "label": "American Mathematical Society · Möbius strip and topology",
        "url": "https://blogs.ams.org/phdplus/2011/05/30/half-a-twist-on-a-cliche-speech/"
      }
    ],
    "photo": null,
    "related": [
      "parabolic-focus"
    ]
  },
  {
    "id": "parabolic-focus",
    "title": "Why a parabolic reflector has a focus",
    "scientific": "A geometric property of a parabola",
    "category": "Mathematics",
    "group": "Geometry",
    "aliases": [
      "A geometric property of a parabola"
    ],
    "summary": "In the ideal model, parallel rays arriving along the axis reflect through a common point.",
    "classification": "Mathematics · A geometric property of a parabola",
    "safety": "Educational reference. A photograph does not verify current conditions or suitability for field use.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "From curve to dish",
        "body": "A parabola is defined using a focus and a line called its directrix. Equal-angle reflection on its surface gives the ray-focusing property. Rotating the curve about its axis makes a bowl-shaped paraboloid that focuses in three dimensions."
      },
      {
        "title": "Where the ideal model stops",
        "body": "A real dish departs from the model because of surface alignment, the finite size of the source and changes in its direction. The photographed dish illustrates the shape; do not look at an illuminated focus or use the illustration as construction instructions."
      }
    ],
    "facts": [
      "The incoming directions must be parallel to the axis.",
      "The focus is not the same as the center of the dish.",
      "Real reflectors have a finite focal spot."
    ],
    "sources": [
      {
        "label": "NASA Madrid Deep Space Communications Complex · Parabolic antennas",
        "url": "https://www.mdscc.nasa.gov/index.php/en/antennas/"
      }
    ],
    "photo": null,
    "related": [
      "mobius-strip"
    ]
  },
  {
    "id": "hexagonal-tessellation",
    "title": "Why regular hexagons tile a floor",
    "category": "Mathematics",
    "group": "Geometry",
    "aliases": [],
    "scientific": "",
    "summary": "Regular hexagons can meet edge to edge without leaving holes on a flat surface.",
    "classification": "Mathematics · Geometry",
    "safety": "Educational reference.",
    "food": "not-applicable",
    "facts": [
      "A regular hexagon has six equal sides and six equal angles.",
      "Its interior angles are 120 degrees.",
      "Three such corners add to 360 degrees around a meeting point."
    ],
    "sections": [
      {
        "title": "How it works",
        "body": "An edge-to-edge hexagon pattern covers a plane because corners of the same size fit together exactly. Other shapes can tessellate too; the angle condition is one way to see why this particular regular polygon works."
      },
      {
        "title": "What it does and does not show",
        "body": "Real floor tiles include grout gaps and manufacturing variation. The mathematical picture describes ideal shapes, not the measurements of every physical tile."
      }
    ],
    "sources": [
      {
        "label": "MathWorld · Hexagon tiling",
        "url": "https://mathworld.wolfram.com/HexagonTiling.html"
      }
    ],
    "photo": null,
    "related": [
      "regular-dodecahedron"
    ]
  },
  {
    "id": "regular-dodecahedron",
    "title": "What makes a dodecahedron regular",
    "category": "Mathematics",
    "group": "Solid geometry",
    "aliases": [],
    "scientific": "",
    "summary": "Each of the twelve faces on a regular dodecahedron is a regular pentagon.",
    "classification": "Mathematics · Solid geometry",
    "safety": "Educational reference.",
    "food": "not-applicable",
    "facts": [
      "A regular dodecahedron has 12 faces.",
      "It has 30 edges and 20 vertices.",
      "Three pentagons meet at each vertex."
    ],
    "sections": [
      {
        "title": "How it works",
        "body": "A dodecahedron is any polyhedron with twelve faces. The regular example is more specific: all faces have the same regular shape and sit in equivalent positions. Counting five edges per face and then dividing by two gives thirty distinct edges."
      },
      {
        "title": "What it does and does not show",
        "body": "A twelve-sided die is a familiar model, but the mathematical symmetry alone does not prove any real die is balanced. Wear, shape tolerances and small material differences can matter."
      }
    ],
    "sources": [
      {
        "label": "MathWorld · Regular dodecahedron",
        "url": "https://mathworld.wolfram.com/RegularDodecahedron.html"
      }
    ],
    "photo": null,
    "related": [
      "hexagonal-tessellation"
    ]
  },
  {
    "id": "galton-board-distribution",
    "title": "How a Galton board builds a distribution",
    "category": "Mathematics",
    "group": "Probability",
    "aliases": [],
    "scientific": "",
    "summary": "Beads falling past rows of pegs collect into piles whose heights show the distribution of outcomes.",
    "classification": "Mathematics · Probability",
    "safety": "Educational reference.",
    "food": "not-applicable",
    "facts": [
      "Each row can create a left or right deflection in the simple model.",
      "More left-right sequences end near the middle than at an extreme.",
      "A real board may bend the probabilities away from the ideal case."
    ],
    "sections": [
      {
        "title": "How it works",
        "body": "In a symmetric ideal model, each peg gives the bead two equally likely next positions. The final column records the net effect of all those deflections. Several sequences can reach the same middle column; only a very limited set reaches an edge."
      },
      {
        "title": "What it does and does not show",
        "body": "A pile of beads suggests a distribution but does not establish exact probabilities without a large sample and a check for bias. The apparent bell outline is not a promise about every run."
      }
    ],
    "sources": [
      {
        "label": "MathWorld · Galton board",
        "url": "https://mathworld.wolfram.com/GaltonBoard.html"
      }
    ],
    "photo": null,
    "related": [
      "regular-dodecahedron"
    ]
  },
  {
    "id": "abacus-place-value",
    "title": "Place value on a soroban",
    "category": "Mathematics",
    "group": "Number representation",
    "aliases": [
      "Japanese abacus",
      "counting beads",
      "decimal place value"
    ],
    "summary": "A soroban represents a number by assigning different place values to its rods.",
    "facts": [
      "An empty rod can represent zero.",
      "Other abacuses have different bead arrangements.",
      "Place determines the value of a bead pattern."
    ],
    "related": [
      "si-prefixes"
    ],
    "scientific": "Read number positions on a Japanese abacus",
    "classification": "Mathematics · Number representation",
    "safety": "Educational reference.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "How it works",
        "body": "On a typical modern soroban a bead touching the bar counts; four beads on one side are worth one unit each and the single bead on the opposite side is worth five units on that rod. Moving one rod toward the higher-place side multiplies the meaning of the same bead pattern by ten."
      },
      {
        "title": "Example and limits",
        "body": "Six units can be represented with the five-bead and a one-bead. The same pattern in the tens place means sixty. The absolute unit position depends on how the calculation is set up."
      }
    ],
    "sources": [
      {
        "label": "Smithsonian · The Japanese abacus",
        "url": "https://www.si.edu/spotlight/the-abacus-the-numeral-frame-and-counters/the-japanese-abacus"
      }
    ],
    "photo": null
  },
  {
    "id": "slide-rule-logarithms",
    "title": "Why a slide rule can multiply",
    "category": "Mathematics",
    "group": "Mathematical instruments",
    "aliases": [
      "logarithms",
      "log scales",
      "mechanical calculator"
    ],
    "summary": "A standard slide rule multiplies by adding two distances laid out on logarithmic scales.",
    "facts": [
      "Logarithmic spacing is not uniform in the numbers written on it.",
      "Different scale pairs support different operations.",
      "The technique was useful before electronic calculators became common."
    ],
    "related": [
      "ratio-scale-models"
    ],
    "scientific": "Combining distances on logarithmic scales",
    "classification": "Mathematics · Mathematical instruments",
    "safety": "Educational reference.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "How it works",
        "body": "Distances along those scales are proportional to the logarithm of the marked number. Sliding one scale by the distance for one factor and looking for the distance for another factor represents the sum of their logarithms. The digit sequence read from the rule corresponds to their product."
      },
      {
        "title": "Example and limits",
        "body": "Many slide rules do not tell the user where the decimal point belongs. A rough estimate of the size of the answer provides that missing information, while the physical spacing and readable marks limit precision."
      }
    ],
    "sources": [
      {
        "label": "Smithsonian · Linear slide rules",
        "url": "https://americanhistory.si.edu/collections/object-groups/slide-rules/linear-slide-rules"
      }
    ],
    "photo": null
  },
  {
    "id": "polar-planimeter-area",
    "title": "A planimeter measures the area inside a line",
    "category": "Mathematics",
    "group": "Mathematical instruments",
    "aliases": [
      "polar planimeter",
      "area measurement",
      "tracing wheel"
    ],
    "summary": "A polar planimeter estimates the area enclosed by a traced boundary on a flat drawing.",
    "facts": [
      "A perimeter and an area have different units.",
      "Calibration governs conversion from a reading to area.",
      "Tracing direction can change the sign of the reading."
    ],
    "related": [
      "ratio-scale-models",
      "reading-contour-lines"
    ],
    "scientific": "An analog instrument for irregular outlines",
    "classification": "Mathematics · Mathematical instruments",
    "safety": "Educational reference.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "How it works",
        "body": "A mechanical polar planimeter uses an anchored arm and a tracing arm. As the pointer follows a closed curve, motion of a small measuring wheel accumulates a signed reading. Its relation to area depends on the instrument’s setting and how it is used."
      },
      {
        "title": "Example and limits",
        "body": "Tracing an irregular drawn shape measures its area on the drawing, not the distance around it. Converting to a real mapped area requires the appropriate squared scale factor and does not remove distortion already present in the drawing."
      }
    ],
    "sources": [
      {
        "label": "Smithsonian · Planimeters",
        "url": "https://www.americanhistory.si.edu/collections/object-groups/planimeters"
      }
    ],
    "photo": null
  }
];

export const subjectEntries: Entry[] = [...articles, ...coreEntries([
{id:'ratio-scale-models',title:'Ratios and scale models',topic:'Proportional lengths',category:'Mathematics',group:'Ratios and measurement',aliases:['scale factor','similar figures','unit ratio'],summary:'A scale factor multiplies corresponding lengths by a constant ratio.',body:'Write a scale ratio with matching units before converting. A 1:100 model means one unit on the model represents 100 of the same units on the object. Similar shapes keep their corresponding angles even though the lengths change. Area and volume do not scale in the same way as length.',example:'If a 1:100 floor plan shows a 3.5 cm wall, its represented length is 350 cm, or 3.5 m. If a drawing is printed at half size, check its scale bar rather than relying on the original printed ratio.',facts:['1:100 is a length ratio, not an area ratio.','Doubling both sides of a square quadruples its area.','A scale bar shrinks with the drawing when it is resized uniformly.'],refs:reference('OpenStax Elementary Algebra · Proportion and similar figures','https://openstax.org/books/elementary-algebra-2e/pages/8-7-solve-proportion-and-similar-figure-applications'),related:['reading-contour-lines','si-prefixes']},
{id:'si-prefixes',title:'Metric prefixes without guesswork',topic:'Powers of ten in measurement',category:'Mathematics',group:'Ratios and measurement',aliases:['kilo','milli','micro','metric conversion','SI units'],summary:'An SI prefix scales a unit by a specified power of ten, and its symbol is case-sensitive.',body:'Kilo means one thousand, milli means one thousandth, and micro means one millionth. Put the prefix symbol directly beside the unit symbol and leave a space between the number and the combined symbol. The difference between m and M matters: milli means 10⁻³ and mega means 10⁶.',example:'A length of 2.5 m is 2,500 mm. For area, apply the factor in both dimensions: one square metre equals one million square millimetres.',facts:['The prefix micro uses the symbol μ.','A kilometre contains a thousand metres.','Unit prefixes do not change the physical quantity.'],refs:si,related:['ratio-scale-models','measurement-resolution']}
])];
