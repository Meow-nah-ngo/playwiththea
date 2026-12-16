"use client";

import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { FadeImage } from "@/components/ui/FadeImage";

interface ProjectGalleryProps {
  images: string[];
  title: string;
}

export function ProjectGallery({ images, title }: ProjectGalleryProps) {
  const validImages = (images || []).filter(Boolean).slice(0, 10);
  const totalCount = validImages.length;

  const [visibleCount, setVisibleCount] = useState<number>(() =>
    totalCount === 4 ? 4 : Math.min(3, totalCount)
  );
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [mounted, setMounted] = useState(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setVisibleCount(totalCount === 4 ? 4 : Math.min(3, totalCount));
  }, [totalCount]);

  // ล็อกการ Scroll หน้าเว็บด้านหลังเมื่อเปิด Lightbox + รองรับคีย์บอร์ด
  useEffect(() => {
    if (selectedIndex === null) return;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowRight") {
        setSelectedIndex((prev) =>
          prev !== null ? (prev + 1) % totalCount : null
        );
      }
      if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev !== null ? (prev - 1 + totalCount) % totalCount : null
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedIndex, totalCount]);

  if (totalCount === 0) return null;

  const remaining = totalCount - visibleCount;
  const displayedImages = validImages.slice(0, visibleCount);

  const handleLoadMore = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (remaining <= 4 || totalCount - (visibleCount + 3) <= 4) {
      setVisibleCount(totalCount);
    } else {
      setVisibleCount(visibleCount + 3);
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || totalCount <= 1) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) > 40) {
      setSelectedIndex((prev) => {
        if (prev === null) return null;
        return dx < 0
          ? (prev + 1) % totalCount
          : (prev - 1 + totalCount) % totalCount;
      });
    }
  };

  const getGridClass = () => {
    const count = displayedImages.length;
    if (count === 1) return "grid-cols-1 grid-rows-1";
    if (count === 2) return "grid-cols-2 grid-rows-1";
    if (count === 3) return "grid-cols-2 grid-rows-2";
    if (count === 4) return "grid-cols-2 grid-rows-2";
    return "grid-cols-2 sm:grid-cols-3 auto-rows-fr";
  };

  return (
    <>
      {/* กรอบอัลบั้ม Facebook Collage */}
      <div
        className={`w-full h-[300px] sm:h-[440px] md:h-[500px] grid gap-2 sm:gap-4 ${getGridClass()}`}
      >
        {displayedImages.map((imgUrl, idx) => {
          const isLastVisible = idx === displayedImages.length - 1;
          const showLoadMoreOverlay = isLastVisible && remaining > 0;

          return (
            <button
              key={idx}
              type="button"
              onClick={(e) => {
                if (showLoadMoreOverlay) {
                  handleLoadMore(e);
                } else {
                  setSelectedIndex(idx);
                }
              }}
              className={`group relative w-full h-full overflow-hidden rounded-xl sm:rounded-2xl border border-border bg-card shadow-cozy focus:outline-none cursor-pointer ${
                displayedImages.length === 3 && idx === 0 ? "row-span-2" : ""
              }`}
            >
              <FadeImage
                src={imgUrl}
                alt={`${title} screen ${idx + 1}`}
                className="w-full h-full object-cover transition-transform duration-500 ease-out sm:group-hover:scale-105"
              />

              {showLoadMoreOverlay && (
                <div className="absolute inset-0 bg-foreground/60 backdrop-blur-[2px] flex items-center justify-center transition-colors group-hover:bg-foreground/70">
                  <span className="font-serif italic text-3xl sm:text-5xl text-card font-medium">
                    +{remaining}
                  </span>
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Portal: ย้าย Lightbox ออกมาที่ document.body ให้เต็มจอ 100% ของแท้ */}
      {mounted &&
        selectedIndex !== null &&
        createPortal(
          <div
            onClick={() => setSelectedIndex(null)}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            style={{ position: "fixed", inset: 0, zIndex: 9999 }}
            className="w-screen h-screen bg-black/85 backdrop-blur-md flex flex-col justify-between p-4 sm:p-8 select-none"
          >
            {/* แถบบน: ตัวเลขหน้า + ปุ่มปิดปุ่มเดียว */}
            <div className="w-full max-w-5xl mx-auto flex items-center justify-between shrink-0">
              <span className="font-mono text-xs tracking-widest text-white/80">
                {selectedIndex + 1} / {totalCount}
              </span>

              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                className="w-9 h-9 rounded-full bg-white/90 text-black flex items-center justify-center font-mono text-sm active:scale-95 hover:bg-white transition-all cursor-pointer shadow-md"
                aria-label="Close"
              >
                ✕
              </button>
            </div>

            {/* พื้นที่รูปตรงกลาง (ขยายภาพเล็กให้ใหญ่เต็มกรอบอย่างสมส่วน) */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex-1 w-full max-w-5xl mx-auto min-h-0 my-4 flex items-center justify-center"
            >
              <FadeImage
                src={validImages[selectedIndex]}
                alt={`${title} view ${selectedIndex + 1}`}
                wrapperClassName="w-auto h-auto max-w-full max-h-[72vh] rounded-xl shadow-2xl bg-card flex items-center justify-center"
                className="w-auto h-auto min-w-[280px] sm:min-w-[480px] max-w-full max-h-[72vh] object-contain"
              />
            </div>

            {/* แถบ Thumbnail ด้านล่างสุด */}
            {totalCount > 1 && (
              <div
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-5xl mx-auto flex items-center justify-center gap-2 overflow-x-auto no-scrollbar py-1 shrink-0"
              >
                {validImages.map((thumbUrl, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedIndex(idx)}
                    className={`w-12 h-9 sm:w-14 sm:h-10 rounded-lg overflow-hidden border-2 transition-all shrink-0 cursor-pointer ${
                      idx === selectedIndex
                        ? "border-white scale-105 opacity-100"
                        : "border-transparent opacity-45 hover:opacity-85"
                    }`}
                  >
                    <FadeImage
                      src={thumbUrl}
                      alt={`Thumbnail ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>,
          document.body
        )}
    </>
  );
}