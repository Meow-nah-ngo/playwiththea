export interface FolderCardItem {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  href?: string;
  previews?: string[];
  cardPosition: string;
}

export const FOLDER_CARDS: Record<string, FolderCardItem> = {
  // ================= ฝั่งซ้าย (3 ชิ้น: บน / กลาง / ล่าง) =================
  laptop: {
    id: "laptop",
    tag: "*01 WEB & SOFTWARE DEV.",
    title: "5 projects",
    subtitle: "click to open",
    href: "#projects",
    previews: [
      "/projects/hris-portal/1.png",
      "/projects/regret-purchase-analyzer/1.png",
      "/projects/adaptive-learning-chatbot/1.png",
    ],
    cardPosition: "mt-4 md:mt-0 md:top-[12%] md:left-0",
  },
  camera: {
    id: "camera",
    tag: "*04 CANON EOS M10.",
    title: "Photo journal",
    subtitle: "click to open",
    href: "/playground",
    previews: [
      "/artwork/1735819501085.jpg",
      "/artwork/127363.jpg",
      "/artwork/PNG879985612398prep.png",
    ],
    cardPosition: "mt-4 md:mt-0 md:top-[38%] md:left-0",
  },
  notebook: {
    id: "notebook",
    tag: "*03 ILLUSTRATION & 2D ART.",
    title: "12 artworks",
    subtitle: "click to open",
    href: "/playground",
    previews: [
      "/artwork/isometric.png",
      "/artwork/1728442017713.png",
      "/artwork/ramen.png",
    ],
    cardPosition: "mt-4 md:mt-0 md:bottom-[14%] md:left-0",
  },

  // ================= ฝั่งขวา (3 ชิ้น: บน / กลาง / ล่าง) =================
  tablet: {
    id: "tablet",
    tag: "*02 UX/UI & PROTOTYPES.",
    title: "4 designs",
    subtitle: "click to open",
    href: "#projects",
    previews: [
      "/projects/rada-sync/1.png",
      "/projects/learning-platform/1.png",
      "/projects/ari-lpr-fast-track/1.png",
    ],
    cardPosition: "mt-4 md:mt-0 md:top-[16%] md:right-0",
  },
  basketball: {
    id: "basketball",
    tag: "*06 OFF-SCREEN & SPORTS.",
    title: "Hoops & Run",
    subtitle: "3-4x a week",
    href: "/playground",
    previews: [
      "/artwork/127394_0.jpg",
      "/artwork/127402_0.jpg",
      "/artwork/127393_0.jpg",
    ],
    cardPosition: "mt-4 md:mt-0 md:top-[42%] md:right-0",
  },
  books: {
    id: "books",
    tag: "*05 Plan & Learn.",
    title: "Food Hunt 2027",
    subtitle: "click to open",
    href: "#about",
    previews: [
      "/artwork/127410_0.jpg",
      "/artwork/127413.jpg",
      "/artwork/127409_0.jpg",
    ],
    cardPosition: "mt-4 md:mt-0 md:bottom-[14%] md:right-0",
  },
  coffee: {
    id: "coffee",
    tag: "*SUPPORT & FUEL.",
    title: "Buy me a coffee",
    subtitle: "fuel my next late-night code",
    href: "https://ko-fi.com/buytheaacoffee",
    cardPosition: "mt-4 lg:mt-0 lg:top-[22%] lg:left-0",
  },
};

