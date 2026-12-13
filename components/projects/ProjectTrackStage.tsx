"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { PROJECT_FOLDERS, ProjectItem } from "./projectsData";

export interface ProjectWithFolder extends ProjectItem {
  folderId: string;
  folderName: string;
}

interface ProjectTrackStageProps {
  tracks: ProjectWithFolder[];
  activeIndex: number;
  openedFolderId: string;
  mouseTilt: { x: number; y: number };
  hasInteracted: boolean;
  onSelectIndex: (index: number) => void;
  onSelectFolder: (folderId: string) => void;
  onHoverStageChange: (isHovered: boolean) => void;
}

export default function ProjectTrackStage({
  tracks,
  activeIndex,
  openedFolderId,
  mouseTilt,
  hasInteracted,
  onSelectIndex,
  onSelectFolder,
  onHoverStageChange,
}: ProjectTrackStageProps) {
  const router = useRouter();
  const total = tracks.length;
  const [hoveredCard, setHoveredCard] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const currentProject = tracks[activeIndex] ?? tracks[0];

  const handlePrev = () => {
    if (total <= 1) return;
    onSelectIndex((activeIndex - 1 + total) % total);
  };

  const handleNext = () => {
    if (total <= 1) return;
    onSelectIndex((activeIndex + 1) % total);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || total <= 1) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) > 40) {
      if (dx < 0) handleNext();
      else handlePrev();
    }
  };

  return (
    <>
      {/* =========================================================
          1. โหมดจอมือถือ (< md): ใช้งานง่ายด้วยนิ้วเดียว ไม่ซ้ำซ้อน
      ========================================================= */}
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="md:hidden flex-1 w-full flex flex-col justify-between px-4 pt-3 pb-5 overflow-y-auto"
      >
        {/* แถบเลือกหมวดหมู่ (เลื่อนซ้าย-ขวาได้เต็มคำ ไม่โดนตัด) */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 shrink-0">
          <button
            type="button"
            onClick={() => onSelectFolder("all")}
            className={`shrink-0 px-3 py-1.5 rounded-full font-mono text-[10px] uppercase tracking-wider border transition-colors cursor-pointer ${
              openedFolderId === "all"
                ? "bg-foreground text-card border-foreground font-medium"
                : "bg-card text-espresso border-border"
            }`}
          >
            All ({PROJECT_FOLDERS.reduce((acc, f) => acc + f.projects.length, 0)})
          </button>

          {PROJECT_FOLDERS.map((folder) => {
            const isCurrent = openedFolderId === folder.id;
            return (
              <button
                key={folder.id}
                type="button"
                onClick={() => onSelectFolder(folder.id)}
                className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full font-mono text-[10px] uppercase tracking-wider border transition-colors cursor-pointer ${
                  isCurrent
                    ? "bg-foreground text-card border-foreground font-medium"
                    : "bg-card text-espresso border-border"
                }`}
              >
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: folder.tabColor }}
                />
                <span>{folder.name}</span>
              </button>
            );
          })}
        </div>

        {/* การ์ดโปรเจกต์ใบปัจจุบัน (รวมรูป + รายละเอียด + ปุ่มกดไว้ในที่เดียว) */}
        {currentProject && (
          <div
            key={currentProject.id}
            className="my-auto w-full rounded-2xl bg-card border border-border shadow-[0_14px_32px_-12px_rgba(58,50,45,0.14)] overflow-hidden flex flex-col animate-folder-pop"
          >
            {/* ส่วนบน: ภาพหน้าปกหรือแบนเนอร์สีประจำโปรเจกต์ */}
            <div
              onClick={() =>
                router.push(`/projects/${currentProject.id}?from=${openedFolderId}`)
              }
              className="relative w-full aspect-[16/9] flex flex-col justify-between p-4 border-b border-border/70 cursor-pointer overflow-hidden"
              style={{ backgroundColor: `${currentProject.accentColor}30` }}
            >
              <div className="relative z-10 flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded-full bg-card/90 backdrop-blur-xs border border-border/80 font-mono text-[10px] uppercase tracking-wider text-espresso">
                  {currentProject.folderName}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-card/90 backdrop-blur-xs border border-border/80 font-mono text-[10px] text-foreground">
                  {currentProject.year}
                </span>
              </div>

              <div className="relative z-10 mt-auto">
                <span className="font-mono text-[10px] uppercase tracking-widest text-espresso/80">
                  {currentProject.role}
                </span>
              </div>

              {currentProject.coverImage && (
                <img
                  src={currentProject.coverImage}
                  alt={currentProject.title}
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              )}
            </div>

            {/* ส่วนล่าง: ชื่อโปรเจกต์ + คำอธิบาย + Tags + ปุ่มเปิดอ่าน */}
            <div className="p-4 sm:p-5 flex flex-col gap-3 text-left">
              <div>
                <h3 className="font-serif italic text-2xl sm:text-3xl text-foreground leading-tight">
                  {currentProject.title}
                </h3>
                <p className="font-sans text-xs sm:text-sm text-espresso/90 leading-relaxed mt-1.5 line-clamp-3">
                  {currentProject.summary}
                </p>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5">
                {currentProject.tags.slice(0, 4).map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 rounded-md bg-background border border-border/80 font-mono text-[10px] text-espresso/85"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* ปุ่ม Action เต็มความกว้าง กดง่าย */}
              <div className="pt-1 flex items-center gap-2.5">
                <Link
                  href={`/projects/${currentProject.id}?from=${openedFolderId}`}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-foreground text-card font-mono text-xs uppercase tracking-widest active:scale-[0.99] transition-transform"
                >
                  <span>Read Case Study</span>
                  <span>→</span>
                </Link>

                {currentProject.liveUrl && (
                  <a
                    href={currentProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 py-2.5 px-3.5 rounded-xl bg-background border border-border font-mono text-xs uppercase tracking-wider text-foreground"
                  >
                    Live ↗
                  </a>
                )}
              </div>
            </div>
          </div>
        )}

        {/* แถบควบคุมเปลี่ยนใบงานด้านล่าง (ปุ่ม Prev / จุดบอกตำแหน่ง / ปุ่ม Next) */}
        {total > 1 && (
          <div className="pt-3 flex items-center justify-between gap-3 shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-card border border-border shadow-[2px_2px_0px_#dfd6c7] font-mono text-xs text-foreground active:translate-y-0.5 cursor-pointer"
            >
              <span>←</span>
              <span>Prev</span>
            </button>

            {/* จุดบอกลำดับใบงาน */}
            <div className="flex items-center gap-1.5">
              {tracks.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  aria-label={`Go to project ${idx + 1}`}
                  onClick={() => onSelectIndex(idx)}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === activeIndex
                      ? "w-6 bg-foreground"
                      : "w-2 bg-border hover:bg-espresso/50"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-card border border-border shadow-[2px_2px_0px_#dfd6c7] font-mono text-xs text-foreground active:translate-y-0.5 cursor-pointer"
            >
              <span>Next</span>
              <span>→</span>
            </button>
          </div>
        )}
      </div>

      {/* =========================================================
          2. โหมดจอใหญ่ (md ขึ้นไป): 3D Track Carousel เหมือนเดิม
      ========================================================= */}
      <div
        onMouseEnter={() => onHoverStageChange(true)}
        onMouseLeave={() => {
          onHoverStageChange(false);
          setHoveredCard(false);
        }}
        className="hidden md:flex relative flex-1 w-full items-center justify-center overflow-hidden"
        style={{ perspective: "2000px" }}
      >
        {/* เวทีการ์ด 3D */}
        {tracks.map((project, index) => {
          let offset = (index - activeIndex + total) % total;
          if (offset > Math.floor(total / 2)) {
            offset -= total;
          }

          if (offset < -1 || offset > 3) return null;

          const isFront = offset === 0;
          const isPassed = offset < 0;

          const depth = isFront ? 1 : Math.max(0.25, 1 - offset * 0.22);
          const parallaxX = mouseTilt.x * 10 * depth;
          const parallaxY = mouseTilt.y * 7 * depth;

          const translateX = (isPassed ? -180 : offset * 76 - 52) + parallaxX;
          const translateY = (isPassed ? 80 : offset * -44 + 16) + parallaxY;
          const translateZ = isPassed ? 50 : offset * -95;

          const rotateY = -10 + mouseTilt.x * 4;
          const rotateX = 2.5 - mouseTilt.y * 3.5;
          const opacity = isPassed ? 0 : Math.max(0.32, 1 - offset * 0.22);

          return (
            <div
              key={project.id}
              onMouseEnter={() => isFront && setHoveredCard(true)}
              onMouseLeave={() => isFront && setHoveredCard(false)}
              onClick={() =>
                isFront
                  ? router.push(`/projects/${project.id}?from=${openedFolderId}`)
                  : onSelectIndex(index)
              }
              style={{
                transform: `translate3d(${translateX}px, ${translateY}px, ${translateZ}px) rotateY(${rotateY}deg) rotateX(${rotateX}deg)`,
                zIndex: 30 - Math.abs(offset),
                opacity,
                transition:
                  "transform 680ms cubic-bezier(0.22, 1, 0.36, 1), opacity 520ms cubic-bezier(0.22, 1, 0.36, 1), border-color 300ms ease",
                pointerEvents: isPassed ? "none" : "auto",
              }}
              className="group/card absolute w-[480px] lg:w-[540px] aspect-[16/10] rounded-xl bg-card border border-border hover:border-foreground/40 shadow-[0_24px_48px_-14px_rgba(58,50,45,0.14)] overflow-hidden cursor-pointer"
            >
              <div
                className="relative w-full h-full flex flex-col justify-between p-6 lg:p-8"
                style={{
                  backgroundColor: `${project.accentColor}26`,
                }}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-espresso/75 block">
                      ARCHIVE · {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="font-mono text-[11px] text-foreground/80 mt-0.5 block">
                      {project.folderName}
                    </span>
                  </div>

                  <span className="font-mono text-xs px-2.5 py-0.5 rounded border border-foreground/15 bg-card/70 text-foreground">
                    {project.year}
                  </span>
                </div>

                <div className="my-auto py-2">
                  <h4 className="font-serif italic text-4xl lg:text-5xl text-foreground/95 leading-none tracking-tight">
                    {project.title}
                  </h4>
                  <p className="font-mono text-[11px] text-espresso/80 mt-2.5">
                    {project.role}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-foreground/10">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-espresso/75 truncate">
                    {project.tags.slice(0, 3).join(" · ")}
                  </span>

                  {isFront && (
                    <span className="font-mono text-[10px] uppercase tracking-widest text-foreground font-medium group-hover/card:translate-x-1 transition-transform">
                      Open Case ↗
                    </span>
                  )}
                </div>

                {project.coverImage && (
                  <img
                    src={project.coverImage}
                    alt={project.title}
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover/card:scale-[1.03]"
                  />
                )}
              </div>
            </div>
          );
        })}

        {/* Tooltip ตรงกลางล่าง */}
        <div
          className={`pointer-events-none absolute bottom-5 left-1/2 -translate-x-1/2 z-40 transition-all duration-500 ${
            hasInteracted && !hoveredCard
              ? "opacity-0 translate-y-2"
              : "opacity-100 translate-y-0"
          }`}
        >
          <div className="flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-card/95 border border-border shadow-[2px_2px_0px_#dfd6c7] text-espresso">
            <span className="w-3.5 h-5 rounded-full border border-espresso/60 flex justify-center pt-1">
              <span className="w-0.5 h-1.5 rounded-full bg-espresso animate-bounce" />
            </span>
            <span className="font-mono text-[11px] tracking-wider uppercase">
              {hoveredCard ? "Click card to open" : "Scroll mouse to browse"}
            </span>
          </div>
        </div>

        {/* สารบัญหมวดหมู่ด้านขวา */}
        <aside className="absolute right-8 lg:right-12 top-1/2 -translate-y-1/2 z-40 flex flex-col items-end gap-3.5">
          <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-espresso/50 mb-1">
            Index
          </span>

          <button
            type="button"
            onClick={() => onSelectFolder("all")}
            className={`group flex items-center gap-3 transition-all duration-300 cursor-pointer ${
              openedFolderId === "all"
                ? "opacity-100 text-foreground"
                : "opacity-45 hover:opacity-85 text-espresso"
            }`}
          >
            <span
              className={`font-mono text-[11px] uppercase tracking-widest ${
                openedFolderId === "all" ? "font-semibold" : ""
              }`}
            >
              All Works
            </span>
            <span
              className={`h-px bg-foreground transition-all duration-300 ${
                openedFolderId === "all" ? "w-6" : "w-2"
              }`}
            />
          </button>

          {PROJECT_FOLDERS.map((folder) => {
            const isCurrent = openedFolderId === folder.id;

            return (
              <button
                key={folder.id}
                type="button"
                onClick={() => onSelectFolder(folder.id)}
                title={folder.name}
                className={`group flex items-center gap-3 transition-all duration-300 cursor-pointer ${
                  isCurrent
                    ? "opacity-100 text-foreground"
                    : "opacity-45 hover:opacity-85 text-espresso"
                }`}
              >
                <span
                  className={`font-mono text-[11px] uppercase tracking-widest ${
                    isCurrent ? "font-semibold" : ""
                  }`}
                >
                  {folder.name}
                </span>

                <span
                  className={`h-2 rounded-full transition-all duration-300 ${
                    isCurrent ? "w-5" : "w-2"
                  }`}
                  style={{ backgroundColor: folder.tabColor }}
                />
              </button>
            );
          })}
        </aside>
      </div>
    </>
  );
}