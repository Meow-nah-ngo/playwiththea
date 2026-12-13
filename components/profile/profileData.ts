export const SOCIAL_LINKS = {
  cvUrl: "/cv/Thitaree_Lumsan_CV.pdf", // Put your PDF inside public/cv/ or paste a Google Drive URL
  github: "https://github.com/Meow-nah-ngo",
  linkedin: "https://www.linkedin.com/in/thitaree-lumsan-012b93325/", 
};

export interface ToolItem {
  name: string;
  desc: string;
  iconUrl: string;
}

export const CARD_PROFILE_DATA = {
  brandName: "playwiththea",
  photoUrl: "/avatar/profile-photo.jpg",
  fullName: "THITAREE LUMSAN",
  roleLine1: "applied computer science",
  roleLine2: "frontend · ux/ui · systems",
  basedIn: "Bangkok, TH",
  openTo: "dev · ui/ux · freelance",
  idCode: "ID · 2026",
  accentColor: "#93a3bc",
  backHeading: "Hi, I'm Kwan!",
  backBio:
    "Year 2 Applied CS student at KMUTT building full-stack web apps, Figma systems, and 2D character art.",
  email: "thitaree1811@gmail.com",
  github: "github.com/Meow-nah-ngo",
  social: "@k_thxl",
};

export const PROFILE_BIO_PARAGRAPHS = [
  {
    before: "I'm Kwan — a Year 2 Applied Computer Science student at ",
    highlight: "King Mongkut's University of Technology Thonburi (KMUTT)",
    after:
      ". Most of my days are split between writing full-stack web apps, mapping out UX/UI systems in Figma, and drawing 2D characters in Procreate.",
  },
  {
    before:
      "Outside of class, I've designed multi-role financial workflows for RADA Sync, built LLM chatbot logic at NECTEC, and written SQL pipelines analyzing over a million HRIS records. I care a lot about interfaces that feel responsive, structured, and easy to read.",
  },
];

export const EDUCATION_LIST = [
  {
    degree: "B.Sc. in Applied Computer Science",
    school: "King Mongkut's University of Technology Thonburi (KMUTT)",
    year: "2025 – Present",
  },
];

export const COMPETITIONS_LIST = [
    {
    title: "NSC 2024",
    detail: "National Software Contest · Software Innovation",
  },
  {
    title: "Arid Hackathon 2023",
    detail: "2nd Place Nationwide · Ari LPR / Fast Track",
  },
];

export const EXPERIENCE_LIST = [  
  {
    role: "Freelance",
    place: "Branding & Interactive Web Application",
    period: "Present",
  },  
  {
    role: "Product UX/UI Designer & System Analyst",
    place: "RADA Sync · ATTRA Inter Group",
    period: "Apr – Jul 2026",
  },
  {
    role: "HRIS Part-Time Staff",
    place: "INTEQC Global · HRIS & HR Portal",
    period: "Dec 2025 – Jan 2026",
  },
  {
    role: "Software Engineering Intern",
    place: "NECTEC · Adaptive Learning LLM Chatbot",
    period: "Oct 2024",
  },
];


export const LANGUAGES_TEXT =
  "Thai (Native) · English (Working) · Mandarin (Conversational)";


export const TOOL_GROUPS: { title: string; items: ToolItem[] }[] = [
  {
    title: "Development & Data",
    items: [
      {
        name: "Next.js",
        desc: "App Router & React application development",
        iconUrl: "https://cdn.simpleicons.org/nextdotjs/171717",
      },
      {
        name: "React",
        desc: "Component architecture & state management",
        iconUrl: "https://cdn.simpleicons.org/react/171717",
      },
      {
        name: "TypeScript",
        desc: "Type-safe frontend development",
        iconUrl: "https://cdn.simpleicons.org/typescript/171717",
      },
      {
        name: "Tailwind CSS",
        desc: "Responsive layouts & styling",
        iconUrl: "https://cdn.simpleicons.org/tailwindcss/171717",
      },
      {
        name: "Node.js",
        desc: "Backend development & REST APIs",
        iconUrl: "https://cdn.simpleicons.org/nodedotjs/171717",
      },
      {
        name: "Python",
        desc: "Data analysis, automation & AI applications",
        iconUrl: "https://cdn.simpleicons.org/python/171717",
      },
      {
        name: "MySQL",
        desc: "Relational database design & SQL queries",
        iconUrl: "https://api.iconify.design/fontisto/mysql.svg",
      },
      {
        name: "Power BI",
        desc: "Data modeling & interactive dashboards",
        iconUrl: "https://api.iconify.design/devicon-plain/powerbi.svg",
      },
      {
        name: "Docker",
        desc: "Containerization & development environments",
        iconUrl: "https://cdn.simpleicons.org/docker/171717",
      },
      {
        name: "Git",
        desc: "Version control & team collaboration",
        iconUrl: "https://cdn.simpleicons.org/git/171717",
      },
    ],
  },
  {
    title: "AI & Automation",
    items: [
      {
        name: "Claude",
        desc: "Building sites & Research copy",
        iconUrl: "https://api.iconify.design/bi/claude.svg",
      },
      {
        name: "YOLOv8",
        desc: "Object detection & computer vision",
        iconUrl: "https://cdn.simpleicons.org/ultralytics/171717",
      },
      {
        name: "n8n",
        desc: "Workflow automation & API integration",
        iconUrl: "https://cdn.simpleicons.org/n8n/171717",
      },
    ],
  },
  {
    title: "Design & Product",
    items: [
      {
        name: "Figma",
        desc: "Wireframing, prototyping & design systems",
        iconUrl: "https://cdn.simpleicons.org/figma/171717",
      },
      {
        name: "Photoshop",
        desc: "Digital illustration & visual assets",
        iconUrl: "https://api.iconify.design/devicon-plain/photoshop.svg",
      },
      {
        name: "Shadcn/ui",
        desc: "Reusable UI components & accessible design systems",
        iconUrl: "https://cdn.simpleicons.org/shadcnui/171717",
      },
      {
        name: "Canva",
        desc: "Quick social & Graphic",
        iconUrl: "https://api.iconify.design/bxl/canva.svg",
      },
      {
        name: "Capcut",
        desc: "Video editor",
        iconUrl: "https://api.iconify.design/hugeicons/capcut.svg",
      },
    ],
  },
];


export const SKILL_TAGS = [
  "Full-stack web",
  "UX/UI & SRS",
  "SQL & data analyst",
  "n8n automation",
  "2D character art",
  "Content creator",
];