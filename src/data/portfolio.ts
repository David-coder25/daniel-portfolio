const videoThumbnail = (videoId: string) =>
  `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`

export const media = {
  car: "https://images.unsplash.com/photo-1628890954311-74476fcbf0d4?auto=format&fit=crop&w=1800&q=88",

  carWide:
    "https://images.unsplash.com/photo-1623346483743-b968a27ed34c?auto=format&fit=crop&w=1800&q=88",

  camera:
    "https://images.unsplash.com/photo-1641146715549-58d8d543ae90?auto=format&fit=crop&w=1800&q=88",

  editor:
    "https://images.unsplash.com/photo-1619850015633-5cb0c02b1eb5?auto=format&fit=crop&w=1800&q=88",

  mixer:
    "https://images.unsplash.com/photo-1619850015546-84a1c7b7aed0?auto=format&fit=crop&w=1800&q=88",

  abstract:
    "https://images.unsplash.com/photo-1709377195538-5522ed0f9e10?auto=format&fit=crop&w=1800&q=88",

  light:
    "https://images.unsplash.com/photo-1700938551374-7ec1983ef60d?auto=format&fit=crop&w=1800&q=88",
}

export interface Project {
  n: string

  title: string

  category: string

  meta: string

  videoId: string

  description: string

  image: string
}

export const projects: Project[] = [
  {
    n: "01",

    title: "Salem Sahodaya Athletic Meet 2026–2027",

    category: "AI COMMERCIAL",

    meta: "AI COMMERCIAL",

    videoId: "-UPls2ELwdI",

    description:
      "A 58-second AI-generated commercial for the Salem Sahodaya Athletic Meet — AI video generation finished as a scroll-stopping ad creative.",

    image: videoThumbnail("-UPls2ELwdI"),
  },

  {
    n: "02",

    title: "Switzerland Travel Vlog",

    category: "TRAVEL VLOG",

    meta: "TRAVEL VLOG",

    videoId: "FdpGfYKy0aM",

    description:
      "Scenic long-form edit — story-first structure, music-driven pacing and clean color that lets the landscape sell itself.",

    image: videoThumbnail("FdpGfYKy0aM"),
  },

  {
    n: "03",

    title: "Camper Van Adventure",

    category: "TRAVEL VLOG",

    meta: "TRAVEL VLOG",

    videoId: "9AbQX1i6na4",

    description:
      "Road-trip storytelling with a hook up front, tight cuts between stops and sound design that keeps the journey moving.",

    image: videoThumbnail("9AbQX1i6na4"),
  },

  {
    n: "04",

    title: "Fishing Trip Vlog",

    category: "TRAVEL VLOG",

    meta: "TRAVEL VLOG",

    videoId: "FxHj5l5_k7s",

    description:
      "Building suspense toward the catch — pacing, reaction cuts and captions timed so viewers stay for the payoff.",

    image: videoThumbnail("FxHj5l5_k7s"),
  },

  {
    n: "05",

    title: "Caravan Journey",

    category: "TRAVEL VLOG",

    meta: "TRAVEL VLOG",

    videoId: "MZ4mxMADr6w",

    description:
      "Long-form caravan travel edit — clear chapters, B-roll rhythm and an ending that points viewers to the next video.",

    image: videoThumbnail("MZ4mxMADr6w"),
  },

  {
    n: "06",

    title: "New Car Day",

    category: "VLOG",

    meta: "VLOG",

    videoId: "-EplkjXjb0Y",

    description:
      "Big-moment vlog editing — reveal pacing and energetic cuts that build to the big moment.",

    image: videoThumbnail("-EplkjXjb0Y"),
  },
]

export const projectFilters = [
  "ALL",

  "AI COMMERCIAL",

  "TRAVEL VLOG",

  "VLOG",
] as const

export type ProjectFilter = typeof projectFilters[number]

export interface Service {
  n: string

  title: string

  description: string

  tags: readonly string[]
}

export const services: readonly Service[] = [
  {
    n: "01",

    title: "YOUTUBE LONG-FORM",

    description:
      "Edited for watch time, with a hook in the first 30 seconds, no dead air and a reason to stay to the end screen.",

    tags: ["Retention structure", "Captions", "Sound design", "Color grade"],
  },

  {
    n: "02",

    title: "TRAVEL VLOGS",

    description:
      "Raw footage turned into a story of the journey, people and payoff.",

    tags: [
      "Story pacing",

      "B-roll rhythm",

      "Music & SFX",

      "Maps & titles",

      "End-screen setup",
    ],
  },

  {
    n: "03",

    title: "SHORTS & REELS",

    description:
      "Vertical cuts built to stop the scroll, with punchy first frames and loop-friendly endings.",

    tags: [
      "9:16 vertical",
      "Animated captions",
      "Hook-first cuts",
      "Trending audio",
    ],
  },

  {
    n: "04",

    title: "AI UGC ADS",

    description:
      "AI UGC-style ads for products and brands, with scripted hooks, fast cuts and a clear call to action.",

    tags: ["Ad hooks", "UGC style", "Captions", "Multiple variants"],
  },
]

export const faq: readonly [string, string][] = [
  [
    "What do you need from me to start?",

    "Absolutely. Send the raw footage, brand assets and brief—I handle the structure, edit and finish.",
  ],

  [
    "What software do you edit in?",

    "DaVinci Resolve, Premiere Pro and After Effects.",
  ],

  [
    "Where are you based? Can we work across time zones?",

    "I'm based in Tirunelveli, India. My workflow is built for remote collaboration with creators, brands and agencies worldwide.",
  ],

  [
    "How do I hire and pay you?",

    "Book and pay securely through Contra, or get in touch by email to discuss your project.",
  ],
]

export const testimonials = [
  [
    "Daniel understood exactly what the video needed. The pacing and transitions completely changed the final result.",

    "CLIENT NAME",

    "CREATOR / BRAND",
  ],

  [
    "The process was clear, collaborative and fast. Every detail felt considered, right through to the final frame.",

    "CLIENT NAME",

    "AGENCY PARTNER",
  ],

  [
    "The edit gave our idea the energy it was missing. It felt polished, intentional and made for the audience.",

    "CLIENT NAME",

    "BUSINESS / CREATOR",
  ],
] as const

export const whyHighlights = [
  "4+ YEARS PROFESSIONAL EDITING",

  "TRAVEL VLOG SPECIALTY",

  "YOUTUBE + AI UGC ADS",

  "RETENTION-FOCUSED CUTS",

  "UPLOAD-READY DELIVERY",

  "REMOTE WORLDWIDE",
]

export const processSteps = [
  ["01", "SEND YOUR FOOTAGE", "Raw clips, channel, style and deadline."],

  ["02", "PLAN & QUOTE", "Agree style, scope, price and deadline."],

  ["03", "EDIT & FEEDBACK", "Full edit, refined with your feedback."],

  ["04", "DELIVER & UPLOAD", "Final video, then plan the next one."],
] as const

export const editingSteps = [
  "Hooks first: the best moment goes up front.",

  "Tight pacing: cut dead air and repetition.",

  "Captions that read fast: clean, well-timed, for sound-off viewers.",

  "Sound design: music, ambience and effects mixed under the voice.",

  "Color grading: consistent, vibrant color across cameras and days.",

  "Upload-ready finish: clean export, checked end to end.",
]

export const thumbnailItems = [
  ["FULL SPEED", media.car],

  ["THE SETUP", media.camera],

  ["MAKE IT MATTER", media.abstract],

  ["NIGHT DRIVE", media.carWide],

  ["IN MOTION", media.light],

  ["BEHIND THE SOUND", media.mixer],
]

export const socialMetrics = [
  "HOOK",

  "PACING",

  "RETENTION",

  "VISUAL IMPACT",

  "STORY",
]

export const tools = ["DAVINCI RESOLVE", "PREMIERE PRO", "AFTER EFFECTS"]

export const collaborations = [
  [
    "CREATORS",

    "YouTube, reels, shorts, personal brands and content series.",
  ],

  [
    "BRANDS",

    "Advertisements, promotional content, launches and campaigns.",
  ],

  [
    "AGENCIES",

    "Editing support, motion graphics, thumbnails and production collaboration.",
  ],
] as const
