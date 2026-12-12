export type DeskSoundKey =
  | "chime"
  | "shutter"
  | "paper"
  | "click"
  | "pop" 
  | "bounce";

export interface SoundConfig {
  src: string;
  volume?: number; // 0.0 ถึง 1.0 (ค่าเริ่มต้น 0.5)
}

export const SOUND_ASSETS: Record<DeskSoundKey, SoundConfig> = {
  chime: { src: "/sounds/chime.wav", volume: 0.45 },
  shutter: { src: "/sounds/shutter.wav", volume: 0.5 },
  paper: { src: "/sounds/paper.wav", volume: 0.4 },
  click: { src: "/sounds/click.wav", volume: 0.35 },
  pop: { src: "/sounds/pop.mp3", volume: 0.4 },
  bounce: { src: "/sounds/bounce.wav", volume: 0.7 },
};

export const ASSET_SOUND_MAP: Record<string, DeskSoundKey> = {
  keychain: "chime",
  camera: "shutter",
  notebook: "paper",
  books: "paper",
  laptop: "click",
  tablet: "click",
  coffee: "pop",
  cake: "pop",
  basketball: "bounce",
};

export function playAssetSound(assetId: string) {
  if (typeof window === "undefined") return;

  const soundKey = ASSET_SOUND_MAP[assetId];
  if (!soundKey) return;

  const config = SOUND_ASSETS[soundKey];
  if (!config) return;

  try {
    const audio = new Audio(config.src);
    audio.volume = config.volume ?? 0.5;
    audio.currentTime = 0; // รีเซ็ตเวลาเผื่อกดรัวๆ
    audio.play().catch(() => {
      // กัน error กรณีเบราว์เซอร์บล็อกเสียงหรือยังไม่ได้วางไฟล์
    });
  } catch {
    // ignore
  }
}