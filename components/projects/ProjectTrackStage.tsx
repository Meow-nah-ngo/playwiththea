"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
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

  return (
    <div
      onMouseEnter={() => onHoverStageChange(true)}
      onMouseLeave={() => {
        onHoverStageChange(false);
        setHoveredCard(false);
      }}
      className="relative flex-1 w-full flex items-center justify-center overflow-hidden"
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
            className="group/card absolute w-[310px] sm:w-[540px] aspect-[16/10] rounded-xl bg-card border border-border hover:border-foreground/40 shadow-[0_24px_48px_-14px_rgba(58,50,45,0.14)] overflow-hidden cursor-pointer"
          >
            {/* พื้นหลังสีประจำโปรเจกต์ + เลย์เอาต์ข้อมูล Editorial */}
            <div
              className="relative w-full h-full flex flex-col justify-between p-6 sm:p-8"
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
                <h4 className="font-serif italic text-3xl sm:text-5xl text-foreground/95 leading-none tracking-tight">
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

      {/* Tooltip อันเดิมตรงกลางล่าง (ทรงกระดาษโน้ต + ไอคอนเมาส์) */}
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
      <aside className="absolute right-5 sm:right-12 top-1/2 -translate-y-1/2 z-40 flex flex-col items-end gap-3.5">
        <span className="hidden sm:block font-mono text-[9px] uppercase tracking-[0.25em] text-espresso/50 mb-1">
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
                className={`hidden sm:inline font-mono text-[11px] uppercase tracking-widest ${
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
  );
}