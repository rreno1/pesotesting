import {coreEntries, reference} from '../shared';
import {scienceEntries} from '../shared';
import type {Entry} from '../../catalog';
const articles: Entry[] = [
  {
    "id": "titan-radar-river-valley",
    "title": "What radar revealed about a long channel on Titan",
    "scientific": "Planetary radar observations",
    "category": "Astronomy",
    "group": "Planetary radar observations",
    "aliases": [
      "titan radar river valley"
    ],
    "summary": "A Cassini radar image traced a winding valley hundreds of kilometers long on a moon where liquid hydrocarbons shape the surface.",
    "classification": "Astronomy · Planetary radar observations",
    "safety": "Educational reference.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "What the example shows",
        "body": "Cassini's radar instrument recorded contrasts between parts of Titan's surface. A long sinuous dark feature drains toward Kraken Mare. NASA relates this scene to a river valley and interprets the dark smooth surface as consistent with liquid hydrocarbons rather than water."
      },
      {
        "title": "How to read the evidence",
        "body": "This is an image made from radar measurements, not a color photograph. Radar darkness can have several causes; the shape and setting support the interpretation rather than proving it from shade alone."
      }
    ],
    "facts": [
      "The instrument was flown aboard Cassini.",
      "Titan's dense atmosphere makes radar especially useful.",
      "A channel shape does not identify which liquid fills it by itself."
    ],
    "sources": [
      {
        "label": "Primary reference · Planetary radar observations",
        "url": "https://science.nasa.gov/photojournal/titans-nile-like-river-valley/"
      }
    ],
    "photo": null,
    "related": [
      "ngc1300-barred-spiral"
    ]
  },
  {
    "id": "ngc1300-barred-spiral",
    "title": "How a central bar differs from a spiral arm in NGC 1300",
    "scientific": "Galaxy structure",
    "category": "Astronomy",
    "group": "Galaxy structure",
    "aliases": [
      "ngc1300 barred spiral"
    ],
    "summary": "A nearly straight central stellar structure links the inner region to curving outer arms.",
    "classification": "Astronomy · Galaxy structure",
    "safety": "Educational reference.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "What the example shows",
        "body": "The Hubble image shows an elongated bar across the bright middle of NGC 1300. The arms curve around the disk and meet near the ends of that bar. The features tell us about the visible distribution of stars and material, not just the silhouette of the galaxy."
      },
      {
        "title": "How to read the evidence",
        "body": "A telescope image is a projection with brightness and color processing. It cannot measure an individual star's orbit or the galaxy's three-dimensional rotation by itself."
      }
    ],
    "facts": [
      "NGC 1300 is a barred spiral galaxy.",
      "The bar and arms occupy different positions in the image.",
      "Visible color does not translate directly to distance along the line of sight."
    ],
    "sources": [
      {
        "label": "Primary reference · Galaxy structure",
        "url": "https://esahubble.org/images/opo0501a/"
      },
      {
        "label": "Original photograph and credits",
        "url": "https://science.nasa.gov/asset/hubble/spiral-galaxy-ngc-1300/"
      }
    ],
    "photo": null,
    "related": [
      "titan-radar-river-valley"
    ]
  },
  {
    "id": "saturn-ring-spokes",
    "title": "Why Saturn's ring spokes look different when backlit",
    "scientific": "Ring dynamics",
    "category": "Astronomy",
    "group": "Ring dynamics",
    "aliases": [
      "saturn ring spokes"
    ],
    "summary": "Brief radial features can stand out across the normal bands of Saturn's rings.",
    "classification": "Astronomy · Ring dynamics",
    "safety": "Educational reference.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "What the example shows",
        "body": "Cassini photographed spokes in visible light in September 2006. The streaks run across the rings rather than along the circular bands. Whether a spoke appears bright or dark can depend on whether the rings are viewed more toward or away from the Sun."
      },
      {
        "title": "How to read the evidence",
        "body": "These are changing structures, not cracks in a solid disk. The view shows one instant and lighting geometry. Two spacecraft images taken from different angles can therefore portray similar structures with opposite contrast."
      }
    ],
    "facts": [
      "Voyager recorded spokes before Cassini photographed this example.",
      "The view was taken about 999,000 kilometers from Saturn.",
      "A radial feature points broadly across neighboring annular bands."
    ],
    "sources": [
      {
        "label": "Primary reference · Ring dynamics",
        "url": "https://science.nasa.gov/resource/spoke-sighting/"
      }
    ],
    "photo": null,
    "related": [
      "ceres-haulani-ejecta",
      "ganymede-nippur-grooves"
    ]
  },
  {
    "id": "ceres-haulani-ejecta",
    "title": "Reading the bright material around Ceres' Haulani crater",
    "scientific": "Dwarf-planet surfaces",
    "category": "Astronomy",
    "group": "Dwarf-planet surfaces",
    "aliases": [
      "ceres haulani ejecta"
    ],
    "summary": "Dawn's enhanced-color view separates a young-looking crater and the material around it.",
    "classification": "Astronomy · Dwarf-planet surfaces",
    "safety": "Educational reference.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "What the example shows",
        "body": "Haulani is about 34 kilometers across. Material on its slopes shows signs of sliding inward; enhanced colors make differences in terrain near the rim easier to see. A crater's interior and ejected material can record distinct consequences of the same impact."
      },
      {
        "title": "How to read the evidence",
        "body": "This is processed spacecraft data, not the naked-eye landscape. Blue tones in this version should not be interpreted as exposed liquid water, and crater brightness alone does not establish an exact age or composition."
      }
    ],
    "facts": [
      "Dawn supplied the close orbital view.",
      "The crater rim and floor can preserve different structures.",
      "Ejecta is material displaced outward from an impact."
    ],
    "sources": [
      {
        "label": "Primary reference · Dwarf-planet surfaces",
        "url": "https://science.nasa.gov/photojournal/haulani-crater-in-enhanced-color/"
      }
    ],
    "photo": null,
    "related": [
      "saturn-ring-spokes",
      "ganymede-nippur-grooves"
    ]
  },
  {
    "id": "ganymede-nippur-grooves",
    "title": "How a crater interrupts the grooves of Nippur Sulcus",
    "scientific": "Icy satellites",
    "category": "Astronomy",
    "group": "Icy satellites",
    "aliases": [
      "ganymede nippur grooves"
    ],
    "summary": "On Ganymede, the way one feature cuts another helps reconstruct their order.",
    "classification": "Astronomy · Icy satellites",
    "safety": "Educational reference.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "What the example shows",
        "body": "Galileo's 1996 view reveals a field of repeated ridges and grooves on Ganymede. An impact crater about 12 kilometers wide breaks across that field, showing that this particular impact occurred after the interrupted terrain was already present."
      },
      {
        "title": "How to read the evidence",
        "body": "A crosscutting relationship gives a relative sequence. It does not produce a date on its own, nor does it date every groove visible on Ganymede. The gray picture also does not identify ridge composition by tone alone."
      }
    ],
    "facts": [
      "Nippur Sulcus is a named area of grooved terrain.",
      "Galileo captured this image on September 6, 1996.",
      "A later feature can cut across an older pattern without preserving the entire earlier surface."
    ],
    "sources": [
      {
        "label": "Primary reference · Icy satellites",
        "url": "https://science.nasa.gov/photojournal/grooves-and-craters-on-ganymede/"
      }
    ],
    "photo": null,
    "related": [
      "saturn-ring-spokes",
      "ceres-haulani-ejecta"
    ]
  },
  {
    "id": "europa-conamara-blocks",
    "title": "How Europa's broken surface blocks reveal motion",
    "scientific": "Icy satellites",
    "category": "Astronomy",
    "group": "Icy satellites",
    "aliases": [
      "europa conamara blocks"
    ],
    "summary": "Older ridges survive on tilted and rotated fragments in Conamara Chaos.",
    "classification": "Astronomy · Icy satellites",
    "safety": "Educational reference.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "What the example shows",
        "body": "The Galileo image shows areas of rough material between recognizably bounded blocks. Some blocks retain ridges that differ in direction from neighboring fragments. That geologic pattern supports disruption and relative sideways movement of part of the icy surface."
      },
      {
        "title": "How to read the evidence",
        "body": "The image shows the resulting terrain, not the process as it happened. A broken and shuffled surface does not, by itself, settle the depth or nature of the material that allowed movement."
      }
    ],
    "facts": [
      "Conamara Chaos is a specific region on Europa.",
      "Sunlight comes from the right in the source picture.",
      "A ridge pattern can preserve evidence even after the larger surface around it is broken."
    ],
    "sources": [
      {
        "label": "Primary reference · Icy satellites",
        "url": "https://science.nasa.gov/photojournal/pj-chaotic-terrain-on-europa-in-very-high-resolution/"
      }
    ],
    "photo": null,
    "related": [
      "saturn-ring-spokes",
      "ceres-haulani-ejecta"
    ]
  },
  {
    "id": "mercury-crater-hollows",
    "title": "What makes Mercury’s hollows stand out",
    "scientific": "Planetary terrain",
    "category": "Astronomy",
    "group": "Planetary terrain",
    "aliases": [
      "mercury crater hollows"
    ],
    "summary": "Shallow bright-edged depressions on Mercury differ from the impact craters around them.",
    "classification": "Astronomy · Planetary terrain",
    "safety": "Educational reference.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "What the example shows",
        "body": "MESSENGER found groups of small depressions in places such as the wall of Sholem Aleichem crater. Their outlines can be irregular and clustered rather than circular or isolated. The bright material and unusual form led mission researchers to investigate whether more volatile components had been lost from exposed terrain."
      },
      {
        "title": "How to read the evidence",
        "body": "A strong contrast in a monochrome frame is not a chemical analysis. The photographed hollows are observations; volatile loss is an explanation to test against other data. The image alone does not establish the exact material or the speed of change."
      }
    ],
    "facts": [
      "The cover is a March 2014 MESSENGER image.",
      "The field of view is about eight kilometers across.",
      "The hollows lie within a larger crater rather than being that crater itself."
    ],
    "sources": [
      {
        "label": "Primary reference · Planetary terrain",
        "url": "https://science.nasa.gov/photojournal/high-resolution-hollows/"
      }
    ],
    "photo": null,
    "related": [
      "dione-icy-cliffs",
      "saturn-shadow-rings"
    ]
  },
  {
    "id": "dione-icy-cliffs",
    "title": "What the bright wisps on Dione actually are",
    "scientific": "Icy moons",
    "category": "Astronomy",
    "group": "Icy moons",
    "aliases": [
      "dione icy cliffs"
    ],
    "summary": "Cassini’s closer images show that the streaks are fractures across solid ice.",
    "classification": "Astronomy · Icy moons",
    "safety": "Educational reference.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "What the example shows",
        "body": "From a distance, pale lines on Dione’s trailing hemisphere can look like deposits laid down over the surface. Higher-resolution Cassini observations showed breaks in the terrain. Fracture walls and the ground around them reflect light differently, letting narrow features remain prominent even from orbit."
      },
      {
        "title": "How to read the evidence",
        "body": "The cover is a lit hemisphere seen at a particular angle, not a map of cliff height or a photograph of escaping gas. Bright lines on an icy moon can have different origins; Dione’s interpretation depends on the shape seen in the close observations."
      }
    ],
    "facts": [
      "Dione orbits Saturn.",
      "The bright features occur on its trailing hemisphere.",
      "The cited Cassini frame was taken in December 2012."
    ],
    "sources": [
      {
        "label": "Primary reference · Icy moons",
        "url": "https://science.nasa.gov/photojournal/wispy-terrain-on-dione/"
      }
    ],
    "photo": null,
    "related": [
      "mercury-crater-hollows",
      "saturn-shadow-rings"
    ]
  },
  {
    "id": "saturn-shadow-rings",
    "title": "How Saturn can cast a shadow on its own rings",
    "scientific": "Planetary rings",
    "category": "Astronomy",
    "group": "Planetary rings",
    "aliases": [
      "saturn shadow rings"
    ],
    "summary": "A dark break can be caused by missing sunlight even where ring material is present.",
    "classification": "Astronomy · Planetary rings",
    "safety": "Educational reference.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "What the example shows",
        "body": "Saturn blocks sunlight in the region behind it. Where the shadow crosses the ring plane, some ring particles receive much less direct light than adjacent particles. From Cassini’s viewing direction, that difference is visible in front of the illuminated disk of Titan, with distant light also seen through some actual gaps in the rings."
      },
      {
        "title": "How to read the evidence",
        "body": "A ring shadow and a genuine gap are different observations. An image taken from one angle cannot establish particle abundance from brightness alone, because shading and viewing geometry both matter."
      }
    ],
    "facts": [
      "The planet casting the shadow is outside this frame.",
      "Titan is the large disk behind the rings.",
      "Partially darkened rings can still contain material."
    ],
    "sources": [
      {
        "label": "Primary reference · Planetary rings",
        "url": "https://science.nasa.gov/photojournal/cut-by-saturns-shadow/"
      }
    ],
    "photo": null,
    "related": [
      "mercury-crater-hollows",
      "dione-icy-cliffs"
    ]
  },
  {
    "id": "historic-cygnus-photograph",
    "title": "What the Henry brothers’ Cygnus photograph added to a star survey",
    "scientific": "Observational archives",
    "category": "Astronomy",
    "group": "Observational archives",
    "aliases": [
      "historic cygnus photograph"
    ],
    "summary": "A glass negative recorded faint stars that were hard to track and count by eye.",
    "classification": "Astronomy · Observational archives",
    "safety": "Educational reference.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "What the example shows",
        "body": "The Paris Observatory’s Henry brothers used a photographic telescope to record dense star fields. A guided instrument could follow the sky’s apparent movement during a long exposure, letting faint light accumulate without the field drifting completely away. The resulting record could be studied after observing rather than relying on a momentary view."
      },
      {
        "title": "How to read the evidence",
        "body": "The visible marks record only a small observed field and the sensitivity of the method. A dark patch does not automatically mean empty space, and the pictured albumen print is a historical reproduction from a glass negative, not a modern star chart."
      }
    ],
    "facts": [
      "The photographed Cygnus field is dated August 13, 1885.",
      "Following the field helps avoid smearing from apparent sky motion.",
      "A photographic plate preserves data for later inspection."
    ],
    "sources": [
      {
        "label": "Primary reference · Observational archives",
        "url": "https://www.metmuseum.org/art/collection/search/283255"
      }
    ],
    "photo": null,
    "related": [
      "mercury-crater-hollows",
      "dione-icy-cliffs"
    ]
  },
  {
    "id": "mimas-herschel-peak",
    "title": "Herschel crater and the mountain inside it",
    "scientific": "Icy moons",
    "category": "Astronomy",
    "group": "Icy moons",
    "aliases": [
      "Mimas impact crater",
      "Herschel crater"
    ],
    "summary": "Cassini found a prominent central peak in a crater that spans about a third of Mimas’s diameter.",
    "classification": "Astronomy · Icy moons",
    "safety": "Educational reference.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "What the observation shows",
        "body": "The floor of a large impact crater can rebound after the impact compresses and displaces material. That rebound can leave a peak inside the bowl, rather than only a raised rim around it. On Mimas, the approximately 139-kilometer Herschel crater and the central peak make that contrast unusually easy to see."
      },
      {
        "title": "How to read the evidence",
        "body": "The Cassini portrait was taken in October 2016 through an ultraviolet-sensitive filter. Shadows in the image help reveal relief, but the length of a shadow also changes with illumination. A single picture should not be treated as a direct elevation measurement."
      }
    ],
    "facts": [
      "Mimas is roughly 396 kilometers across.",
      "Herschel spans about one-third of that diameter.",
      "The bright crater walls and the central peak are different features."
    ],
    "sources": [
      {
        "label": "NASA Science · NASA Photojournal PIA20515",
        "url": "https://science.nasa.gov/photojournal/mimas-mountain/"
      }
    ],
    "photo": null,
    "related": [
      "neptune-great-dark-spot",
      "iapetus-bright-dark"
    ]
  },
  {
    "id": "neptune-great-dark-spot",
    "title": "Neptune’s original Great Dark Spot",
    "scientific": "Planet atmospheres",
    "category": "Astronomy",
    "group": "Planet atmospheres",
    "aliases": [
      "Neptune Great Dark Spot",
      "Voyager 2 Neptune storm"
    ],
    "summary": "Voyager 2 photographed an immense dark atmospheric feature in 1989. Later telescopes have observed different dark vortices.",
    "classification": "Astronomy · Planet atmospheres",
    "safety": "Educational reference.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "What the observation shows",
        "body": "The spot was part of Neptune’s moving atmosphere, not a mark on a solid surface. Voyager saw its outline change as it approached and obtained sharper views of the windswept cloud bands around it. The July image shows the large disturbance as well as a smaller dark feature farther south."
      },
      {
        "title": "How to read the evidence",
        "body": "A Hubble view from a different year should not be assumed to show the same storm. The original feature was not found in Hubble’s 1994 observations. Later dark spots can form and fade, even at different latitudes."
      }
    ],
    "facts": [
      "Voyager imaged the original feature in 1989.",
      "Neptune has displayed more than one dark vortex.",
      "A visible storm can disappear without the planet itself changing shape."
    ],
    "sources": [
      {
        "label": "NASA Science · NASA Photojournal PIA01998",
        "url": "https://science.nasa.gov/photojournal/neptune-5/"
      },
      {
        "label": "NASA · Hubble’s observations of later dark vortices",
        "url": "https://science.nasa.gov/missions/hubble/hubble-tracks-the-lifecycle-of-giant-storms-on-neptune/"
      }
    ],
    "photo": null,
    "related": [
      "mimas-herschel-peak",
      "iapetus-bright-dark"
    ]
  },
  {
    "id": "iapetus-bright-dark",
    "title": "The bright and dark terrain of Iapetus",
    "scientific": "Icy moons",
    "category": "Astronomy",
    "group": "Icy moons",
    "aliases": [
      "iapetus bright dark"
    ],
    "summary": "Two parts of Saturn’s moon reflect strikingly different amounts of sunlight.",
    "classification": "Astronomy · Icy moons",
    "safety": "Educational reference.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "What the observation shows",
        "body": "Iapetus rotates so that the same side faces Saturn, while its leading and trailing terrain encounter different conditions along the orbit. Much of the broad dark terrain lies on its leading side. Cassini photographs distinguish this material from bright icy ground and show that individual craters can cross between contrasting surfaces."
      },
      {
        "title": "How to read the evidence",
        "body": "The visible boundary is not the same as the edge of sunlight. In a partly lit portrait, some regions are in shadow and others are illuminated but genuinely dark. Compare surfaces that are both lit before making a claim about reflectance."
      }
    ],
    "facts": [
      "Iapetus orbits Saturn.",
      "Its broad dark terrain is called Cassini Regio.",
      "The cover is a visible-light Cassini observation from February 2010."
    ],
    "sources": [
      {
        "label": "NASA Science · NASA Photojournal PIA12604",
        "url": "https://science.nasa.gov/photojournal/yin-yang-iapetus/"
      },
      {
        "label": "NASA · Iapetus overview",
        "url": "https://science.nasa.gov/saturn/moons/iapetus/"
      }
    ],
    "photo": null,
    "related": [
      "mimas-herschel-peak",
      "neptune-great-dark-spot"
    ]
  },
  {
    "id": "enceladus-plumes",
    "title": "Enceladus and the jets at its south pole",
    "scientific": "Icy moons",
    "category": "Astronomy",
    "group": "Icy moons",
    "aliases": [
      "enceladus plumes"
    ],
    "summary": "Cassini saw sunlit particles escaping from fractures in the icy crust of Enceladus.",
    "classification": "Astronomy · Icy moons",
    "safety": "Educational reference.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "What the observation shows",
        "body": "Some fractures near the south pole are nicknamed tiger stripes. When the spacecraft viewed the moon almost against the Sun, tiny particles scattered sunlight and made jets visible outside the bright rim. Escaping material spreads around Saturn’s orbit and contributes to its diffuse E ring."
      },
      {
        "title": "How to read the evidence",
        "body": "Brightness in the image is not a count of how much material escaped. The view depends on the lighting angle, particle size, and the way material scatters sunlight. The diffuse background and the localized bright jet are also different parts of the scene."
      }
    ],
    "facts": [
      "The bright crescent follows the moon’s illuminated edge.",
      "The extra glow near the bottom comes from the jets.",
      "The E ring is much larger than Enceladus itself."
    ],
    "sources": [
      {
        "label": "NASA Science · NASA Photojournal PIA09761",
        "url": "https://science.nasa.gov/photojournal/icy-jets-aglow/"
      }
    ],
    "photo": null,
    "related": [
      "mimas-herschel-peak",
      "neptune-great-dark-spot"
    ]
  },
  {
    "id": "uranus-dust-rings",
    "title": "The faint rings of Uranus in infrared",
    "scientific": "Planetary rings",
    "category": "Astronomy",
    "group": "Planetary rings",
    "aliases": [
      "uranus dust rings"
    ],
    "summary": "Near-infrared observations reveal narrow rings and a much more diffuse inner ring close to Uranus.",
    "classification": "Astronomy · Planetary rings",
    "safety": "Educational reference.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "What the observation shows",
        "body": "Webb’s NIRCam separated the light of Uranus from structures around it well enough to show the faint inner Zeta ring. Narrow rings, broader dust features, and distinct points from moons can share the same view without being the same kind of object. Apparent detail depends on which wavelengths were recorded and how the display was made."
      },
      {
        "title": "How to read the evidence",
        "body": "The rendered colors represent filters, not what an unaided eye would see. A luminous band in this image also need not be the densest ring: brightness depends on how the particles scatter light and on the processing."
      }
    ],
    "facts": [
      "The Zeta ring is extremely faint and diffuse.",
      "NIRCam records near-infrared radiation.",
      "Points beyond the rings can be moons rather than pieces of the rings."
    ],
    "sources": [
      {
        "label": "NASA Science · Uranus Close-up (NIRCam Image)",
        "url": "https://science.nasa.gov/asset/webb/uranus-close-up-nircam-image/"
      }
    ],
    "photo": null,
    "related": [
      "mimas-herschel-peak",
      "neptune-great-dark-spot"
    ]
  },
  {
    "id": "triton-polar-streaks",
    "title": "Dark streaks across Triton’s south polar terrain",
    "scientific": "Icy moons",
    "category": "Astronomy",
    "group": "Icy moons",
    "aliases": [
      "triton polar streaks"
    ],
    "summary": "Voyager 2 found dark deposits that record transport across an otherwise bright icy landscape.",
    "classification": "Astronomy · Icy moons",
    "safety": "Educational reference.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "What the observation shows",
        "body": "The 1989 close-up shows numerous narrow, elongated marks. Several start at small dark areas and narrow away from them. NASA’s interpretation is that particles may have escaped from vents and been carried by winds in Triton’s thin nitrogen atmosphere before settling on the ground."
      },
      {
        "title": "How to read the evidence",
        "body": "A dark streak lying on the surface is evidence left after transport, not necessarily a jet firing in the frame. The image also cannot by itself establish the exact heating process that drove an eruption or whether it is happening now."
      }
    ],
    "facts": [
      "Triton is Neptune’s largest moon.",
      "The photograph shows the southern polar region.",
      "Some individual streaks extend more than 100 miles in the measured image."
    ],
    "sources": [
      {
        "label": "NASA Science · NASA Photojournal PIA00059",
        "url": "https://science.nasa.gov/photojournal/triton-south-polar-terrain/"
      }
    ],
    "photo": null,
    "related": [
      "mimas-herschel-peak",
      "neptune-great-dark-spot"
    ]
  },
  {
    "id": "miranda-coronae",
    "title": "Miranda’s angular bands and coronae",
    "scientific": "Icy moons",
    "category": "Astronomy",
    "group": "Icy moons",
    "aliases": [
      "miranda coronae"
    ],
    "summary": "Voyager 2 showed large patterned terrain on one of Uranus’s moons, including ridge systems that turn sharply.",
    "classification": "Astronomy · Icy moons",
    "safety": "Educational reference.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "What the observation shows",
        "body": "The dark and light bands in the mosaic are not a city grid. They cut through a broad patch of disrupted terrain within Miranda’s older cratered landscape. On some icy moons, coronae are large bounded regions recognized from patterns such as concentric ridges, trenches or signs of deformation."
      },
      {
        "title": "How to read the evidence",
        "body": "The mosaic joins images with different lighting and viewing angles. Strong contrast can help separate ridges and plains, but color alone cannot establish what the material is or the exact episode that made each ridge."
      }
    ],
    "facts": [
      "Voyager 2 visited Uranus in 1986.",
      "Miranda is a moon of Uranus.",
      "The patch near the center of the mosaic includes a roughly trapezoidal arrangement of ridges."
    ],
    "sources": [
      {
        "label": "NASA Science · NASA Photojournal PIA02217",
        "url": "https://science.nasa.gov/photojournal/miranda/"
      }
    ],
    "photo": null,
    "related": [
      "mimas-herschel-peak",
      "neptune-great-dark-spot"
    ]
  },
  {
    "id": "mercury-lobate-scarps",
    "title": "What Discovery Rupes reveals about Mercury",
    "scientific": "Rocky-planet surfaces",
    "category": "Astronomy",
    "group": "Rocky-planet surfaces",
    "aliases": [
      "Rocky-planet surfaces"
    ],
    "summary": "A long scarp can mark where one part of Mercury’s crust was pushed above another.",
    "classification": "Astronomy · Rocky-planet surfaces",
    "safety": "Educational reference. A historical photograph does not establish present conditions or field suitability.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "A scarp crossing older ground",
        "body": "Scarps have a steep side that can cast a shadow in low sunlight. Discovery Rupes bends across older terrain, including craters; that geometry is evidence for deformation after some of those features formed."
      },
      {
        "title": "What the lighting shows",
        "body": "Scientists infer that Mercury’s interior cooled and contracted, squeezing its outer shell. One spacecraft scene does not by itself measure the planet’s total shrinkage or show present activity."
      }
    ],
    "facts": [
      "Rupes is a planetary naming term for a scarp.",
      "Lighting helps make changes in slope visible.",
      "Cross-cutting relationships help establish order."
    ],
    "sources": [
      {
        "label": "NASA/JPL · Discovery Rupes Scarp",
        "url": "https://science.nasa.gov/photojournal/discovery-rupes-scarp/"
      }
    ],
    "photo": null,
    "related": [
      "martian-hematite-spherules",
      "io-volcanic-plumes"
    ]
  },
  {
    "id": "martian-hematite-spherules",
    "title": "What Opportunity’s Martian ‘blueberries’ were",
    "scientific": "Planetary geology",
    "category": "Astronomy",
    "group": "Planetary geology",
    "aliases": [
      "Planetary geology"
    ],
    "summary": "Opportunity photographed small mineral spheres nicknamed blueberries, not fruit.",
    "classification": "Astronomy · Planetary geology",
    "safety": "Educational reference. A historical photograph does not establish present conditions or field suitability.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "Spheres and their mineral evidence",
        "body": "The rover’s microscopic imager revealed rounded grains on the surface. Separate spectrometer measurements identified hematite in the region and helped connect it to the concretions."
      },
      {
        "title": "Photo versus composition",
        "body": "The results helped support a past watery environment. The photo alone does not determine chemical composition, prove that every sphere formed the same way, or indicate living organisms."
      }
    ],
    "facts": [
      "The name is a nickname, not a color requirement.",
      "A camera and a spectrometer answer different questions.",
      "Hematite contains iron."
    ],
    "sources": [
      {
        "label": "NASA/JPL · Martian Concretions Near Fram Crater",
        "url": "https://science.nasa.gov/photojournal/martian-concretions-near-fram-crater/"
      }
    ],
    "photo": null,
    "related": [
      "mercury-lobate-scarps",
      "io-volcanic-plumes"
    ]
  },
  {
    "id": "io-volcanic-plumes",
    "title": "How Voyager spotted active eruptions on Io",
    "scientific": "Volcanic moons",
    "category": "Astronomy",
    "group": "Volcanic moons",
    "aliases": [
      "Volcanic moons"
    ],
    "summary": "Voyager photographs recorded plumes rising above Io, evidence of active volcanism.",
    "classification": "Astronomy · Volcanic moons",
    "safety": "Educational reference. A historical photograph does not establish present conditions or field suitability.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "Recognizing a plume at the limb",
        "body": "A plume seen at the edge of a moon projects against dark space, making it easier to separate from the surface. Voyager 1 images of Io recorded more than one eruption during its encounter."
      },
      {
        "title": "Plumes versus surface features",
        "body": "These sightings show that Io is geologically active. They do not mean that every pale patch on its surface is an active plume. Viewing angle, timing and the wavelength observed matter."
      }
    ],
    "facts": [
      "Io orbits Jupiter.",
      "A limb is the apparent edge of a disk.",
      "Plumes and surface deposits are different observations."
    ],
    "sources": [
      {
        "label": "NASA/JPL · Volcanic Eruptions on Io",
        "url": "https://science.nasa.gov/photojournal/volcanic-eruptions-on-io/"
      },
      {
        "label": "Original photograph and credits",
        "url": "https://science.nasa.gov/photojournal/eruption-of-pele/"
      }
    ],
    "photo": null,
    "related": [
      "mercury-lobate-scarps",
      "martian-hematite-spherules"
    ]
  },
  {
    "id": "sombrero-dust-lane",
    "title": "Why the Sombrero Galaxy has a dark band",
    "scientific": "Galaxy structure",
    "category": "Astronomy",
    "group": "Galaxy structure",
    "aliases": [
      "Galaxy structure"
    ],
    "summary": "We see a dust-rich disk almost edge-on against the bright central stars.",
    "classification": "Astronomy · Galaxy structure",
    "safety": "Educational reference. A historical photograph does not establish present conditions or field suitability.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "A dusty disk seen edge-on",
        "body": "The Sombrero Galaxy has a bright central bulge and a disk with conspicuous dust. Along our line of sight, that dust absorbs and scatters some of the visible light from stars behind it, making a dark stripe in suitable images."
      },
      {
        "title": "Why wavelength matters",
        "body": "An infrared view can show a different balance of dust and starlight. The apparent stripe is not a solid wall or a measurement of the depth of the entire galaxy."
      }
    ],
    "facts": [
      "Messier 104 is another designation.",
      "The angle of view helps define the silhouette.",
      "An image combines light from different distances along the sightline."
    ],
    "sources": [
      {
        "label": "NASA · Hubble image of Messier 104",
        "url": "https://science.nasa.gov/image-detail/sombrero-galaxy-hubble/"
      }
    ],
    "photo": null,
    "related": [
      "mercury-lobate-scarps",
      "martian-hematite-spherules"
    ]
  },
  {
    "id": "viking-olympus-mons",
    "title": "Why Olympus Mons is a shield volcano",
    "scientific": "Broad volcanic slopes on Mars",
    "category": "Astronomy",
    "group": "Observed worlds",
    "aliases": [
      "Broad volcanic slopes on Mars"
    ],
    "summary": "Orbiting cameras show a wide volcanic edifice with a summit depression and extensive flanks.",
    "classification": "Astronomy · Broad volcanic slopes on Mars",
    "safety": "Educational reference. A photograph does not verify current conditions or suitability for field use.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "How the landform looks",
        "body": "A shield volcano is broad compared with its height because repeated flows build outward across gentle slopes. Olympus Mons is unusually large. Images can show its vast shape, boundary scarps and summit features without showing a modern eruption."
      },
      {
        "title": "How an orbital mosaic is made",
        "body": "Image mosaics combine separate spacecraft exposures. Color enhancement or processing can reveal surface detail but is not a direct measurement of what an astronaut would see. The photo credit distinguishes the instrument from the later assembly of the mosaic."
      }
    ],
    "facts": [
      "A shield is defined by overall form, not by planet.",
      "Orbit images can be stitched across passes.",
      "A photograph does not determine current activity."
    ],
    "sources": [
      {
        "label": "NASA/JPL · Color mosaic of Olympus Mons",
        "url": "https://science.nasa.gov/photojournal/color-mosaic-of-olympus-mons/"
      }
    ],
    "photo": null,
    "related": [
      "total-lunar-eclipse-color",
      "titan-haze-layers"
    ]
  },
  {
    "id": "total-lunar-eclipse-color",
    "title": "Why an eclipsed Moon can look red",
    "scientific": "Filtered sunlight in Earth’s shadow",
    "category": "Astronomy",
    "group": "Observed worlds",
    "aliases": [
      "Filtered sunlight in Earth’s shadow"
    ],
    "summary": "During some total eclipses, sunlight filtered through Earth’s atmosphere reaches the Moon with a reddish tint.",
    "classification": "Astronomy · Filtered sunlight in Earth’s shadow",
    "safety": "Educational reference. A photograph does not verify current conditions or suitability for field use.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "Light through the atmosphere",
        "body": "Earth is between the Sun and the Moon during a lunar eclipse. In totality, direct sunlight is blocked across the Moon’s disk. Some refracted light still reaches the shadow, while shorter wavelengths are scattered more strongly by the atmosphere."
      },
      {
        "title": "Why the color changes",
        "body": "The exact color changes between eclipses because clouds and atmospheric particles alter which light passes around the edge of Earth. Camera exposure also matters. A dark or red photograph is not evidence by itself of a change in the Moon’s surface."
      }
    ],
    "facts": [
      "A lunar eclipse occurs near full Moon.",
      "Earth, not the Moon, casts this shadow.",
      "The shade of red is not the same for every eclipse."
    ],
    "sources": [
      {
        "label": "NASA · Eclipses and the Moon",
        "url": "https://science.nasa.gov/moon/eclipses/"
      }
    ],
    "photo": null,
    "related": [
      "viking-olympus-mons",
      "titan-haze-layers"
    ]
  },
  {
    "id": "titan-haze-layers",
    "title": "How Cassini saw layers in Titan’s haze",
    "scientific": "Backlit aerosols",
    "category": "Astronomy",
    "group": "Observed worlds",
    "aliases": [
      "Backlit aerosols"
    ],
    "summary": "Cassini images taken with Titan backlit make high haze layers visible around the edge of the moon.",
    "classification": "Astronomy · Backlit aerosols",
    "safety": "Educational reference. A photograph does not verify current conditions or suitability for field use.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "Why the limb shows layers",
        "body": "Sunlight scatters from small particles in the atmosphere. When the spacecraft looks across the atmosphere’s edge, it sees along a long path through the haze, making the thin layers easier to detect. A detached layer can be separated by a darker gap."
      },
      {
        "title": "How processing affects appearance",
        "body": "Visible layers are affected by wavelength and viewing geometry, so colors and thickness should not be inferred from an isolated photograph. Images processed to bring out faint features can still be authentic spacecraft observations; check how the image was produced."
      }
    ],
    "facts": [
      "Titan has a substantial atmosphere.",
      "A limb view looks across the atmospheric edge.",
      "Haze is material in the atmosphere, not a ring around Saturn."
    ],
    "sources": [
      {
        "label": "NASA/JPL/Space Science Institute · Titan’s Many Layers",
        "url": "https://science.nasa.gov/photojournal/titans-many-layers/"
      }
    ],
    "photo": null,
    "related": [
      "viking-olympus-mons",
      "total-lunar-eclipse-color"
    ]
  },
  {
    "id": "saturns-rings",
    "title": "What Saturn’s rings are made of",
    "category": "Astronomy",
    "group": "Planetary systems",
    "aliases": [],
    "scientific": "",
    "summary": "Saturn’s rings consist of orbiting particles, not one continuous solid surface.",
    "classification": "Astronomy · Planetary systems",
    "safety": "Educational reference.",
    "food": "not-applicable",
    "facts": [
      "The main rings are primarily water ice with additional material.",
      "Ring gaps and divisions can separate different visible regions.",
      "Viewing angle changes the rings’ apparent shape and brightness."
    ],
    "sections": [
      {
        "title": "How it works",
        "body": "When millions of orbiting particles reflect or scatter light, the rings can look like a continuous bright band from afar. Spacecraft images reveal gaps, variations in brightness and finer structures across the apparent bands."
      },
      {
        "title": "What it does and does not show",
        "body": "A Cassini camera records the system from a particular direction and illumination. Image colors and brightness depend on the observing method; they are not a direct inventory of the chemical composition of each visible band."
      }
    ],
    "sources": [
      {
        "label": "NASA · Saturn facts",
        "url": "https://science.nasa.gov/saturn/facts/"
      }
    ],
    "photo": null,
    "related": [
      "lunar-phases-cycle"
    ]
  },
  {
    "id": "first-webb-mirror-segments",
    "title": "How Webb’s mirror works as one surface",
    "category": "Astronomy",
    "group": "Observing instruments",
    "summary": "Multiple hexagonal segments redirect light together when carefully aligned.",
    "related": [
      "stellar-parallax",
      "prism-and-dispersion"
    ],
    "aliases": [],
    "scientific": "",
    "classification": "Astronomy · Observing instruments",
    "safety": "Educational reference.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "How it works",
        "body": "A primary mirror gathers incoming light and reflects it toward the rest of the optical system. Webb uses eighteen primary segments rather than one solid mirror. Each segment contributes light to the same image when its position, tilt and curvature are aligned with the other segments. Segmentation made a folded launch configuration possible."
      },
      {
        "title": "What it does and does not show",
        "body": "The photograph of six flight segments shows them being prepared for cold testing on Earth, not six of the segments after deployment in space. It documents a stage of construction."
      }
    ],
    "facts": [
      "Webb observes in infrared wavelengths; the gold coating helps reflect that light.",
      "Regular hexagons let adjacent segments form a wide area with small gaps.",
      "Ground testing checked how components would behave at cold operating temperatures."
    ],
    "sources": [
      {
        "label": "NASA Science",
        "url": "https://science.nasa.gov/mission/webb/science-overview/science-explainers/telescope-overview/"
      }
    ],
    "photo": null
  },
  {
    "id": "alma-radio-interferometry",
    "title": "Why ALMA uses an array of antennas",
    "category": "Astronomy",
    "group": "Observing instruments",
    "summary": "Telescopes placed far apart can combine their radio observations to resolve smaller details.",
    "related": [
      "first-webb-mirror-segments",
      "stellar-parallax"
    ],
    "aliases": [],
    "scientific": "",
    "classification": "Astronomy · Observing instruments",
    "safety": "Educational reference.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "How it works",
        "body": "Each ALMA antenna receives radio waves from the same part of the sky. Combining their measurements compares the signal across the different separations and orientations of the antennas. A wider separation can distinguish finer features. Shorter separations are also needed to recover broad structures that long antenna pairings do not measure well."
      },
      {
        "title": "What it does and does not show",
        "body": "It is often said that the array acts like a much larger telescope. That is a useful comparison for resolution, but an array does not collect all the light that a solid dish spanning those separations would collect."
      }
    ],
    "facts": [
      "The distance between two antennas used together is called a baseline.",
      "Each dish detects radio waves; it does not make a finished photograph on its own.",
      "A baseline links a pair of antennas rather than naming the diameter of a single dish."
    ],
    "sources": [
      {
        "label": "European Southern Observatory",
        "url": "https://www.eso.org/public/teles-instr/alma/interferometry/"
      },
      {
        "label": "ESO ALMA Science Portal",
        "url": "https://almascience.eso.org/proposing/about-alma/alma-basics"
      }
    ],
    "photo": null
  },
  {
    "id": "solar-prominences",
    "title": "What holds a solar prominence above the Sun?",
    "category": "Astronomy",
    "group": "The Sun",
    "summary": "Magnetic fields can support relatively cool, dense plasma above the Sun’s visible surface.",
    "related": [
      "annular-solar-eclipse",
      "prism-and-dispersion"
    ],
    "aliases": [],
    "scientific": "",
    "classification": "Astronomy · The Sun",
    "safety": "Educational reference.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "How it works",
        "body": "At the edge of the Sun, a prominence can look like an arch or a hedge of luminous material. Seen against the bright solar surface, the same material can look dark as a filament. Moving plasma reveals complicated magnetic structure; it is not a stream of smoke rising from a solid surface."
      },
      {
        "title": "What it does and does not show",
        "body": "A space-telescope image may show wavelengths outside human vision and use assigned colors. It is a record of the Sun at those wavelengths, not an illustration or what a person would see unaided. Never look directly at the Sun to seek a prominence."
      }
    ],
    "facts": [
      "A prominence can remain suspended for a time or erupt; a still image alone cannot show how long it lasted.",
      "The material is ionized gas called plasma.",
      "A dark filament crossing the solar disk and a bright arch above the limb can be the same kind of structure."
    ],
    "sources": [
      {
        "label": "NASA Science",
        "url": "https://science.nasa.gov/sun/facts/"
      },
      {
        "label": "NASA Science",
        "url": "https://science.nasa.gov/photojournal/hedgerow-prominence/"
      }
    ],
    "photo": null
  },
  {
    "id": "meteorite-fusion-crust",
    "title": "Why some meteorites have a fusion crust",
    "category": "Astronomy",
    "group": "Solar-system material",
    "summary": "A thin exterior can melt during atmospheric entry and solidify as a dark coating.",
    "related": [
      "pahoehoe-surface",
      "first-webb-mirror-segments"
    ],
    "aliases": [],
    "scientific": "",
    "classification": "Astronomy · Solar-system material",
    "safety": "Educational reference.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "How it works",
        "body": "A rock entering the atmosphere heats strongly near its exterior. A small amount of surface material can melt and flow or be removed before the surviving outer layer cools. An unweathered fusion crust may contrast with material visible at a break, but a recovered stone can lose much of that contrast to weathering."
      },
      {
        "title": "What it does and does not show",
        "body": "A meteor is the streak of light and a meteorite is material recovered after passage through the atmosphere. A dark crust by itself is not a meteorite identification; some earthly rocks and industrial material look similar."
      }
    ],
    "facts": [
      "A surviving meteorite can have a rapidly changed surface without having melted throughout.",
      "Different parts of a specimen can show different amounts of preserved crust.",
      "A light streak in the atmosphere and a solid specimen on the ground have different names."
    ],
    "sources": [
      {
        "label": "NASA Science",
        "url": "https://science.nasa.gov/solar-system/meteors-meteorites/facts/"
      }
    ],
    "photo": null
  },
  {
    "id": "sundial-apparent-solar-time",
    "title": "What time a sundial tells",
    "category": "Astronomy",
    "group": "Sun and timekeeping",
    "aliases": [
      "gnomon",
      "solar noon",
      "equation of time"
    ],
    "summary": "A sundial uses the Sun’s apparent movement to mark local solar time, not necessarily the time on a phone.",
    "facts": [
      "The shadow pointer is called a gnomon.",
      "Sundials need adequate sunlight.",
      "Solar noon and 12:00 civil time need not coincide."
    ],
    "related": [
      "latitude-and-longitude"
    ],
    "scientific": "Apparent solar time and the clock",
    "classification": "Astronomy · Sun and timekeeping",
    "safety": "Educational reference.",
    "food": "not-applicable",
    "sections": [
      {
        "title": "How it works",
        "body": "The indicator, or gnomon, casts a shadow onto marked hour lines. The Sun crossing the local meridian establishes apparent solar noon. Civil time, by contrast, uses a time-zone reference shared by places at different longitudes. Earth’s orbital motion and axis tilt also cause the relation between apparent and mean solar time to vary over the year."
      },
      {
        "title": "Example and limits",
        "body": "Two towns can share the same clock time even though the Sun reaches its highest point at different times. A dial can also be built for a certain location and orientation, so moving it without adjustment can change what it shows."
      }
    ],
    "sources": [
      {
        "label": "Smithsonian · Horizontal Sundial",
        "url": "https://www.si.edu/object/nmah_856464"
      },
      {
        "label": "US Naval Observatory · Equation of Time",
        "url": "https://aa.usno.navy.mil/faq/eqtime"
      }
    ],
    "photo": null
  }
];

export const subjectEntries: Entry[] = [...articles, ...coreEntries([
{id:'lunar-phases-cycle',title:'Why the Moon changes phase',topic:'A changing view of the sunlit half',category:'Astronomy',group:'Moon and eclipses',aliases:['waxing','waning','new moon','full moon'],summary:'Ordinary lunar phases come from seeing different portions of the Moon’s sunlit half as it orbits Earth.',body:'The Sun always illuminates about half the Moon except during a lunar eclipse. At new Moon the sunlit side mainly faces away from Earth; at full Moon it mainly faces us. A quarter Moon looks half-lit because the word quarter refers to the position in the phase cycle, not the lit fraction you see.',example:'Place a ball in a single lamp’s light and imagine observing from different positions. The illuminated side follows the lamp, but the visible fraction changes with the viewing angle. In the sky, the Moon’s orbit changes the relative viewing geometry.',facts:['Earth’s shadow does not cause ordinary lunar phases.','Waxing means the visible lit fraction is increasing.','The same phase can look rotated from different locations.'],refs:reference('NASA Science · Moon phases','https://science.nasa.gov/moon/moon-phases/'),related:['eclipse-seasons','spring-and-neap-tides']}
]), ...scienceEntries([
{id:'eclipse-seasons',title:'Why eclipses do not happen every month',scientific:'Orbital nodes and eclipse seasons',category:'Astronomy',group:'Moon and eclipses',aliases:['eclipse geometry','orbital inclination','lunar nodes'],refs:['eclipse','moon','solarSafety'],
  summary:'An eclipse requires the Moon to reach the right phase while near a crossing of its tilted orbit and Earth’s orbital plane.',
  body:'The Moon’s orbit is inclined relative to the plane of Earth’s orbit around the Sun. The two planes meet along a line, and the Moon crosses Earth’s orbital plane at two nodes. A new or full Moon far from a node normally passes above or below the alignment needed for an eclipse.',
  context:'During an eclipse season the Sun lies near the line of nodes, so a new Moon near a node can cause a solar eclipse and a full Moon near a node can pass into Earth’s shadow. A solar eclipse is visible only from places in the appropriate part of the moving shadow.',
  facts:['Most new moons do not produce solar eclipses.','Most full moons do not enter Earth’s shadow.','A node is a crossing, not a fixed object in space.'],related:['annular-solar-eclipse','stellar-parallax'],
  safety:'Never view an uneclipsed, partial or annular Sun directly without proper solar eye protection. Consult official eclipse-viewing guidance.'},
{id:'annular-solar-eclipse',title:'Annular solar eclipses',scientific:'Apparent size and the antumbra',category:'Astronomy',group:'Moon and eclipses',aliases:['ring of fire','annulus','solar eclipse'],refs:['types','eclipse','solarSafety'],
  summary:'An annular eclipse occurs when the aligned Moon appears too small to cover the Sun’s entire disk.',
  body:'The Moon’s apparent diameter changes with its distance. Where an observer sees the smaller lunar disk entirely inside the solar disk, a bright ring of the Sun remains. Outside the central path another observer may see only a partial eclipse.',
  context:'Do not mistake the ring for the solar corona visible during totality. It is the uncovered bright surface of the Sun. There is no safe naked-eye interval during an annular eclipse.',
  facts:['Annular means ring-shaped.','The Sun’s surface remains partly exposed throughout annularity.','Location determines whether the event looks annular or partial.'],related:['eclipse-seasons','stellar-parallax'],
  safety:'Do not look at the Sun without proper solar eye protection during any part of an annular eclipse. Ordinary sunglasses are not sufficient.'},
{id:'stellar-parallax',title:'How stellar parallax measures distance',scientific:'Astrometric parallax',category:'Astronomy',group:'Stars and distance',aliases:['parsec','distance to stars','apparent shift'],refs:['parallax'],
  summary:'A nearby star seems to shift against farther stars when our viewpoint changes. That tiny angle reveals its distance.',
  body:'Compare the star from positions on opposite sides of Earth’s orbit. To a good approximation, the parallax angle is half the apparent shift attributed to the orbit, after accounting for proper motion. A nearer star produces a larger shift for the same baseline.',
  context:'By definition, a parallax of one arcsecond corresponds to one parsec. Simple inversion works best for well-measured angles; a noisy or negative measured parallax should not be interpreted as a literal negative distance.',
  facts:['The effect depends on viewpoint, not a sudden stellar jump.','One arcsecond is one three-thousand-six-hundredth of a degree.','Parallax and proper motion are distinct.'],related:['eclipse-seasons','annular-solar-eclipse']}
])];
