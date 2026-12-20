import fs from "fs";
import path from "path";
import PlaygroundMarquee from "@/components/PlaygroundMarquee";

function getArtworkImages() {
  const artworkDir = path.join(process.cwd(), "public/artwork");

  if (!fs.existsSync(artworkDir)) return [];

  const validExtensions = [".jpg", ".jpeg", ".png", ".webp", ".gif", ".avif"];

  return fs
    .readdirSync(artworkDir)
    .filter((file) => {
      const ext = path.extname(file).toLowerCase();
      return validExtensions.includes(ext);
    })
    .sort()
    .map((file) => `/artwork/${encodeURIComponent(file)}`);
}

export default function PlaygroundPage() {
  const images = getArtworkImages();

  return <PlaygroundMarquee images={images} />;
}