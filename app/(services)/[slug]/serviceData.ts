export type ServicePortfolio = {
  slug: string;
  label: string;
  images: string[];

  imagePairs?: Array<{
    preview: string;
    day: string;
    night: string;
  }>;

  eyebrow: string;
  heading: string;
  headingAccent: string;
  intro: string;
  heroImage: string;
  heroImageAlt: string;
  overviewTitle: string;
  overview: [string, string];
  overviewImage: string;
  overviewImageAlt: string;

  capabilities: Array<{
    title: string;
    description: string;
  }>;

  gallery: Array<{
    src: string;
    alt: string;
  }>;

  process: Array<{
    title: string;
    description: string;
  }>;

  seoDescription: string;
};

const imagePaths = (folder: string, names: string[]) =>
  names.map((name) => `/${folder}/${name}`);

export const servicePortfolios: ServicePortfolio[] = [
  {
    slug: "retail-projects",
    label: "Retail Projects",
    images: imagePaths("retailproject", [
      
      "14oct2.jpeg",
      "14oct3.jpeg",
      "Retail Spaces 12.jpg",
       "14oct1.jpeg",
      "Retail Spaces 04.jpg",
      "Retail Spaces 06.jpg",
      "Retail Spaces 08.jpg",
      "Retail Spaces 11.jpg",
      "retail1.jpeg",
"retail1.jpeg",
"retail3.jpeg",
"retailp1.jpeg",
"retailp2.jpeg",
"retailp3.jpeg",
"retailp4.jpeg",
"retailp5.jpeg",
"retailp6.jpeg",
"retail3.jpeg",
"reatil2.jpeg"
      
     
    ]),
    eyebrow: "Retail environments",
    heading: "Retail spaces",
    headingAccent: "that feel like your brand.",
    intro:
      "We turn a retail brief into an environment with a clear point of view — one that guides people, supports the product and makes every visit feel considered.",
    heroImage: "/retailproject/Retail Spaces 12.jpg",
    heroImageAlt: "Retail environment designed by Planet Dezign",
    overviewTitle: "Every square foot earns its place.",
    overview: [
      "A great store does more than look good. It makes the brand easier to understand, gives products room to perform and helps customers move through the space naturally.",
      "From flagship stores and shop-in-shops to rollout formats, we bring strategy, spatial design, material thinking and execution together in one considered process.",
    ],
    overviewImage: "/retailproject/Retail Spaces 06.jpg",
    overviewImageAlt: "Detail of a Planet Dezign retail project",
    capabilities: [
      {
        title: "Retail strategy",
        description:
          "Clarifying the role of the space, its audience and the moments that matter most.",
      },
      {
        title: "Spatial design",
        description:
          "Planning customer flow, fixture placement and focal points around real behaviour.",
      },
      {
        title: "Material direction",
        description:
          "Balancing finish, durability and brand character across every touchpoint.",
      },
      {
        title: "Build & rollout",
        description:
          "Taking the design through detailing, fabrication, site coordination and handover.",
      },
    ],
    gallery: [
      {
        src: "/retailproject/Retail Spaces 03.jpg",
        alt: "Branded retail interior",
      },
      {
        src: "/retailproject/Retail Spaces 08.jpg",
        alt: "Retail display and customer experience",
      },
      {
        src: "/retailproject/Retail Spaces 11.jpg",
        alt: "Retail project detailing",
      },
    ],
    process: [
      {
        title: "Listen",
        description:
          "We begin with the business, the audience and the brand experience the space needs to deliver.",
      },
      {
        title: "Shape",
        description:
          "We turn insight into layouts, design direction and a clear customer journey.",
      },
      {
        title: "Detail",
        description:
          "Materials, fixtures, graphics and technical details are resolved for the real world.",
      },
      {
        title: "Deliver",
        description:
          "Our teams coordinate fabrication and execution to bring the concept to life with care.",
      },
    ],
    seoDescription:
      "Retail store design, shop-in-shop and branded environment projects by Planet Dezign.",
  },
  {
    slug: "retail-displays",
    label: "Retail Displays",
    images: imagePaths("retaildisplay", [
      "Point of Purchase 01.jpg",
      "Point of Purchase 02.jpg",
      "Point of Purchase 03.jpg",
      "Point of Purchase 04.jpg",
      "Point of Purchase 05.jpg",
      "Point of Purchase 06.jpg",
      "Point of Purchase 07.jpg",
      "Point of Purchase 08.jpg",
      "Point of Purchase 09.jpg",
      "Point of Purchase 10.jpg",
      "Point of Purchase 11.jpg",
      "Point of Purchase 12.jpg",
      "Point of Purchase 13.jpg",
      "Point of Purchase 14.jpg",
      "Point of Purchase 15.jpg",
      "Point of Purchase 16.jpg",
      "Point of Purchase 17.jpg",
      "Point of Purchase 18.jpg",
      "Point of Purchase 19.jpg",
      "Point of Purchase 20.jpg",
      "Point of Purchase 21.jpg",
      "Point of Purchase 22.jpg",
      "Point of Purchase 23.jpg",
      "Point of Purchase 24.jpg",
      "Point of Purchase 25.jpg",
      "Point of Purchase 26.jpg",
      "Point of Purchase 27.jpg",
      "Point of Purchase 28.jpg",
      "Point of Purchase 29.jpg",
      "Point of Purchase 30.jpg",
      "Point of Purchase 31.jpg",
      "Point of Purchase 32.jpg",
      "Point of Purchase 33.jpg",
      "Point of Purchase 34.jpg",
      "Point of Purchase 35.jpg",
       "Castrol.jpg",
      
    ]),
    eyebrow: "Point-of-purchase design",
    heading: "Displays that make",
    headingAccent: "products impossible to miss.",
    intro:
      "We design displays that stop the scroll in a physical space: purposeful structures that make a product clearer, more desirable and easier to engage with.",
    heroImage: "/retaildisplay/Point of Purchase 01.jpg",
    heroImageAlt: "Point-of-purchase retail display",
    overviewTitle: "A stronger product story, in three dimensions.",
    overview: [
      "At the shelf, at a counter or in a window, a display has a few seconds to do its job. We make those seconds count through clear hierarchy, a distinctive form and practical shopper interaction.",
      "Our display work connects brand expression with fabrication intelligence, so the idea is not just striking in a render — it is durable, repeatable and ready for retail.",
    ],
    overviewImage: "/retaildisplay/Point of Purchase 18.jpg",
    overviewImageAlt: "Retail display created for a product launch",
    capabilities: [
      {
        title: "Display concepts",
        description:
          "Turning a campaign thought or product benefit into a physical idea with presence.",
      },
      {
        title: "Shopper journey",
        description:
          "Making products easy to notice, understand, touch and choose in the moment.",
      },
      {
        title: "Visual merchandising",
        description:
          "Creating hierarchy and flexibility for changing product stories and store conditions.",
      },
      {
        title: "Production design",
        description:
          "Developing structures, finishes and graphics that work across real retail environments.",
      },
    ],
    gallery: [
      {
        src: "/retaildisplay/Point of Purchase 17.jpg",
        alt: "Vertical point-of-purchase display",
      },
      {
        src: "/retaildisplay/Point of Purchase 26.jpg",
        alt: "Branded retail display unit",
      },
      {
        src: "/retaildisplay/Point of Purchase 14.jpg",
        alt: "Product display detail",
      },
    ],
    process: [
      {
        title: "Focus",
        description:
          "We identify the product, shopper action and message the display needs to lead with.",
      },
      {
        title: "Prototype",
        description:
          "Ideas are tested through form, scale, visibility and how the display will be used.",
      },
      {
        title: "Refine",
        description:
          "We resolve graphics, finishes, stocking logic and the practical details behind the concept.",
      },
      {
        title: "Produce",
        description:
          "Fabrication is managed with an eye on quality, consistency and efficient installation.",
      },
    ],
    seoDescription:
      "Point-of-purchase, visual merchandising and retail display design by Planet Dezign.",
  },
  {
    slug: "kiosks",
    label: "Custom Kiosks",
    images: imagePaths("customkisok", [
      "7f69619e-3189-430c-a8cc-45eb20d71ab3.jpg",
    "14oct.png",

      "Sony.jpg",
      "Sony (1).jpg",
      "Chandu.jpg",
     
      "Crista (3).jpg",
     
      "Tama.jpg",

      "Joy me.jpg",
      
     "customk1.jpeg",
"customk2.jpeg",
"customk3.jpeg",

"14oc.png",
"customk1.jpeg",
"customk2.jpeg",
"customk3.jpeg",
"customk.jpeg",
 "Pan Story (1).jpeg",
    ]),
    eyebrow: "Compact brand experiences",
    heading: "Small footprint.",
    headingAccent: "Big brand presence.",
    intro:
      "A kiosk has to work hard in a small space. We make every edge, product zone and customer interaction count, creating compact experiences that invite people in.",
    heroImage: "/customkisok/Phoenix.jpg",
    heroImageAlt: "Custom branded kiosk",
    overviewTitle: "Built for attention — and everyday use.",
    overview: [
      "The best kiosks feel effortless to approach and intuitive to use. Behind that simplicity is careful planning: staff movement, storage, power, product access and visibility from every angle.",
      "We shape custom kiosk formats for malls, airports, events and high-footfall spaces, balancing brand personality with a format that is practical to run and made to last.",
    ],
    overviewImage: "/customkisok/Sony.jpg",
    overviewImageAlt: "Kiosk designed for a consumer brand",
    capabilities: [
      {
        title: "Format planning",
        description:
          "Organising a compact footprint around staff workflow, storage and customer movement.",
      },
      {
        title: "Brand expression",
        description:
          "Creating an unmistakable visual identity that can be seen from a distance.",
      },
      {
        title: "Product interaction",
        description:
          "Building in the right places to discover, demo, browse and transact.",
      },
      {
        title: "Modular execution",
        description:
          "Designing for dependable fabrication, transport, installation and future adaptation.",
      },
    ],
    gallery: [
      {
        src: "/customkisok/Caprese.jpg",
        alt: "Fashion retail kiosk",
      },
      {
        src: "/customkisok/Pan Story (1).jpeg",
        alt: "Custom kiosk brand experience",
      },
      {
        src: "/customkisok/Chandu.jpg",
        alt: "Compact customer-facing kiosk",
      },
    ],
    process: [
      {
        title: "Map",
        description:
          "We map the site, shopper flow and operating needs before a line is drawn.",
      },
      {
        title: "Create",
        description:
          "A distinctive concept gives the kiosk a clear invitation and a memorable silhouette.",
      },
      {
        title: "Engineer",
        description:
          "We resolve storage, lighting, electrics, materials and every essential operating detail.",
      },
      {
        title: "Install",
        description:
          "The kiosk is fabricated, delivered and set up for a clean, confident opening day.",
      },
    ],
    seoDescription:
      "Custom retail kiosk design, fabrication and installation by Planet Dezign.",
  },
  {
    slug: "commercial-spaces",
    label: "Commercial Spaces",
    images: imagePaths("commercialspace", [
      "ofc spcae 01.jpg",
      "ofc spcae 02.jpg",
      "ofc spcae 03.jpg",
      "ofc spcae 04.jpg",
      "ofc spcae 05.jpg",
      "ofc spcae 06.jpg",
      "ofc spcae 07.jpg",
      "ofc spcae 08.jpg",
      "ofc spcae 09.jpg",
      "ofc1.jpeg",
      "ofc2.jpeg",
      "commershialspae.jpg",
      
    ]),
    eyebrow: "Workplace & commercial interiors",
    heading: "Spaces designed around",
    headingAccent: "the people inside them.",
    intro:
      "We create commercial interiors that support focus, conversation and everyday momentum — environments with a clear identity and the flexibility to work hard over time.",
    heroImage: "/commercialspace/ofc spcae 01.jpg",
    heroImageAlt: "Commercial office interior",
    overviewTitle: "Function, feeling and brand in balance.",
    overview: [
      "A workplace or commercial environment should make the day easier. That means considering circulation, collaboration, light, acoustics and the small rituals that shape how people feel at work.",
      "Our team brings the brand into the built environment without losing sight of performance, helping businesses create spaces that welcome teams, clients and ideas.",
    ],
    overviewImage: "/commercialspace/ofc spcae 07.jpg",
    overviewImageAlt: "Interior design detail in a commercial space",
    capabilities: [
      {
        title: "Workplace strategy",
        description:
          "Understanding how teams work today and what the space needs to enable tomorrow.",
      },
      {
        title: "Space planning",
        description:
          "Creating efficient layouts for focused work, collaboration and hospitality.",
      },
      {
        title: "Interior language",
        description:
          "Developing a material, colour and furniture direction with an authentic brand character.",
      },
      {
        title: "Site delivery",
        description:
          "Coordinating the details that move a design from concept into a finished environment.",
      },
    ],
    gallery: [
      {
        src: "/commercialspace/ofc spcae 06.jpg",
        alt: "Commercial interior feature area",
      },
      {
        src: "/commercialspace/ofc spcae 05.jpg",
        alt: "Commercial workspace interior",
      },
      {
        src: "/commercialspace/ofc spcae 09.jpg",
        alt: "Commercial space planning detail",
      },
    ],
    process: [
      {
        title: "Understand",
        description:
          "We learn from the people, the brief and the way the organisation actually operates.",
      },
      {
        title: "Plan",
        description:
          "Space, flow and programme are organised into a layout with purpose and flexibility.",
      },
      {
        title: "Design",
        description:
          "We bring the atmosphere to life through materials, furniture, lighting and detail.",
      },
      {
        title: "Realise",
        description:
          "Design intent is carried through coordination and execution for a finished space that performs.",
      },
    ],
    seoDescription:
      "Commercial interior and workplace design for modern businesses by Planet Dezign.",
  },
  {
    slug: "factory-spaces",
    label: "Factory Spaces",
    images: imagePaths("factoryspace", [
      "factory4.jpeg",
      "Factory spaces  (16).jpg",
    "Factory spaces  (1).jpg",
"Factory spaces  (10).jpg",
"Factory spaces  (11).jpg",
"Factory spaces  (12).jpg",
"factory2.jpeg",
"Factory spaces  (13).jpg",
"Factory spaces  (14).jpg",
"Factory spaces  (15).jpg",

"factory3.jpeg",

"factory5.jpeg",
"Factory spaces  (17).jpg"
    ]),
    eyebrow: "Operational environments",
    heading: "Better flow for",
    headingAccent: "the work that keeps moving.",
    intro:
      "We plan factory and operational spaces around movement, safety and the people who use them, creating environments where performance and experience can support one another.",
    heroImage: "/factoryspace/Factory spaces  (1).jpg",
    heroImageAlt: "Factory space designed by Planet Dezign",
    overviewTitle: "Operational clarity, built into the space.",
    overview: [
      "Industrial spaces are complex, active environments. Good planning has to account for processes, people, materials and safety without making the place feel purely functional or impersonal.",
      "We bring a design-led approach to operational facilities, helping businesses improve workflow while creating a clearer, more welcoming environment for teams and visitors.",
    ],
    overviewImage: "/factoryspace/Factory spaces  (10).jpg",
    overviewImageAlt: "Factory interior environment",
    capabilities: [
      {
        title: "Workflow planning",
        description:
          "Making movement through the facility more legible, efficient and suited to daily operations.",
      },
      {
        title: "People-first zones",
        description:
          "Designing practical areas for teams, visitors, training and essential support functions.",
      },
      {
        title: "Environmental graphics",
        description:
          "Using wayfinding and communication to reinforce clarity, safety and brand culture.",
      },
      {
        title: "Robust execution",
        description:
          "Selecting finishes and details that are designed for demanding, high-use environments.",
      },
    ],
    gallery: [
      {
        src: "/factoryspace/Factory spaces  (16).jpg",
        alt: "Factory workspace planning",
      },
      {
        src: "/factoryspace/Factory spaces  (17).jpg",
        alt: "Designed factory environment",
      },
      {
        src: "/factoryspace/Factory spaces  (9).jpg",
        alt: "Operational space design detail",
      },
    ],
    process: [
      {
        title: "Observe",
        description:
          "We start with the real patterns of work, movement, access and safety on site.",
      },
      {
        title: "Organise",
        description:
          "The plan brings process areas, people zones and communication into a clearer whole.",
      },
      {
        title: "Specify",
        description:
          "Materials and details are selected for durability, maintenance and the right experience.",
      },
      {
        title: "Execute",
        description:
          "We coordinate the build with respect for operational needs and day-to-day continuity.",
      },
    ],
    seoDescription:
      "Factory and operational space planning, interiors and environmental design by Planet Dezign.",
  },
 {
  slug: "signage-facade",
  label: "Signage & Facade",

  images: imagePaths("signagefacade", [
    "BS.png",
    "STdv.png",
  "Armani Exchange- Logo.png",
    "Triumph.png",
    "Usha.png",
    "asianpaintbuilding.jpeg",
    "CBnv.png",
    "Vogue.jpg",
    "Wrangler.png",
      "APCI.png",
      "CC.png",
        "chatgpt-image-sep-8-2026.png",
        "bandkob.jpeg",
 "sleepco2.jpeg",
"spco1.jpeg",
       "oppo-corner-store-signage.jpg",
      "14oct3.jpeg"


  ]),

  imagePairs: [
  {
    preview: "/signagefacade/CBdv.png",
    day: "/signagefacade/CBdv.png",
    night: "/signagefacade/CBnv.png",
  },
  {
    preview: "/signagefacade/STdv.png",
    day: "/signagefacade/STdv.png",
    night: "/signagefacade/STnv.png",
  },
],

  eyebrow: "Exterior brand presence",

  heading: "A first impression",

  headingAccent: "that stays with people.",

  intro:
    "We turn buildings and storefronts into clear brand signals, bringing together scale, materials, lighting and wayfinding to make a place easy to find and hard to forget.",

  heroImage: "/signagefacade/BS.png",

  heroImageAlt: "Exterior facade and signage project",

  overviewTitle: "Make the outside work as hard as the inside.",

  overview: [
    "Your facade is often the first physical moment someone has with the brand. It needs to be visible, relevant to its surroundings and precise enough to hold up through weather, distance and time.",
    "We create exterior identities from sign systems and illuminated letters to complete facade treatments, balancing visual impact with site conditions, regulations and build quality.",
  ],

  overviewImage: "/signagefacade/Triumph.png",

  overviewImageAlt: "Illuminated facade signage",

  capabilities: [
    {
      title: "Facade concepts",
      description:
        "Creating a visual identity for the building that feels strong from near and far.",
    },
    {
      title: "Signage systems",
      description:
        "Designing legible, consistent sign families for arrival, navigation and recognition.",
    },
    {
      title: "Lighting design",
      description:
        "Using illumination to extend visibility and atmosphere from daytime into night.",
    },
    {
      title: "Technical delivery",
      description:
        "Resolving materials, mounting, site constraints and installation with disciplined care.",
    },
  ],

  gallery: [
    {
      src: "/signagefacade/CBdv.png",
      alt: "Branded exterior signage",
    },
    {
      src: "/signagefacade/APCI.png",
      alt: "Vertical facade design",
    },
    {
      src: "/signagefacade/STdv.png",
      alt: "Storefront signage",
    },
  ],

  process: [
    {
      title: "Read the site",
      description:
        "We study the building, viewing distances, context and practical site constraints.",
    },
    {
      title: "Set the signal",
      description:
        "A clear hierarchy defines what people see first and how the brand comes through.",
    },
    {
      title: "Resolve the detail",
      description:
        "Materials, lighting, graphics and technical connections are developed for the site.",
    },
    {
      title: "Bring it to life",
      description:
        "Fabrication and installation are closely coordinated for a finish that holds its presence.",
    },
  ],

  seoDescription:
    "Signage, facade design, exterior branding and installation by Planet Dezign.",
},
];

export function getServicePortfolio(slug: string) {
  return servicePortfolios.find((service) => service.slug === slug);
}
