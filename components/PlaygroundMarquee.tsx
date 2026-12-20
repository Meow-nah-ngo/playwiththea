"use client";

import { useState } from "react";

interface MarqueeRowProps {
  images: string[];
  direction?: "left" | "right";
  duration?: string;
  onSelect: (src: string) => void;
}

function MarqueeRow({
  images,
  direction = "left",
  duration = "38s",
  onSelect,
}: MarqueeRowProps) {
  // ถ้ามีรูปน้อย ให้เบิ้ลชุดเพื่อให้ยาวเต็มจอแล้ววนลูปไม่ขาดตอน
  const baseList =
    images.length < 6 ? [...images, ...images, ...images] : images;
  // ทำซ้ำ 2 ชุดต่อกันเพื่อให้ translateX(-50%) วนลูปไร้รอยต่อ
  const loopList = [...baseList, ...baseList];

  return (
    <div className="group flex overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      <div
        className={`flex shrink-0 gap-4 sm:gap-5 pr-4 sm:pr-5 ${
          direction === "left" ? "animate-marquee-left" : "animate-marquee-right"
        } group-hover:[animation-play-state:paused]`}
        style={{ "--duration": duration } as React.CSSProperties}
      >
        {loopList.map((src, idx) => (
          <button
            key={`${src}-${idx}`}
            type="button"
            onClick={() => onSelect(src)}
            className="relative shrink-0 w-[200px] sm:w-[260px] h-[140px] sm:h-[180px] rounded-2xl overflow-hidden bg-[#f5f2eb] border border-[#e6e1d8] shadow-[0_6px_18px_-8px_rgba(0,0,0,0.08)] transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_12px_26px_-10px_rgba(0,0,0,0.14)] cursor-pointer focus:outline-none"
          >
            <img
              src={src}
              alt=""
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
            />
          </button>
        ))}
      </div>
    </div>
  );
}

interface PlaygroundMarqueeProps {
  images: string[];
}

export default function PlaygroundMarquee({ images }: PlaygroundMarqueeProps) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  // แบ่งรูปภาพทั้งหมดออกเป็น 3 แถวเท่าๆ กัน
  const row1 = images.filter((_, i) => i % 3 === 0);
  const row2 = images.filter((_, i) => i % 3 === 1);
  const row3 = images.filter((_, i) => i % 3 === 2);

  return (
    <section
      id="playground"
      className="relative w-full py-20 sm:py-28 overflow-hidden"
    >
      {/* Header สไตล์ Editorial เข้ากับหน้าเว็บ */}
      <div className="max-w-6xl mx-auto px-6 mb-10 sm:mb-14 text-center">
        <p className="font-mono text-[11px] sm:text-xs tracking-[0.2em] text-[#8a7968] uppercase mb-3">
          * playground &amp; visual archive
        </p>
        <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-neutral-900">
          Moments in{" "}
          <span className="font-serif italic font-normal text-[#8a7968]">
            motion
          </span>
        </h2>
        <p className="font-mono text-xs text-neutral-400 mt-3">
          {String(images.length).padStart(2, "0")} items · hover to pause · click
          to preview
        </p>
      </div>

      {/* Endless Loop 3 แถว */}
      <div className="flex flex-col gap-2 sm:gap-3">
        {row1.length > 0 && (
          <MarqueeRow
            images={row1}
            direction="left"
            duration="70s"
            onSelect={setSelectedImage}
          />
        )}
        {row2.length > 0 && (
          <MarqueeRow
            images={row2}
            direction="right"
            duration="60s"
            onSelect={setSelectedImage}
          />
        )}
        {row3.length > 0 && (
          <MarqueeRow
            images={row3}
            direction="left"
            duration="66s"
            onSelect={setSelectedImage}
          />
        )}
      </div>

      {/* Lightbox กดดูรูปใหญ่ */}
      {selectedImage && (
        <div
          onClick={() => setSelectedImage(null)}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8 cursor-zoom-out"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full max-h-[85vh] flex items-center justify-center"
          >
            <img
              src={selectedImage}
              alt=""
              className="max-w-full max-h-[85vh] rounded-2xl object-contain bg-white border-4 border-white shadow-2xl"
            />
            <button
              type="button"
              onClick={() => setSelectedImage(null)}
              className="absolute -top-3 -right-3 w-9 h-9 rounded-full bg-white text-neutral-900 shadow-lg flex items-center justify-center text-sm hover:bg-neutral-100 cursor-pointer"
              aria-label="Close image"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </section>
  );
}