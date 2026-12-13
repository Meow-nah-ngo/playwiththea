export interface ProjectItem {
  id: string;
  title: string;
  year: string;
  role: string;
  summary: string;
  overview?: string;
  highlights?: string[];
  tags: string[];
  coverImage: string;
  galleryImages?: string[];
  accentColor: string;
  liveUrl?: string;
  githubUrl?: string;
}

export interface ProjectFolder {
  id: string;
  name: string;
  subtitle: string;
  folderColor: string;
  tabColor: string;
  iconUrl?: string;
  projects: ProjectItem[];
}

export const PROJECT_FOLDERS: ProjectFolder[] = [
  {
    id: "fullstack",
    name: "Web & Systems",
    subtitle: "Full-stack apps & backend architecture",
    folderColor: "#dbe4f0",
    tabColor: "#93a3bc",
    projects: [
      {
        id: "suedeemai",
        title: "ซื้อดีไหม.com",
        year: "2026",
        role: "Full-stack Developer & UI Designer",
        summary:
          "Purchase decision calculator computing cost-per-use, work-hour trade-offs, weighted Regret Rate, and AI commentary.",
        overview:
          "Designed and built a web application that helps users evaluate impulse purchases by translating item prices into tangible metrics—such as cost-per-use, equivalent working hours, and a custom weighted Regret Rate—paired with candid AI-generated feedback.",
        highlights: [
          "Engineered a weighted Regret Rate scoring algorithm combining necessity, usage frequency, and budget ratio.",
          "Translated item prices into real-world trade-offs (work hours & daily meal equivalents) for instant clarity.",
          "Built responsive interactive UI with Next.js App Router, React, and Tailwind CSS.",
        ],
        tags: ["Next.js", "React", "Tailwind CSS"],
        coverImage: "/projects/suedeemai.jpg",
        accentColor: "#93a3bc",
        liveUrl: "https://suedeemai.com",
      },
      {
        id: "animal-spotting",
        title: "Animal Spotting Map",
        year: "2026",
        role: "Full-stack Developer",
        summary:
          "Campus wildlife spotting & collection web app with geolocation pins, relational photo logs, and interactive map layers.",
        overview:
          "A full-stack campus wildlife mapping and collection platform allowing students to log animal sightings with geolocation coordinates, categorize species, and explore real-time map markers.",
        highlights: [
          "Modeled normalized MySQL relational schema across users, categories, animals, spots, and photos using Sequelize.",
          "Integrated Leaflet.js and OpenStreetMap for interactive pin clustering and species filtering.",
          "Developed RESTful API endpoints in Node.js and Express with image upload handling.",
        ],
        tags: ["Node.js", "Sequelize", "MySQL", "Leaflet.js"],
        coverImage: "/projects/animal-spotting.jpg",
        accentColor: "#9ab8a8",
        githubUrl: "https://github.com/Meow-nah-ngo",
      },
      {
        id: "ticket-engine",
        title: "Concurrent Ticket Engine",
        year: "2026",
        role: "Backend & Systems Developer",
        summary:
          "Multi-threaded Java socket server with Message Queue processing, terminal TUI, and 250-thread race condition stress testing.",
        overview:
          "An Operating Systems engineering project simulating high-concurrency concert ticket reservations using raw Java sockets, thread synchronization, and asynchronous message queues.",
        highlights: [
          "Eliminated double-booking race conditions under 250+ concurrent simulated client threads.",
          "Implemented a custom terminal user interface (TUI) for live seat-map visualization and queue monitoring.",
          "Containerized the server and stress-testing suite with Docker for reproducible benchmarking.",
        ],
        tags: ["Java", "Sockets", "Message Queue", "Docker"],
        coverImage: "/projects/ticket-engine.jpg",
        accentColor: "#b8b2d8",
        githubUrl: "https://github.com/Meow-nah-ngo",
      },
    ],
  },
  {
    id: "uxui",
    name: "UX/UI & Product",
    subtitle: "Design systems, SRS & user flows",
    folderColor: "#f3dfe3",
    tabColor: "#d9a5b3",
    projects: [
      {
        id: "rada-sync",
        title: "RADA Sync Platform",
        year: "2026",
        role: "Product UX/UI Designer & System Analyst",
        summary:
          "Multi-role influencer campaign, KOL management, and financial disbursement workflows designed with Ant Design in Figma.",
        overview:
          "End-to-end UX/UI design and system specification for an influencer marketing and financial payout platform bridging brands, agencies, and KOLs.",
        highlights: [
          "Designed multi-role wireframes and interactive prototypes in Figma using Ant Design components.",
          "Authored comprehensive user stories and acceptance criteria covering campaign tracking and disbursement approvals.",
          "Streamlined multi-step payout verification flows to reduce manual reconciliation errors.",
        ],
        tags: ["Figma", "Ant Design", "User Stories", "SRS"],
        coverImage: "/projects/rada-sync.jpg",
        accentColor: "#d9a5b3",
      },
      {
        id: "smart-queue",
        title: "Hospital Smart Queue",
        year: "2026",
        role: "System Architect & UX Designer",
        summary:
          "Automated patient routing, real-time queue status, and LINE chatbot notification architecture for NSC 2026.",
        overview:
          "System architecture and user experience blueprint for a smart hospital queue and auto-routing system designed to minimize patient wait-time bottlenecks.",
        highlights: [
          "Drafted full Software Requirement Specifications (SRS) and dynamic patient routing logic.",
          "Designed mobile-first LINE Rich Menu & real-time queue alert flows for patients.",
          "Created end-to-end operational flowcharts in Figma for multi-department triage.",
        ],
        tags: ["System Architecture", "SRS", "Figma", "LINE Flow"],
        coverImage: "/projects/smart-queue.jpg",
        accentColor: "#e2b49a",
      },
      {
        id: "elearning",
        title: "Interactive E-Learning",
        year: "2025",
        role: "UX/UI Designer & Frontend Dev",
        summary:
          "Visual branding, interactive lesson flows, and responsive frontend implementation for self-paced learners.",
        overview:
          "Designed visual identity and interactive course interfaces focused on reducing cognitive load for self-paced online learners.",
        highlights: [
          "Created cohesive visual branding, typography hierarchy, and progress-tracking UI components.",
          "Developed responsive frontend templates with clean HTML, CSS, and vanilla JavaScript.",
        ],
        tags: ["UX/UI", "Branding", "HTML/CSS", "JavaScript"],
        coverImage: "/projects/elearning.jpg",
        accentColor: "#d4c19c",
      },
    ],
  },
  {
    id: "aidata",
    name: "AI & Data",
    subtitle: "LLM workflows, vision & analytics",
    folderColor: "#e6e0f0",
    tabColor: "#a696c8",
    projects: [
      {
        id: "planpy",
        title: "PlanPy Learning Bot",
        year: "2026",
        role: "Software Engineering Intern · NECTEC",
        summary:
          "Adaptive Python tutoring chatbot powered by Typhoon LLM API with personalized learning path tracking.",
        overview:
          "Developed backend orchestration and prompt pipelines at NECTEC for an adaptive learning chatbot that tailors Python exercises to each student's mastery level.",
        highlights: [
          "Built backend logic and structured prompt templates integrated with Typhoon LLM API.",
          "Implemented learning-path state tracking to adapt question difficulty based on student responses.",
        ],
        tags: ["Python", "Typhoon LLM", "Prompt Logic"],
        coverImage: "/projects/planpy.jpg",
        accentColor: "#a696c8",
      },
      {
        id: "overtime-bi",
        title: "1M+ HRIS Overtime BI",
        year: "2026",
        role: "HRIS Data Analyst · Inteqc Global",
        summary:
          "SQL aggregation pipeline and real-time Power BI dashboard analyzing over 1,000,000 employee attendance records.",
        overview:
          "Built a scalable SQL data pipeline and executive Power BI dashboard to uncover overtime patterns, department anomalies, and workforce utilization across over 1 million records.",
        highlights: [
          "Processed and aggregated 1,000,000+ raw HRIS time-attendance records using optimized SQL queries.",
          "Delivered real-time interactive drill-down dashboards in Power BI for HR leadership.",
        ],
        tags: ["SQL", "Power BI", "Data Modeling"],
        coverImage: "/projects/overtime-bi.jpg",
        accentColor: "#8fb3c9",
      },
      {
        id: "agrivision",
        title: "AgriVision Detection",
        year: "2025",
        role: "Computer Vision Developer",
        summary:
          "Real-time livestock detection and counting pipeline trained on YOLOv8 for smart farm monitoring.",
        overview:
          "Trained and evaluated a real-time object detection pipeline using YOLOv8 to automate livestock counting and movement monitoring from farm camera feeds.",
        highlights: [
          "Curated and annotated custom agricultural datasets for multi-angle detection accuracy.",
          "Optimized inference pipeline in Python for real-time video stream tracking.",
        ],
        tags: ["YOLOv8", "Python", "Computer Vision"],
        coverImage: "/projects/agrivision.jpg",
        accentColor: "#a3bfa8",
      },
    ],
  },
];