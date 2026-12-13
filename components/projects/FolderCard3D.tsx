"use client";

import { useRef, useState } from "react";
import { ProjectFolder } from "./projectsData";

interface FolderCard3DProps {
  folder: ProjectFolder;
  isZooming: boolean;
  onClick: () => void;
}

export default function FolderCard3D({
  folder,
  isZooming,
  onClick,
}: FolderCard3DProps) {
  const cardRef = useRef<HTMLButtonElement | null>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    setTilt({
      rotateX: (0.5 - y) * 18,
      rotateY: (x - 0.5) * 22,
      glareX: x * 100,
      glareY: y * 100,
    });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 });
  };

  const p1 = folder.projects[0];
  const p2 = folder.projects[1];
  const p3 = folder.projects[2];

  return (
    <button
      ref={cardRef}
      type="button"
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onTouchStart={() => setIsHovered(true)}
      onTouchEnd={() => setTimeout(() => setIsHovered(false), 300)}
      style={{
        perspective: "1400px",
      }}
      className={`group relative w-full max-w-[330px] sm:max-w-[380px] md:max-w-none mx-auto flex flex-col items-center text-center focus:outline-none cursor-pointer transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isZooming ? "scale-125 opacity-0 -translate-y-6" : "scale-100 opacity-100"
      }`}
    >
      {/* ตัวซองแฟ้ม 3D ขนาดใหญ่ */}
      <div
        style={{
          transform: isHovered
            ? `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) translateY(-10px) scale(1.03)`
            : "rotateX(0deg) rotateY(0deg) translateY(0px) scale(1)",
          transformStyle: "preserve-3d",
          transition: isHovered
            ? "transform 140ms ease-out"
            : "transform 550ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
        className="relative w-full aspect-[4/3.1] pt-7 sm:pt-8 select-none"
      >
        {/* 1. แผ่นหลังของซองแฟ้ม + หูแฟ้ม (Back Tab) */}
        <div
          style={{
            backgroundColor: folder.tabColor,
            transform: "translateZ(-12px)",
          }}
          className="absolute inset-x-0 top-4 sm:top-5 bottom-0 rounded-2xl sm:rounded-3xl shadow-md transition-colors duration-300"
        >
          <div
            style={{ backgroundColor: folder.tabColor }}
            className="absolute -top-3 sm:-top-3.5 left-0 w-[44%] h-6 sm:h-7 rounded-t-xl sm:rounded-t-2xl"
          />
          <span className="absolute -top-2 left-3.5 sm:left-4 font-mono text-[8px] sm:text-[9px] uppercase tracking-widest text-white/85">
            DIR · 0{folder.projects.length}
          </span>
        </div>

        {/* 2. การ์ดโปรเจกต์ 3 ใบข้างใน */}
        <div
          style={{ transformStyle: "preserve-3d" }}
          className="absolute inset-x-3 sm:inset-x-4 top-5 sm:top-6 bottom-5 sm:bottom-6 pointer-events-none"
        >
          {/* การ์ดใบซ้าย (Project 2) */}
          <div
            style={{
              backgroundColor: p2?.accentColor || "#e2b4b8",
              transform: isHovered
                ? "translate3d(-22px, -36px, 8px) rotate(-12deg) scale(1.03)"
                : "translate3d(-6px, 6px, 0px) rotate(-4deg) scale(0.95)",
              transition: "transform 520ms cubic-bezier(0.34, 1.56, 0.64, 1)",
            }}
            className="absolute left-2 top-0 w-[60%] h-[78%] rounded-xl sm:rounded-2xl border-2 border-card shadow-lg overflow-hidden"
          >
            {p2?.coverImage && (
              <img
                src={p2.coverImage}
                alt=""
                onError={(e) => (e.currentTarget.style.display = "none")}
                className="w-full h-full object-cover opacity-85"
              />
            )}
          </div>

          {/* การ์ดใบขวา (Project 3) */}
          <div
            style={{
              backgroundColor: p3?.accentColor || "#d4a373",
              transform: isHovered
                ? "translate3d(22px, -34px, 14px) rotate(12deg) scale(1.03)"
                : "translate3d(6px, 8px, 2px) rotate(4deg) scale(0.95)",
              transition:
                "transform 560ms cubic-bezier(0.34, 1.56, 0.64, 1) 40ms",
            }}
            className="absolute right-2 top-0 w-[60%] h-[78%] rounded-xl sm:rounded-2xl border-2 border-card shadow-lg overflow-hidden"
          >
            {p3?.coverImage && (
              <img
                src={p3.coverImage}
                alt=""
                onError={(e) => (e.currentTarget.style.display = "none")}
                className="w-full h-full object-cover opacity-85"
              />
            )}
          </div>

          {/* การ์ดใบกลางเด่นสุด (Project 1) */}
          <div
            style={{
              backgroundColor: p1?.accentColor || "#93a3bc",
              transform: isHovered
                ? "translate3d(0px, -48px, 26px) rotate(0deg) scale(1.06)"
                : "translate3d(0px, 2px, 4px) rotate(0deg) scale(0.98)",
              transition:
                "transform 500ms cubic-bezier(0.34, 1.56, 0.64, 1) 20ms",
            }}
            className="absolute inset-x-0 mx-auto top-0 w-[68%] h-[82%] rounded-xl sm:rounded-2xl border-2 border-card shadow-xl overflow-hidden flex items-end p-2 sm:p-2.5"
          >
            {p1?.coverImage && (
              <img
                src={p1.coverImage}
                alt=""
                onError={(e) => (e.currentTarget.style.display = "none")}
                className="absolute inset-0 w-full h-full object-cover"
              />
            )}
            <span className="relative z-10 px-2 py-0.5 rounded-md bg-card/90 backdrop-blur-xs font-mono text-[8px] sm:text-[9px] font-medium text-foreground truncate max-w-full shadow-xs">
              {p1?.title}
            </span>
          </div>
        </div>

        {/* 3. ฝาหน้าซองแฟ้ม */}
        <div
          style={{
            backgroundColor: folder.folderColor,
            transformOrigin: "bottom center",
            transform: isHovered
              ? "translateZ(34px) rotateX(-16deg)"
              : "translateZ(12px) rotateX(0deg)",
            transition: "transform 480ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
          className="relative w-full h-full rounded-2xl sm:rounded-3xl border border-white/60 shadow-[0_22px_40px_-12px_rgba(92,75,65,0.22)] flex flex-col items-center justify-center overflow-hidden"
        >
          <div
            style={{
              background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0) 65%)`,
              opacity: isHovered ? 1 : 0,
            }}
            className="absolute inset-0 pointer-events-none transition-opacity duration-300"
          />

          <div
            style={{
              transform: isHovered ? "translateZ(20px) scale(1.1)" : "translateZ(0px) scale(1)",
              transition: "transform 400ms cubic-bezier(0.34, 1.56, 0.64, 1)",
            }}
            className="relative z-10 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-card/85 backdrop-blur-xs border border-white/80 shadow-sm flex items-center justify-center group-hover:bg-foreground group-hover:text-card transition-colors duration-300"
          >
            <span className="font-mono text-xs sm:text-sm font-semibold tracking-wider">
              {String(folder.projects.length).padStart(2, "0")}
            </span>
          </div>

          <span
            className={`relative z-10 mt-2 sm:mt-2.5 font-mono text-[9px] sm:text-[10px] uppercase tracking-widest text-espresso/75 transition-all duration-300 ${
              isHovered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-1"
            }`}
          >
            Open Folder ↗
          </span>
        </div>
      </div>

      {/* ชื่อหมวดหมู่ด้านล่างซองแฟ้ม */}
      <div className="mt-5 sm:mt-6 space-y-1 sm:space-y-1.5 transition-transform duration-300 group-hover:translate-y-1">
        <h3 className="font-serif italic text-2xl sm:text-3xl lg:text-4xl text-foreground tracking-tight group-hover:text-primary transition-colors duration-300">
          {folder.name}
        </h3>
        <p className="font-mono text-[11px] sm:text-xs text-espresso/75 max-w-[260px] mx-auto leading-relaxed">
          {folder.subtitle}
        </p>
      </div>
    </button>
  );
}