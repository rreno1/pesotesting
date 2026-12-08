import {coreEntries, chem, reference} from '../shared';
import type {Entry} from '../../catalog';
const articles: Entry[] = [
  {
    "id": "jadeite-thin-section",
    "title": "Why a jadeite slide is a different kind of museum object",
    "scientific": "Mineral specimen preparation",
    "category": "Chemistry",
    "group": "Mineral specimen preparation",
    "aliases": [
      "jadeite thin section"
    ],
    "summary": "A thin rock specimen on glass can preserve a view of internal grains that a polished surface cannot show.",
    "classification": "Chemistry · Mineral specimen preparation",
    "safety": "Educational reference.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "What the example shows",
        "body": "The Met records a jadeite section mounted in a microscope slide. Its photograph shows a group of mounted specimens in labeled glass carriers. Cutting a thin slice makes parts of a rock sample visible under transmitted light, but the slide and the stone remain distinct materials."
      },
      {
        "title": "How to read the evidence",
        "body": "A group photograph documents the physical carriers; it is not the view under a microscope and cannot identify every slide independently. The named specimen is verified by the museum record, not by guessing from the color of the glass."
      }
    ],
    "facts": [
      "The record identifies the rock material as jadeite.",
      "A museum photograph of slides is not a micrograph.",
      "Labels help preserve a specimen's identity when pieces look similar from a distance."
    ],
    "sources": [
      {
        "label": "Primary reference · Mineral specimen preparation",
        "url": "https://www.metmuseum.org/art/collection/search/62131"
      }
    ],
    "photo": null,
    "related": []
  },
  {
    "id": "galena-sphalerite",
    "title": "How galena and sphalerite can grow together",
    "scientific": "Sulfide minerals",
    "category": "Chemistry",
    "group": "Sulfide minerals",
    "aliases": [
      "galena sphalerite"
    ],
    "summary": "A single specimen can hold distinct minerals whose formulas both contain sulfur.",
    "classification": "Chemistry · Sulfide minerals",
    "safety": "Educational reference.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "What the example shows",
        "body": "The specimen photograph shows silvery galena cubes beside smaller red-brown sphalerite crystals. Galena is lead sulfide, PbS; sphalerite is zinc sulfide, ZnS, with other elements able to substitute in its crystal structure. The names do not denote one homogeneous mixture."
      },
      {
        "title": "How to read the evidence",
        "body": "Separate crystal faces and different lusters are useful evidence in this documented specimen, not proof from an unlabeled photo. Lead-bearing specimens are not for handling or experimenting with based on a picture."
      }
    ],
    "facts": [
      "A hand specimen can contain more than one mineral.",
      "Galena has a metallic luster in this photo.",
      "A shared sulfur component does not mean the two structures or properties match."
    ],
    "sources": [
      {
        "label": "Primary reference · Sulfide minerals",
        "url": "https://ngmdb.usgs.gov/docs/pamphlets/2446_t.pdf#page=9"
      },
      {
        "label": "Original photograph and credits",
        "url": "https://commons.wikimedia.org/wiki/File:Galena-Sphalerite-244295.jpg"
      }
    ],
    "photo": null,
    "related": [
      "rhodochrosite-stalactites",
      "mineral-streaks"
    ]
  },
  {
    "id": "rhodochrosite-stalactites",
    "title": "Why a manganese carbonate specimen can look like a stalactite",
    "scientific": "Carbonate minerals",
    "category": "Chemistry",
    "group": "Carbonate minerals",
    "aliases": [
      "rhodochrosite stalactites"
    ],
    "summary": "A mineral's composition and the shape in which it grew tell different stories.",
    "classification": "Chemistry · Carbonate minerals",
    "safety": "Educational reference.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "What the example shows",
        "body": "The photograph documents a pink, free-standing rhodochrosite specimen from the Capillitas deposit in Argentina, with elongated growths crossing each other. Rhodochrosite is manganese carbonate, MnCO₃. The label describes the phase; stalactitic describes the form, not a second chemical substance."
      },
      {
        "title": "How to read the evidence",
        "body": "Stalactite-like growth also occurs in other minerals. Neither the pink color nor the outline alone identifies a specimen, and this photograph cannot establish the precise growth history of each lobe."
      }
    ],
    "facts": [
      "Cave-like forms are not limited to calcite.",
      "Rhodochrosite contains carbonate, not sulfide.",
      "The example is from a named specimen locality, not an illustration of all occurrences."
    ],
    "sources": [
      {
        "label": "Primary reference · Carbonate minerals",
        "url": "https://pubs.usgs.gov/pp/0319/report.pdf#page=49"
      },
      {
        "label": "Original photograph and credits",
        "url": "https://commons.wikimedia.org/wiki/File:Rhodochrosite-61090.jpg"
      }
    ],
    "photo": null,
    "related": [
      "galena-sphalerite",
      "mineral-streaks"
    ]
  },
  {
    "id": "mineral-streaks",
    "title": "Why a mineral's streak can look unlike its surface",
    "scientific": "Mineral properties",
    "category": "Chemistry",
    "group": "Mineral properties",
    "aliases": [
      "mineral streaks"
    ],
    "summary": "An existing powder trace and a mineral crystal can show different colors.",
    "classification": "Chemistry · Mineral properties",
    "safety": "Educational reference.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "What the example shows",
        "body": "Streak is the visible color of a fine powder, while surface color is the light returned by a whole specimen. In the photograph, pale tiles and mineral samples make this distinction visible: metallic pyrite and pink rhodochrosite need not leave traces that resemble their unbroken faces."
      },
      {
        "title": "How to read the evidence",
        "body": "A tested reference specimen helps with comparison, but no one should scratch or grind unidentified materials. A mark can also be contamination from a tile or an earlier sample."
      }
    ],
    "facts": [
      "The same mineral can look different as a bulk surface or powder.",
      "Metallic luster describes surface reflection, not powder color.",
      "Streak is one observation alongside hardness and breakage."
    ],
    "sources": [
      {
        "label": "Primary reference · Mineral properties",
        "url": "https://courses.washington.edu/ess210/Laboratory_files/04Lab_MineralIdentification.pdf#page=2"
      },
      {
        "label": "Original photograph and credits",
        "url": "https://commons.wikimedia.org/wiki/File:Streak_plate_with_Pyrite_and_Rhodochrosite.jpg"
      }
    ],
    "photo": null,
    "related": [
      "galena-sphalerite",
      "rhodochrosite-stalactites"
    ]
  },
  {
    "id": "malachite-bands",
    "title": "Why polished malachite shows green bands",
    "scientific": "Mineral structures",
    "category": "Chemistry",
    "group": "Mineral structures",
    "aliases": [
      "malachite bands"
    ],
    "summary": "A polished cut through malachite can reveal layering invisible on a rough surface.",
    "classification": "Chemistry · Mineral structures",
    "safety": "Educational reference.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "What the example shows",
        "body": "Malachite is a copper carbonate hydroxide. Some specimens grow in rounded masses as minerals accumulate on a surface. Cutting across those masses can make the successive green layers look like curved stripes or rings, depending on the orientation of the slice."
      },
      {
        "title": "How to read the evidence",
        "body": "Light and dark bands are a record of visible growth texture, not a reliable test for where a specimen came from or the conditions of each layer. The polish makes the surface easier to see but did not create the green mineral itself. The photo cannot authenticate an unknown object."
      }
    ],
    "facts": [
      "Malachite contains copper.",
      "The bands are viewed in cross-section.",
      "A polished face does not show the mineral’s original surface shape."
    ],
    "sources": [
      {
        "label": "Primary reference · Mineral structures",
        "url": "https://pubs.usgs.gov/of/2003/ofr-03-395/DESCRIPT/M/malachite_hs254.html"
      },
      {
        "label": "Original photograph and credits",
        "url": "https://commons.wikimedia.org/wiki/File:Polished_malachite.jpg"
      }
    ],
    "photo": null,
    "related": [
      "aragonite-structure",
      "fluorite-fluorescence"
    ]
  },
  {
    "id": "aragonite-structure",
    "title": "Why aragonite and calcite share a formula but not a crystal structure",
    "scientific": "Mineral structures",
    "category": "Chemistry",
    "group": "Mineral structures",
    "aliases": [
      "aragonite structure"
    ],
    "summary": "Calcium carbonate can assemble into more than one repeating arrangement of atoms.",
    "classification": "Chemistry · Mineral structures",
    "safety": "Educational reference.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "What the example shows",
        "body": "Aragonite and calcite both contain calcium carbonate. They are polymorphs: their atoms form different repeating structures. In the photographed aragonite specimen, the cluster shows many apparently six-sided forms, although aragonite’s crystal system is orthorhombic. Repeated twinning can produce an outline with misleading apparent symmetry."
      },
      {
        "title": "How to read the evidence",
        "body": "A silhouette or color is not enough to distinguish the two minerals in every specimen. A laboratory method such as diffraction can distinguish how atoms are arranged rather than guessing from the outside shape."
      }
    ],
    "facts": [
      "Both minerals have formula CaCO₃.",
      "Crystal shape and crystal structure are related but not interchangeable.",
      "The specimen is an aragonite cluster from Morocco."
    ],
    "sources": [
      {
        "label": "Primary reference · Mineral structures",
        "url": "https://www.si.edu/object/aragonite-var-flos-ferri%3Anmnhmineralsciences_1159753"
      },
      {
        "label": "Original photograph and credits",
        "url": "https://commons.wikimedia.org/wiki/File:Aragonite-38185.jpg"
      }
    ],
    "photo": null,
    "related": [
      "malachite-bands",
      "fluorite-fluorescence"
    ]
  },
  {
    "id": "fluorite-fluorescence",
    "title": "Why some fluorite glows under ultraviolet light",
    "scientific": "Mineral optics",
    "category": "Chemistry",
    "group": "Mineral optics",
    "aliases": [
      "fluorite fluorescence"
    ],
    "summary": "Some regions of a fluorite specimen can emit visible light when excited by ultraviolet radiation.",
    "classification": "Chemistry · Mineral optics",
    "safety": "Educational reference.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "What the example shows",
        "body": "Fluorescence begins when a material absorbs energy from incoming light. When parts of the material release some energy as visible light, colors can show up that are difficult to see in ordinary illumination. A single specimen can contain zones that respond differently because of variations in composition or defects in its crystal structure."
      },
      {
        "title": "How to read the evidence",
        "body": "Not all fluorite fluoresces, and other minerals do. A glow does not by itself identify either the mineral or the cause of the light in that sample. The photograph records an observed response; it is not guidance to use an ultraviolet lamp."
      }
    ],
    "facts": [
      "Fluorite is calcium fluoride.",
      "Fluorescence is visible emission after excitation.",
      "Visible color under ordinary light and light emitted under excitation are different observations."
    ],
    "sources": [
      {
        "label": "Primary reference · Mineral optics",
        "url": "https://www.amnh.org/exhibitions/permanent/gems-minerals"
      },
      {
        "label": "Original photograph and credits",
        "url": "https://commons.wikimedia.org/wiki/File:Fluorite_fluorescence.jpg"
      }
    ],
    "photo": null,
    "related": [
      "malachite-bands",
      "aragonite-structure"
    ]
  },
  {
    "id": "gypsum-desert-rose",
    "title": "How gypsum can form a desert rose",
    "scientific": "Mineral structures",
    "category": "Chemistry",
    "group": "Mineral structures",
    "aliases": [
      "gypsum desert rose"
    ],
    "summary": "A desert rose is a patterned cluster of mineral crystals, not a dried flower.",
    "classification": "Chemistry · Mineral structures",
    "safety": "Educational reference.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "What the example shows",
        "body": "Where water carrying dissolved minerals moves through sediment and evaporates, crystals can grow in and around sand. Plates of gypsum can intersect and spread outward into a rosette. Sand grains can become enclosed in the growing crystal mass, giving the specimen a rough surface and color quite different from clear gypsum."
      },
      {
        "title": "How to read the evidence",
        "body": "The rosette shape does not establish the composition. Baryte and gypsum can both occur in specimens called desert roses. This museum sample is identified as gypsum, and the cover is an example of its shape, not a field-identification test."
      }
    ],
    "facts": [
      "Gypsum is a hydrated calcium sulfate.",
      "A ring of intersecting plates gives the cluster its flower-like shape.",
      "Desert rose is a descriptive name rather than a unique mineral species."
    ],
    "sources": [
      {
        "label": "Primary reference · Mineral structures",
        "url": "https://www.nps.gov/whsa/learn/gypsum.htm"
      },
      {
        "label": "Original photograph and credits",
        "url": "https://commons.wikimedia.org/wiki/File:Iziko_Mineral_Desert_rose_gypsum_crystals.JPG"
      }
    ],
    "photo": null,
    "related": [
      "malachite-bands",
      "aragonite-structure"
    ]
  },
  {
    "id": "gypsum-homestake-vein",
    "title": "A calcium-sulfate vein on Mars",
    "scientific": "Minerals and evidence",
    "category": "Chemistry",
    "group": "Minerals and evidence",
    "aliases": [
      "gypsum Homestake vein",
      "Mars calcium sulfate"
    ],
    "summary": "Opportunity measured calcium and sulfur in a light mineral vein, evidence consistent with gypsum.",
    "classification": "Chemistry · Minerals and evidence",
    "safety": "Educational reference.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "What the observation shows",
        "body": "A mineral vein fills an opening in another rock. In Homestake, a narrow light band crosses the darker host material near the rim of Endeavour Crater. Measurements found calcium and sulfur together, which made calcium sulfate a reasonable interpretation. Gypsum is calcium sulfate with water in its crystal structure."
      },
      {
        "title": "How to read the evidence",
        "body": "The contrasting band can be seen with a camera; identifying what the band contains requires chemical measurements. The cover is a mosaic of close photographs, not a view of water or a direct measurement of the mineral’s hydration."
      }
    ],
    "facts": [
      "Opportunity studied Homestake in November 2011.",
      "The vein was roughly a thumb wide.",
      "Calcium and sulfur enrichments support the interpretation but are not visible colors in this photograph."
    ],
    "sources": [
      {
        "label": "NASA Science · NASA Photojournal PIA15035",
        "url": "https://science.nasa.gov/photojournal/close-up-view-of-homestake-vein/"
      },
      {
        "label": "NASA Photojournal · Independent color view of Homestake from the rover",
        "url": "https://science.nasa.gov/photojournal/homestake-vein-in-color/"
      }
    ],
    "photo": null,
    "related": [
      "hematite-martian-concretions"
    ]
  },
  {
    "id": "hematite-martian-concretions",
    "title": "Opportunity’s hematite-rich Martian spheres",
    "scientific": "Minerals and evidence",
    "category": "Chemistry",
    "group": "Minerals and evidence",
    "aliases": [
      "Mars hematite blueberries"
    ],
    "summary": "Mineral concretions nicknamed blueberries helped establish that water once affected rocks near the rover’s landing area.",
    "classification": "Chemistry · Minerals and evidence",
    "safety": "Educational reference.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "What the observation shows",
        "body": "A concretion is a concentrated body of mineral matter that can form within sediment. Opportunity found many small round examples near Fram Crater. Instruments showed the spheres were rich in hematite, an iron oxide. Their chemistry, shape, and setting together made them useful evidence when researchers investigated how ancient water altered the area."
      },
      {
        "title": "How to read the evidence",
        "body": "Spherical shape alone is not proof of a watery origin and hematite can form in more than one setting. The visible colors were combined from rover camera data; the familiar nickname does not mean the spheres are actually blue or biological."
      }
    ],
    "facts": [
      "The close view spans only about three centimeters.",
      "Most of the largest-looking objects are just millimeters across.",
      "The color layer uses a different camera from the microscopic view."
    ],
    "sources": [
      {
        "label": "NASA Science · NASA Photojournal PIA19113",
        "url": "https://science.nasa.gov/photojournal/martian-concretions-near-fram-crater/"
      }
    ],
    "photo": null,
    "related": [
      "gypsum-homestake-vein"
    ]
  },
  {
    "id": "pyrite-cubes",
    "title": "Why pyrite can grow in cubes",
    "scientific": "Crystal form",
    "category": "Chemistry",
    "group": "Crystal form",
    "aliases": [
      "Crystal form"
    ],
    "summary": "Pyrite can grow as cubes, but crystals of the same mineral can take other shapes.",
    "classification": "Chemistry · Crystal form",
    "safety": "Educational reference. Do not use a photograph to certify field suitability or current conditions.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "What the structure or instrument shows",
        "body": "Pyrite is an iron sulfide with an ordered crystal structure. Under some conditions its external faces form a cube; other growth conditions give different proportions or other faces. The photographed specimen is an example, not a universal rule."
      },
      {
        "title": "What this example cannot tell you",
        "body": "Brassy color or a square face is not enough to identify an unknown mineral. Identification normally combines several independent observations and a reliable specimen record."
      }
    ],
    "facts": [
      "Pyrite contains iron and sulfur.",
      "A mineral can have more than one external habit.",
      "A cubic outline alone does not identify pyrite."
    ],
    "sources": [
      {
        "label": "Smithsonian National Museum of Natural History · Pyrite",
        "url": "https://naturalhistory.si.edu/explore/collections/geogallery/10026573"
      },
      {
        "label": "Original photograph and credits",
        "url": "https://commons.wikimedia.org/wiki/File:NM_Pyrite_Cubes.jpg"
      }
    ],
    "photo": null,
    "related": [
      "muscovite-sheets",
      "density-hydrometer"
    ]
  },
  {
    "id": "muscovite-sheets",
    "title": "Why muscovite splits into thin sheets",
    "scientific": "Mineral cleavage",
    "category": "Chemistry",
    "group": "Mineral cleavage",
    "aliases": [
      "Mineral cleavage"
    ],
    "summary": "Muscovite is a mica with a strongly preferred direction of cleavage.",
    "classification": "Chemistry · Mineral cleavage",
    "safety": "Educational reference. Do not use a photograph to certify field suitability or current conditions.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "What the structure or instrument shows",
        "body": "The mineral’s structure separates more readily parallel to its sheets than across them. Breaking along this direction can leave thin, flexible pieces with relatively smooth broad faces. Cleavage describes a regular tendency imposed by the structure."
      },
      {
        "title": "What this example cannot tell you",
        "body": "A layered-looking object need not be a mica. The photograph is a documented example, not a guide for identifying a mineral by appearance alone."
      }
    ],
    "facts": [
      "Muscovite is one kind of mica.",
      "Cleavage has preferred directions.",
      "Thin sheets can have different appearances from thick pieces."
    ],
    "sources": [
      {
        "label": "U.S. Geological Survey · Commercial sheet muscovite",
        "url": "https://pubs.usgs.gov/pp/0225/report.pdf#page=11"
      },
      {
        "label": "Original photograph and credits",
        "url": "https://commons.wikimedia.org/wiki/File:Muscovite_mica.jpg"
      }
    ],
    "photo": null,
    "related": [
      "pyrite-cubes",
      "density-hydrometer"
    ]
  },
  {
    "id": "density-hydrometer",
    "title": "Why a hydrometer floats at different depths",
    "scientific": "Liquid density",
    "category": "Chemistry",
    "group": "Liquid density",
    "aliases": [
      "Liquid density"
    ],
    "summary": "A hydrometer is a floating instrument with a scale along its stem.",
    "classification": "Chemistry · Liquid density",
    "safety": "Educational reference. Do not use a photograph to certify field suitability or current conditions.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "What the structure or instrument shows",
        "body": "For the same hydrometer, a denser liquid provides the necessary buoyancy with less displaced volume, so the instrument floats higher. Calibrated marks translate the float position into a density or a value defined for a particular application."
      },
      {
        "title": "What this example cannot tell you",
        "body": "Temperature, bubbles and the point at which the scale is read can affect the result. Instruments with different scales are not interchangeable."
      }
    ],
    "facts": [
      "The instrument floats freely in the liquid.",
      "A denser liquid supports it at a shallower depth.",
      "The calibration specifies conditions and units."
    ],
    "sources": [
      {
        "label": "NIST · Hydrometer calibration reference",
        "url": "https://www.nist.gov/publications/nist-calibration-services-hydrometers"
      },
      {
        "label": "Original photograph and credits",
        "url": "https://commons.wikimedia.org/wiki/File:Laboratory_Hydrometer_test.jpg"
      }
    ],
    "photo": null,
    "related": [
      "pyrite-cubes",
      "muscovite-sheets"
    ]
  },
  {
    "id": "volumetric-flask-mark",
    "title": "What the ring on a volumetric flask means",
    "scientific": "Laboratory glassware",
    "category": "Chemistry",
    "group": "Laboratory glassware",
    "aliases": [
      "Laboratory glassware"
    ],
    "summary": "A volumetric flask typically has a single mark for a specified contained volume.",
    "classification": "Chemistry · Laboratory glassware",
    "safety": "Educational reference. Do not use a photograph to certify field suitability or current conditions.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "What the structure or instrument shows",
        "body": "The narrow neck makes a small volume change produce a more visible change in liquid height. Where a flask is marked for containing liquid, its number refers to what is in the flask at the defined reference conditions, not necessarily to what drains out."
      },
      {
        "title": "What this example cannot tell you",
        "body": "Confirm the markings and glassware class rather than judging precision by its outline. This entry is about reading the instrument’s purpose, not preparing a chemical mixture."
      }
    ],
    "facts": [
      "There is normally one main calibration mark.",
      "The mark applies under specified conditions.",
      "Contained and delivered volumes are different concepts."
    ],
    "sources": [
      {
        "label": "NIST · Liquid volume calibration service",
        "url": "https://www.nist.gov/publications/nist-calibration-services-liquid-volume"
      },
      {
        "label": "Original photograph and credits",
        "url": "https://commons.wikimedia.org/wiki/File:Volumetric_flask.jpg"
      }
    ],
    "photo": null,
    "related": [
      "pyrite-cubes",
      "muscovite-sheets"
    ]
  },
  {
    "id": "graphite-layers",
    "title": "Why graphite is called a layered form of carbon",
    "scientific": "Carbon allotropes",
    "category": "Chemistry",
    "group": "Carbon allotropes",
    "aliases": [
      "Carbon allotropes"
    ],
    "summary": "Graphite contains stacked sheets with carbon atoms arranged in hexagons.",
    "classification": "Chemistry · Carbon allotropes",
    "safety": "Educational reference. A historical photograph does not establish present conditions or field suitability.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "Bonds in a sheet",
        "body": "Within a sheet, each carbon is bonded to neighbors in a repeating planar structure. Stacking those sheets produces graphite’s three-dimensional crystal. The sheets interact differently across the layers than within one layer."
      },
      {
        "title": "Specimen versus atomic structure",
        "body": "An elemental composition alone does not specify structure: both graphite and diamond are carbon, with atoms joined in different arrangements. A specimen photograph shows plates and texture, not individual atoms or proof of purity."
      }
    ],
    "facts": [
      "Graphene is a single sheet of the lattice.",
      "Graphite consists of stacked sheets.",
      "An allotrope is a structural form of an element."
    ],
    "sources": [
      {
        "label": "IUPAC Gold Book · Graphite",
        "url": "https://goldbook.iupac.org/terms/view/G02684"
      },
      {
        "label": "Original photograph and credits",
        "url": "https://commons.wikimedia.org/wiki/File:Graphite-tmu13c.jpg"
      }
    ],
    "photo": null,
    "related": []
  },
  {
    "id": "zinc-galvanizing",
    "title": "What spangle tells you about galvanized steel",
    "scientific": "A patterned zinc surface",
    "category": "Chemistry",
    "group": "Materials and compounds",
    "aliases": [
      "A patterned zinc surface"
    ],
    "summary": "Some galvanized surfaces show visible crystal patterns where a zinc-bearing coating solidified.",
    "classification": "Chemistry · A patterned zinc surface",
    "safety": "Educational reference. A photograph does not verify current conditions or suitability for field use.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "Where the pattern comes from",
        "body": "The patches of different brightness are called spangle. They can reflect light differently because their crystal orientations differ. Visible spangle varies with the coating and processing; many galvanized products appear uniform rather than patterned."
      },
      {
        "title": "What appearance cannot verify",
        "body": "A photograph of spangle does not answer whether the coating still protects a particular component or meets a specification. Surface appearance and coating thickness are separate properties. Check the manufacturer’s information rather than using brightness as a thickness estimate."
      }
    ],
    "facts": [
      "Spangle is not a property of every galvanized finish.",
      "Orientations can change the appearance in light.",
      "A visual pattern does not prove corrosion resistance."
    ],
    "sources": [
      {
        "label": "American Galvanizers Association · Controlling spangle",
        "url": "https://galvanizeit.org/knowledgebase/article/controlling-spangle-influences"
      }
    ],
    "photo": null,
    "related": [
      "hydrated-copper-sulfate"
    ]
  },
  {
    "id": "hydrated-copper-sulfate",
    "title": "Why copper sulfate pentahydrate is blue",
    "scientific": "Water in a crystal lattice",
    "category": "Chemistry",
    "group": "Materials and compounds",
    "aliases": [
      "Water in a crystal lattice"
    ],
    "summary": "The familiar blue crystals contain water as part of their solid structure.",
    "classification": "Chemistry · Water in a crystal lattice",
    "safety": "Educational reference. A photograph does not verify current conditions or suitability for field use.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "Water in the lattice",
        "body": "Pentahydrate means five water molecules per formula unit in this compound. Interactions around copper change the wavelengths the material absorbs; water in the crystal is part of the chemical context, not drops clinging to the outside."
      },
      {
        "title": "Color is not identification",
        "body": "Color is a clue, not a reliable identity test. Several materials are blue, and copper sulfate forms other hydrates. Treat a labeled specimen as a laboratory material; do not taste, handle casually or use unidentified blue solids for an experiment."
      }
    ],
    "facts": [
      "A hydrate has a specified proportion of water.",
      "The blue form is not the only form of copper sulfate.",
      "Appearance cannot uniquely identify a sample."
    ],
    "sources": [
      {
        "label": "PubChem · Copper sulfate pentahydrate",
        "url": "https://pubchem.ncbi.nlm.nih.gov/compound/24463"
      }
    ],
    "photo": null,
    "related": [
      "zinc-galvanizing"
    ]
  },
  {
    "id": "brick-efflorescence",
    "title": "Why salt appears on brick",
    "category": "Chemistry",
    "group": "Materials chemistry",
    "aliases": [],
    "scientific": "",
    "summary": "Water can carry dissolved salts to a wall’s surface, where drying leaves a pale deposit.",
    "classification": "Chemistry · Materials chemistry",
    "safety": "Educational reference.",
    "food": "not-applicable",
    "facts": [
      "The deposit may come from materials around the brick.",
      "Moisture can dissolve and transport salts.",
      "A pale stain by itself does not identify the salt."
    ],
    "sections": [
      {
        "title": "How it works",
        "body": "Water moving through porous masonry can dissolve salts from the brick, mortar, soil or other adjacent material. At an exposed face water evaporates; dissolved material can remain and crystallize. This is called efflorescence."
      },
      {
        "title": "What it does and does not show",
        "body": "A white deposit is an observation, not a diagnosis of the source of dampness. Identifying it reliably can require examining the wall’s materials, location and moisture history."
      }
    ],
    "sources": [
      {
        "label": "Brick Industry Association · Technical Note 23A",
        "url": "https://www.gobrick.com/media/file/23a-tn23a.pdf"
      }
    ],
    "photo": null,
    "related": [
      "rock-salt-crystals"
    ]
  },
  {
    "id": "why-iron-rusts",
    "title": "Why iron rusts",
    "category": "Chemistry",
    "group": "Materials chemistry",
    "aliases": [],
    "scientific": "",
    "summary": "Rust is a group of corrosion products that can build up when exposed iron reacts in damp conditions.",
    "classification": "Chemistry · Materials chemistry",
    "safety": "Educational reference.",
    "food": "not-applicable",
    "facts": [
      "Oxygen and moisture participate in ordinary rusting.",
      "Rust can occupy more space than the metal it replaces.",
      "Rust on the outside does not reveal remaining strength."
    ],
    "sections": [
      {
        "title": "How it works",
        "body": "Rusting is an electrochemical process: one region of the iron surface loses electrons and a reaction involving oxygen uses them elsewhere. Water helps ionic movement. The rough orange and brown products are not just a film of dirt."
      },
      {
        "title": "What it does and does not show",
        "body": "A visibly rusted chain may have lost metal below the surface; a photograph cannot establish load capacity. Iron corrosion differs chemically from the green patina often seen on copper."
      }
    ],
    "sources": [
      {
        "label": "OpenStax · Corrosion",
        "url": "https://openstax.org/books/chemistry-2e/pages/17-6-corrosion"
      }
    ],
    "photo": null,
    "related": [
      "copper-patina"
    ]
  },
  {
    "id": "copper-patina",
    "title": "Green patina on copper",
    "category": "Chemistry",
    "group": "Materials chemistry",
    "aliases": [],
    "scientific": "",
    "summary": "Weathered copper can develop a green surface layer whose chemistry depends on its environment.",
    "classification": "Chemistry · Materials chemistry",
    "safety": "Educational reference.",
    "food": "not-applicable",
    "facts": [
      "A patina forms on exposed copper.",
      "The surface color is not the color of freshly cut copper.",
      "Different exposures can produce different colors and compounds."
    ],
    "sections": [
      {
        "title": "How it works",
        "body": "Exposure to air and moisture changes the outermost copper. Products can accumulate in layers, with environmental compounds influencing the surface finish. The familiar green appearance is therefore a material change, not necessarily applied paint."
      },
      {
        "title": "What it does and does not show",
        "body": "The Statue of Liberty provides a documented example of naturally weathered copper. A photograph of another green surface does not establish that it has the same composition or condition."
      }
    ],
    "sources": [
      {
        "label": "National Park Service · Statue of Liberty facts",
        "url": "https://www.nps.gov/stli/learn/statue-of-liberty-facts.htm"
      }
    ],
    "photo": null,
    "related": [
      "why-iron-rusts"
    ]
  },
  {
    "id": "separating-immiscible-liquids",
    "title": "Why oil and water form layers",
    "category": "Chemistry",
    "group": "Mixtures and separation",
    "aliases": [
      "separate phases",
      "immiscible",
      "separatory funnel"
    ],
    "summary": "Some liquids form separate phases rather than staying uniformly mixed.",
    "facts": [
      "The denser bulk phase is usually below the less dense one.",
      "Two immiscible phases can each contain small amounts of the other liquid.",
      "Droplets can make a mixture look different before it settles."
    ],
    "related": [
      "mixtures-and-pure-substances"
    ],
    "scientific": "Immiscibility and density",
    "classification": "Chemistry · Mixtures and separation",
    "safety": "Educational reference.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "How it works",
        "body": "Water and common cooking oils usually form two bulk liquid layers when allowed to settle. Density helps determine which layer sits above the other; it is not the reason two liquids are immiscible. A mixture can temporarily look cloudy when small droplets of one phase are dispersed in the other."
      },
      {
        "title": "Example and limits",
        "body": "A photograph of oil and dyed water in a separating funnel shows an interface. It illustrates a model with known materials, not a way to identify unknown liquids or infer whether a mixture is safe."
      }
    ],
    "sources": [
      {
        "label": "Lisa Nichols · Which layer is which?",
        "url": "https://chem.libretexts.org/Bookshelves/Organic_Chemistry/Organic_Chemistry_Lab_Techniques_%28Nichols%29/04%3A_Extraction/4.04%3A_Which_Layer_is_Which"
      }
    ],
    "photo": null
  },
  {
    "id": "paper-chromatography",
    "title": "What paper chromatography reveals about ink",
    "category": "Chemistry",
    "group": "Mixtures and separation",
    "aliases": [
      "ink chromatography",
      "mobile phase",
      "stationary phase"
    ],
    "summary": "The single color of an ink may come from several colorants that travel differently in paper chromatography.",
    "facts": [
      "A mixture can look like a single color.",
      "A spot that stays near the start did not travel far under those conditions.",
      "The choice of liquid and paper changes the result."
    ],
    "related": [
      "mixtures-and-pure-substances"
    ],
    "scientific": "Separating a mixture as a liquid moves across paper",
    "classification": "Chemistry · Mixtures and separation",
    "safety": "Educational reference.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "How it works",
        "body": "A liquid moves through the paper and can carry dissolved material with it. Different compounds interact differently with the advancing liquid and the stationary material, so they can end up separated into visible bands or spots."
      },
      {
        "title": "Example and limits",
        "body": "Some inks show several colors under one set of conditions; others show fewer or no clear bands. Matching colors or distances does not prove that two different inks contain the same chemical, especially under different conditions."
      }
    ],
    "sources": [
      {
        "label": "Chemistry LibreTexts teaching lab · Paper chromatography of gel inks",
        "url": "https://chem.libretexts.org/Ancillary_Materials/Laboratory_Experiments/Wet_Lab_Experiments/General_Chemistry_Labs/Online_Chemistry_Lab_Manual/Chem_9_Experiments/02%253A_Paper_Chromatography_of_Gel_Ink_Pens_%28Experiment%29"
      }
    ],
    "photo": null
  },
  {
    "id": "simple-distillation-concept",
    "title": "What distillation separates",
    "category": "Chemistry",
    "group": "Mixtures and separation",
    "aliases": [
      "distillation",
      "condensate",
      "volatility"
    ],
    "summary": "Distillation collects material that leaves a mixture as vapour and then condenses.",
    "facts": [
      "Evaporation and condensation are distinct changes.",
      "A condenser removes heat from vapour.",
      "Volatility differences can aid separation without creating new elements."
    ],
    "related": [
      "mixtures-and-pure-substances"
    ],
    "scientific": "Vapour, condensation and volatility",
    "classification": "Chemistry · Mixtures and separation",
    "safety": "Educational reference.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "How it works",
        "body": "If mixture components differ in volatility, the vapour can contain them in a different proportion than the original liquid. A cooler region changes at least part of that vapour back to liquid. Multiple volatile components may travel together, so condensation does not necessarily produce a pure substance."
      },
      {
        "title": "Example and limits",
        "body": "Water can evaporate from a salt solution while most dissolved salt remains behind. That familiar example does not make every condensate safe to drink; volatile contaminants and the collection system matter."
      }
    ],
    "sources": [
      {
        "label": "Lisa Nichols · Organic Chemistry Lab Techniques, Distillation",
        "url": "https://chem.libretexts.org/Bookshelves/Organic_Chemistry/Organic_Chemistry_Lab_Techniques_%28Nichols%29/05%3A_Distillation/5.01%3A_Overview_of_Distillation"
      }
    ],
    "photo": null
  },
  {
    "id": "rock-salt-crystals",
    "title": "Why halite often grows as cubes",
    "category": "Chemistry",
    "group": "Solids and crystals",
    "aliases": [
      "sodium chloride",
      "halite",
      "rock salt",
      "cubic crystals"
    ],
    "summary": "Halite is a crystalline form of sodium chloride that often exhibits a cubic shape.",
    "facts": [
      "Halite is not made of discrete NaCl molecules in a crystal.",
      "Crystal habit and cleavage describe different properties.",
      "A crystal can be incomplete without losing its underlying symmetry."
    ],
    "related": [
      "mixtures-and-pure-substances"
    ],
    "scientific": "Crystal structure and visible form",
    "classification": "Chemistry · Solids and crystals",
    "safety": "Educational reference.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "How it works",
        "body": "Sodium and chloride ions occupy repeating positions in the solid. The geometric symmetry is reflected in common crystal forms and cleavage directions. Visible crystal faces still depend on growth conditions, so an irregular or broken grain can have the same underlying structure."
      },
      {
        "title": "Example and limits",
        "body": "A photograph of well-formed salt crystals connects the visible square faces with the cubic crystal habit. Shape alone does not establish that an unknown mineral is halite or that it is safe to taste."
      }
    ],
    "sources": [
      {
        "label": "OpenStax Chemistry · Lattice Structures in Crystalline Solids",
        "url": "https://openstax.org/books/chemistry-2e/pages/10-6-lattice-structures-in-crystalline-solids"
      }
    ],
    "photo": null
  }
];

export const subjectEntries: Entry[] = [...articles, ...coreEntries([
{id:'ph-scale-explained',title:'What pH measures',topic:'Acidity on a logarithmic scale',category:'Chemistry',group:'Acids and bases',aliases:['pH scale','hydronium','acidity','alkalinity'],summary:'pH expresses hydrogen-ion activity on a base-10 logarithmic scale.',body:'Lower pH means higher hydrogen-ion activity. In many introductory calculations for dilute solutions, hydronium concentration is used as an approximation. A one-unit decrease in pH means a tenfold increase in hydrogen-ion activity; a two-unit decrease means a hundredfold increase. Neutral pure water is about pH 7 at 25 °C, but its neutral pH changes with temperature.',example:'A pH reading tells you something about acid–base chemistry, not whether a liquid is safe to drink, free from contaminants, or appropriate for a particular use.',facts:['pH 5 represents ten times the hydrogen-ion activity of pH 6.','Neutrality is not a fixed number at every temperature.','pH does not measure every property of a liquid.'],refs:chem('pH and pOH','14-2-ph-and-poh'),related:['mixtures-and-pure-substances']},
{id:'mixtures-and-pure-substances',title:'Elements, compounds and mixtures',topic:'Classification of matter',category:'Chemistry',group:'Matter and composition',aliases:['pure substances','homogeneous mixture','solution','elements and compounds'],summary:'A pure substance has a definite chemical identity; a mixture combines substances without fixing their proportions.',body:'An element contains one type of atom. A compound contains elements chemically combined in a defined ratio, such as hydrogen and oxygen in water. A uniform mixture is called homogeneous; a nonuniform mixture is heterogeneous. Uniform appearance alone cannot tell you whether a material is a pure substance or a mixture.',example:'Saltwater can look uniform even when it contains different amounts of dissolved salt. If you evaporate some water without losing salt, the composition changes without creating a new compound.',facts:['A compound is not the same as a blend of its elements.','A mixture can be uniformly mixed.','Physical separation methods can isolate some mixture components.'],refs:chem('Phases and classification of matter','1-2-phases-and-classification-of-matter'),related:['ph-scale-explained']},
{id:'atomic-number-isotopes',title:'Atomic number and isotopes',topic:'Protons, neutrons and mass number',category:'Chemistry',group:'Matter and composition',aliases:['mass number','carbon-12','carbon-13','protons','neutrons'],summary:'Atoms of one element share a proton count. Its isotopes differ in their neutron count.',body:'The atomic number is the number of protons in a nucleus. Adding a proton changes which element it is. An isotope’s mass number is its proton count plus its neutron count. Losing or gaining electrons changes charge, not atomic number or isotope.',example:'Carbon-12 and carbon-13 both have six protons; carbon-12 has six neutrons and carbon-13 has seven. The atomic weight on many periodic tables is not a mass number for one atom.',facts:['Carbon-12 and carbon-13 are both stable isotopes.','A neutron does not change the electric charge.','The mass number is an integer count of nucleons.'],refs:reference('OpenStax Chemistry · Atomic structure and symbolism','https://openstax.org/books/chemistry/pages/2-3-atomic-structure-and-symbolism'),related:['mixtures-and-pure-substances']}
])];
