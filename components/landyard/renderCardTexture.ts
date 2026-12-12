export interface LanyardCardData {
  brandName?: string;
  photoUrl?: string;
  fullName: string;
  roleLine1: string;
  roleLine2?: string;
  basedIn: string;
  openTo: string;
  idCode?: string;
  accentColor?: string;
  // ข้อมูลด้านหลังบัตร
  backHeading?: string;
  backBio?: string;
  email?: string;
  github?: string;
  social?: string;
}

function loadImg(url?: string): Promise<HTMLImageElement | null> {
  if (!url) return Promise.resolve(null);
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = url;
  });
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export async function generateCardImages(data: LanyardCardData): Promise<{
  frontUrl: string;
  backUrl: string;
}> {
  const W = 1024;
  const H = 1440; // สัดส่วน 1.6 : 2.25 ของ Lanyard portrait
  const accent = data.accentColor || "#5b1924";

  // แถบสีด้านล่างสูงขึ้นเพื่อให้พ้นขอบโค้งและตัวอักษรเด่นชัด
  const barY = 1344;

  // ================= 1. วาดด้านหน้าบัตร (FRONT) =================
  const frontCanvas = document.createElement("canvas");
  frontCanvas.width = W;
  frontCanvas.height = H;
  const fCtx = frontCanvas.getContext("2d")!;

  // พื้นหลังสีขาว
  fCtx.fillStyle = "#ffffff";
  fCtx.fillRect(0, 0, W, H);

  // Header ด้านบน
  fCtx.fillStyle = "#171717";
  fCtx.font = "700 40px ui-monospace, SFMono-Regular, Menlo, monospace";
  fCtx.textAlign = "left";
  fCtx.fillText("✦", 72, 198);

  fCtx.textAlign = "right";
  fCtx.font = "700 38px ui-sans-serif, system-ui, sans-serif";
  fCtx.fillText(data.brandName || "playwiththea", W - 72, 198);

  // กรอบรูปโปรไฟล์ (ปรับความสูงเป็น 720px เพื่อเพิ่มพื้นที่ข้อความด้านล่างให้ใหญ่ขึ้น)
  const photoX = 72;
  const photoY = 232;
  const photoW = W - 144; // 880px
  const photoH = 720;
  const photo = await loadImg(data.photoUrl);

  fCtx.save();
  roundRect(fCtx, photoX, photoY, photoW, photoH, 36);
  fCtx.clip();

  if (photo) {
    const scale = Math.max(photoW / photo.width, photoH / photo.height);
    const drawW = photo.width * scale;
    const drawH = photo.height * scale;
    fCtx.drawImage(
      photo,
      photoX + (photoW - drawW) / 2,
      photoY + (photoH - drawH) / 2,
      drawW,
      drawH
    );
  } else {
    fCtx.fillStyle = "#f4f4f5";
    fCtx.fillRect(photoX, photoY, photoW, photoH);
  }
  fCtx.restore();

  // ชื่อ-นามสกุล ตัวพิมพ์ใหญ่ (ขยายเป็น 66px)
  fCtx.textAlign = "left";
  fCtx.fillStyle = "#171717";
  fCtx.font = "800 66px ui-sans-serif, system-ui, sans-serif";
  fCtx.fillText(data.fullName.toUpperCase(), 72, 1032);

  // ตำแหน่ง / สาขา (ขยายเป็น 44px)
  fCtx.fillStyle = "#525252";
  fCtx.font = "600 44px ui-sans-serif, system-ui, sans-serif";
  fCtx.fillText(data.roleLine1, 72, 1090);
  if (data.roleLine2) {
    fCtx.fillText(data.roleLine2, 72, 1142);
  }

  // เส้นคั่นบางๆ
  fCtx.strokeStyle = "#e5e5e5";
  fCtx.lineWidth = 2;
  fCtx.beginPath();
  fCtx.moveTo(72, 1178);
  fCtx.lineTo(W - 72, 1178);
  fCtx.stroke();

  // Based in & Open to (ขยายเป็น 38px)
  fCtx.font = "600 38px ui-monospace, SFMono-Regular, monospace";
  fCtx.fillStyle = "#8a8a8a";
  fCtx.fillText("based in", 72, 1236);
  fCtx.fillText("open to", 72, 1292);

  fCtx.fillStyle = "#171717";
  fCtx.font = "700 38px ui-sans-serif, system-ui, sans-serif";
  fCtx.fillText(data.basedIn, 285, 1236);
  fCtx.fillText(data.openTo, 285, 1292);

  // แถบบาร์โค้ดด้านล่างสุดของบัตร
  fCtx.fillStyle = accent;
  fCtx.fillRect(0, barY, W, H - barY);

  // วาดเส้นบาร์โค้ดจำลอง
  fCtx.fillStyle = "#ffffff";
  const bars = [4, 2, 6, 3, 2, 5, 2, 4, 6, 2, 3, 5, 2, 4];
  let bx = 72;
  bars.forEach((bw, idx) => {
    if (idx % 2 === 0) fCtx.fillRect(bx, barY + 26, bw * 3.4, 42);
    bx += bw * 3.4 + 5;
  });

  fCtx.font = "700 32px ui-monospace, SFMono-Regular, monospace";
  fCtx.fillText(data.idCode || "ID · 2026", bx + 22, barY + 58);

  fCtx.textAlign = "right";
  fCtx.fillStyle = "rgba(255,255,255,0.95)";
  fCtx.fillText("tap to flip ↻", W - 72, barY + 58);

  // ================= 2. วาดด้านหลังบัตร (BACK) =================
  const backCanvas = document.createElement("canvas");
  backCanvas.width = W;
  backCanvas.height = H;
  const bCtx = backCanvas.getContext("2d")!;

  bCtx.fillStyle = "#ffffff";
  bCtx.fillRect(0, 0, W, H);

  bCtx.textAlign = "left";
  bCtx.fillStyle = "#8a8a8a";
  bCtx.font = "600 38px ui-monospace, SFMono-Regular, monospace";
  bCtx.fillText("say hello ✦", 84, 230);

  bCtx.fillStyle = "#171717";
  bCtx.font = "800 64px ui-sans-serif, system-ui, sans-serif";
  bCtx.fillText(data.backHeading || data.fullName, 84, 305);

  // ข้อความแนะนำตัวสั้นๆ (ตัดบรรทัดอัตโนมัติ)
  bCtx.fillStyle = "#525252";
  bCtx.font = "500 40px ui-sans-serif, system-ui, sans-serif";
  const bio =
    data.backBio ||
    "Applied CS undergrad at KMUTT crafting playful interfaces, full-stack web apps & 2D art.";
  const words = bio.split(" ");
  let line = "";
  let lineY = 385;
  for (const word of words) {
    const test = line + word + " ";
    if (bCtx.measureText(test).width > W - 168) {
      bCtx.fillText(line, 84, lineY);
      line = word + " ";
      lineY += 52;
    } else {
      line = test;
    }
  }
  bCtx.fillText(line, 84, lineY);

  // รายการติดต่อด้านหลังบัตร
  const contacts = [
    { label: "email", value: data.email || "thitaree@example.com" },
    { label: "github", value: data.github || "github.com/playwiththea" },
    { label: "social", value: data.social || "@playwiththea" },
    { label: "location", value: data.basedIn },
  ];

  let cy = 690;
  contacts.forEach((item) => {
    bCtx.fillStyle = "#8a8a8a";
    bCtx.font = "600 34px ui-monospace, SFMono-Regular, monospace";
    bCtx.fillText(item.label, 84, cy);

    bCtx.fillStyle = "#171717";
    bCtx.font = "700 46px ui-sans-serif, system-ui, sans-serif";
    bCtx.fillText(item.value, 84, cy + 50);
    cy += 145;
  });

  // แถบล่างด้านหลังบัตร
  bCtx.fillStyle = accent;
  bCtx.fillRect(0, barY, W, H - barY);
  bCtx.fillStyle = "#ffffff";
  bCtx.font = "700 32px ui-monospace, SFMono-Regular, monospace";
  bCtx.textAlign = "left";
  bCtx.fillText("let's collaborate", 72, barY + 58);
  bCtx.textAlign = "right";
  bCtx.fillText("flip back ↺", W - 72, barY + 58);

  return {
    frontUrl: frontCanvas.toDataURL("image/png"),
    backUrl: backCanvas.toDataURL("image/png"),
  };
}