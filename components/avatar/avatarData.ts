export type AssetBehavior = "scale" | "swing" | "static" | "slide" | "scroll";
export interface DeskAsset {
  id: string;
  src: string;
  alt: string;
  zIndex: string;
  behavior?: AssetBehavior;
  hitbox?: {
    top: string;
    left: string;
    width: string;
    height: string;
  };
  origin: string;
}

export const AVATAR_LAYERS = {
  chair: "/avatar/13.png",
  tableBase: "/avatar/21.png",
  tableTop: "/avatar/7.png",
  character: {
    idle: { open: "/avatar/1.png", blink: "/avatar/2.png" },
    left: { open: "/avatar/3.png", blink: "/avatar/4.png" },
    right: { open: "/avatar/5.png", blink: "/avatar/6.png" },
  },
};

export const DESK_ASSETS: DeskAsset[] = [
  {
    id: "laptop",
    src: "/avatar/10.png",
    alt: "Laptop",
    zIndex: "z-50",
    behavior: "scale",
    hitbox: { top: "18%", left: "20%", width: "26%", height: "21%" },
    origin: "33% 28%",
  },
  {
    id: "coffee",
    src: "/avatar/8.png",
    alt: "Iced Coffee",
    zIndex: "z-50",
    behavior: "scale",
    hitbox: { top: "24%", left: "14%", width: "10%", height: "17%" },
    origin: "19% 32%",
  },
  {
    id: "cake",
    src: "/avatar/9.png",
    alt: "Strawberry Cake",
    zIndex: "z-50",
    behavior: "scale",
    hitbox: { top: "35%", left: "19%", width: "13%", height: "11%" },
    origin: "26% 40%",
  },
  {
    id: "tablet",
    src: "/avatar/11.png",
    alt: "Tablet",
    zIndex: "z-50",
    behavior: "scale",
    hitbox: { top: "27%", left: "38%", width: "19%", height: "14%" },
    origin: "47% 34%",
  },
  {
    id: "notebook",
    src: "/avatar/12.png",
    alt: "Sketchbook",
    zIndex: "z-50",
    behavior: "scale",
    hitbox: { top: "38%", left: "35%", width: "25%", height: "13%" },
    origin: "48% 44%",
  },
  {
    id: "camera",
    src: "/avatar/14.png",
    alt: "Digital Camera",
    zIndex: "z-50",
    behavior: "scale",
    hitbox: { top: "42%", left: "30%", width: "14%", height: "10%" },
    origin: "37% 47%",
  },
  {
    id: "bag",
    src: "/avatar/16.png",
    alt: "Shoulder Bag",
    zIndex: "z-45",
    behavior: "static",
    origin: "80% 45%",
  },
  {
    id: "keychain",
    src: "/avatar/15.png",
    alt: "Puppy Keychain",
    zIndex: "z-50",
    behavior: "swing", 
    hitbox: { top: "45%", left: "73%", width: "8%", height: "13%" },
    origin: "76.8% 46%", 
  },
  {
    id: "books",
    src: "/avatar/17.png",
    alt: "Algorithms & Atomic Habits Books",
    zIndex: "z-50",
    behavior: "scale", 
    hitbox: { top: "71%", left: "65%", width: "19%", height: "13%" },
    origin: "75% 78%",
  },
  {
    id: "basketball",
    src: "/avatar/18.png",
    alt: "Basketball",
    zIndex: "z-40",
    behavior: "slide",
    hitbox: { top: "63%", left: "73%", width: "14%", height: "14%" },
    origin: "80% 70%",
  },
{
    id: "character",
    src: "", 
    alt: "About Me (Click to scroll to profile)",
    zIndex: "z-[42]", 
    behavior: "scroll",
    hitbox: {
      top: "14%",
      left: "40%",
      width: "22%",
      height: "44%",
    },
    origin: "50% 35%",
  },
];