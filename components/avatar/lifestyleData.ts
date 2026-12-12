export interface LifestylePopContent {
  type: "bubble" | "card";
  title?: string;
  subtitle?: string;
  messages?: string[]; // สำหรับสุ่มข้อความใน bubble
  photos?: { src: string; caption: string; date?: string }[]; // สำหรับ camera
  stats?: { label: string; value: string }[]; // สำหรับ basketball
}

export const LIFESTYLE_ITEMS: Record<string, LifestylePopContent> = {
  keychain: {
    type: "bubble",
    messages: [
      "Have a cozy coding day! 🐾",
      "Don't forget to stretch and take breaks! 🧘",
      "You're doing great today 🤍",
      "staying hydrated is key! 💧",
    ],
  },
  coffee: {
    type: "bubble",
    messages: [
      "Caffeine Level: 85% — Ready to code ☕",
      "Iced Americano mode: ON ⚡",
      "Fueling up for Next.js & Figma 💻",
    ],
  },
  cake: {
    type: "bubble",
    messages: [
      "Strawberry Shortcake = Instant Happiness 🍰",
      "Sweet treat break! 🍓✨",
      "100% sugar boost for debugging 🎀",
    ],
  },
  camera: {
    type: "card",
    title: "Shot on Canon EOS M10 📷",
    subtitle: "saved memories from my weekend adventures",
    photos: [
      {
        src: "/gallery/photo-1.jpg",
        caption: "Warm tungsten evening",
        date: "2026",
      },
      {
        src: "/gallery/photo-2.jpg",
        caption: "Cozy cafe corner",
        date: "2026",
      },
      {
        src: "/gallery/photo-3.jpg",
        caption: "Weekend walk",
        date: "2026",
      },
    ],
  },
  basketball: {
    type: "card",
    title: "Off-Screen & Active 🏀",
    subtitle: "",
    stats: [
      { label: "Favorite Sport", value: "Basketball & Badminton 🏸" },
      { label: "Running Routine", value: "20-min Park Run (3-4x / week) 🏃🏻‍♀️" },
      { label: "Current Mood", value: "Chasing sunsets & good pace ✨" },
    ],
  },
};