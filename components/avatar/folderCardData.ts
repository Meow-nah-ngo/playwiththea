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
      "/previews/dev-1.jpg",
      "/previews/dev-2.jpg",
      "/previews/dev-3.jpg",
    ],
    cardPosition: "mt-4 md:mt-0 md:top-[12%] md:left-0",
  },
  camera: {
    id: "camera",
    tag: "*04 CANON EOS M10.",
    title: "Photo journal",
    subtitle: "click to open",
    href: "#playground",
    previews: [
      "/gallery/photo-1.jpg",
      "/gallery/photo-2.jpg",
      "/gallery/photo-3.jpg",
    ],
    cardPosition: "mt-4 md:mt-0 md:top-[38%] md:left-0",
  },
  notebook: {
    id: "notebook",
    tag: "*03 ILLUSTRATION & 2D ART.",
    title: "12 artworks",
    subtitle: "click to open",
    href: "#playground",
    previews: [
      "/previews/art-1.jpg",
      "/previews/art-2.jpg",
      "/previews/art-3.jpg",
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
      "/previews/ui-1.jpg",
      "/previews/ui-2.jpg",
      "/previews/ui-3.jpg",
    ],
    cardPosition: "mt-4 md:mt-0 md:top-[16%] md:right-0",
  },
  basketball: {
    id: "basketball",
    tag: "*06 OFF-SCREEN & SPORTS.",
    title: "Hoops & Run",
    subtitle: "3-4x a week",
    href: "#playground",
    previews: [
      "/previews/sport-1.jpg",
      "/previews/sport-2.jpg",
      "/previews/sport-3.jpg",
    ],
    cardPosition: "mt-4 md:mt-0 md:top-[42%] md:right-0",
  },
  books: {
    id: "books",
    tag: "*05 Plan & Learn.",
    title: "Planner",
    subtitle: "click to open",
    href: "#about",
    previews: [
      "/previews/book-1.jpg",
      "/previews/book-2.jpg",
      "/previews/book-3.jpg",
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

