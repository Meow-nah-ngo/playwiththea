"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { PROJECT_FOLDERS } from "@/components/projects/projectsData";
import ProjectTrackFooter from "@/components/projects/ProjectTrackFooter";
import ProjectTrackStage, {
  ProjectWithFolder,
} from "@/components/projects/ProjectTrackStage";

function ProjectsExplorerContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const folderParam = searchParams.get("folder") || "all";

  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [mouseTilt, setMouseTilt] = useState<{ x: number; y: number }>({
    x: 0,
    y: 0,
  });
  const [hasInteracted, setHasInteracted] = useState<boolean>(false);
  const [isAutoPlay, setIsAutoPlay] = useState<boolean>(true);
  const [isStageHovered, setIsStageHovered] = useState<boolean>(false);

  const touchStartX = useRef<number | null>(null);
  const wheelLock = useRef<number>(0);
  const resumeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const allProjects: ProjectWithFolder[] = useMemo(
    () =>
      PROJECT_FOLDERS.flatMap((folder) =>
        folder.projects.map((p) => ({
          ...p,
          folderId: folder.id,
          folderName: folder.name,
        }))
      ),
    []
  );

  const activeTracks: ProjectWithFolder[] = useMemo(() => {
    if (!folderParam || folderParam === "all") return allProjects;
    const folder = PROJECT_FOLDERS.find((f) => f.id === folderParam);
    if (!folder) return allProjects;
    return folder.projects.map((p) => ({
      ...p,
      folderId: folder.id,
      folderName: folder.name,
    }));
  }, [folderParam, allProjects]);

  const total = activeTracks.length;
  const currentProject = activeTracks[activeIndex] ?? activeTracks[0];

  const currentFolderObj = PROJECT_FOLDERS.find((f) => f.id === folderParam);
  const currentFolderTitle = currentFolderObj
    ? currentFolderObj.name
    : "All Selected Works";
  const progressPercent = total > 0 ? ((activeIndex + 1) / total) * 100 : 0;

  useEffect(() => {
    setActiveIndex(0);
  }, [folderParam]);

  const registerUserInteraction = useCallback(() => {
    setHasInteracted(true);
    if (resumeTimer.current) clearTimeout(resumeTimer.current);
    setIsStageHovered(true);
    resumeTimer.current = setTimeout(() => {
      setIsStageHovered(false);
    }, 6000);
  }, []);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    if (!isAutoPlay || isStageHovered || total <= 1) return;

    const interval = setInterval(() => {
      handleNext();
    }, 4500);

    return () => clearInterval(interval);
  }, [isAutoPlay, isStageHovered, total, handleNext]);

  const handleSwitchFolder = (folderId: string) => {
    registerUserInteraction();
    router.replace(`/projects?folder=${folderId}`);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const normX = (e.clientX / window.innerWidth - 0.5) * 2;
    const normY = (e.clientY / window.innerHeight - 0.5) * 2;
    setMouseTilt({ x: normX, y: normY });
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") router.push("/#projects");
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        registerUserInteraction();
        handleNext();
      }
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        registerUserInteraction();
        handlePrev();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [router, handleNext, handlePrev, registerUserInteraction]);

  const handleWheel = (e: React.WheelEvent) => {
    const now = Date.now();
    if (now - wheelLock.current < 320) return;
    if (Math.abs(e.deltaY) > 12 || Math.abs(e.deltaX) > 12) {
      wheelLock.current = now;
      registerUserInteraction();
      const delta =
        Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      delta > 0 ? handleNext() : handlePrev();
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 36) {
      registerUserInteraction();
      diff > 0 ? handleNext() : handlePrev();
    }
    touchStartX.current = null;
  };

  return (
    <main
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setMouseTilt({ x: 0, y: 0 })}
      onWheel={handleWheel}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="h-screen w-full bg-background text-foreground flex flex-col justify-between overflow-hidden select-none animate-folder-pop"
    >
      {/* แถบบนของหน้า /projects (3-Column Editorial Header) */}
      <header className="w-full max-w-7xl mx-auto px-6 sm:px-12 pt-6 pb-2 grid grid-cols-3 items-center z-30 shrink-0">
        {/* 1. ซ้าย: ปุ่มกลับหน้าเลือกซองแฟ้ม */}
        <div className="flex justify-start">
          <Link
            href="/#projects"
            prefetch={false}
            className="group inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-card/85 border border-border shadow-[2px_2px_0px_#dfd6c7] hover:border-foreground/40 text-espresso hover:text-foreground transition-all duration-300"
          >
            <span className="font-mono text-xs transition-transform duration-300 group-hover:-translate-x-0.5">
              ←
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.18em]">
              Folders
            </span>
          </Link>
        </div>

        {/* 2. กลาง: ชื่อแฟ้มปัจจุบันแบบ Editorial */}
        <div className="flex flex-col items-center text-center">
          <span className="hidden sm:block font-mono text-[9px] uppercase tracking-[0.25em] text-espresso/60">
            Directory
          </span>
          <h1 className="font-serif italic text-2xl sm:text-3xl text-primary tracking-tight leading-none mt-0.5 truncate max-w-[200px] sm:max-w-xs">
            {currentFolderTitle}
          </h1>
        </div>

        {/* 3. ขวา: ปุ่ม Auto-play + ตัวเลขพร้อม Progress Bar */}
        <div className="flex items-center justify-end gap-4 sm:gap-5">
          <button
            type="button"
            onClick={() => setIsAutoPlay((prev) => !prev)}
            title={isAutoPlay ? "Pause auto-cycle" : "Resume auto-cycle"}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-card/85 border border-border hover:border-foreground/40 font-mono text-[10px] uppercase tracking-[0.18em] text-espresso hover:text-foreground transition-all cursor-pointer"
          >
            <span
              className={`w-1.5 h-1.5 rounded-full transition-colors ${
                isAutoPlay ? "bg-primary animate-pulse" : "bg-espresso/30"
              }`}
            />
            <span className="hidden sm:inline">
              {isAutoPlay ? "Auto" : "Paused"}
            </span>
          </button>

          {/* ตัวเลขลำดับ + เส้น Progress Bar ด้านล่าง */}
          <div className="flex flex-col items-end gap-1.5">
            <span className="font-mono text-xs tracking-[0.2em] text-foreground font-medium">
              {String(activeIndex + 1).padStart(2, "0")}
              <span className="text-espresso/40 mx-1">/</span>
              {String(total).padStart(2, "0")}
            </span>

            <div className="w-16 sm:w-20 h-[2px] bg-border rounded-full overflow-hidden">
              <div
                className="h-full bg-foreground transition-all duration-500 ease-out"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </div>
      </header>

      {/* เวทีแทร็ก 3D ตรงกลาง + ฟิลเตอร์ด้านขวา */}
      <ProjectTrackStage
        tracks={activeTracks}
        activeIndex={activeIndex}
        openedFolderId={folderParam}
        mouseTilt={mouseTilt}
        hasInteracted={hasInteracted}
        onSelectIndex={(idx) => {
          registerUserInteraction();
          setActiveIndex(idx);
        }}
        onSelectFolder={handleSwitchFolder}
        onHoverStageChange={setIsStageHovered}
      />

      {/* แถบ Footer ล็อกความสูงคงที่ */}
      {currentProject && (
        <ProjectTrackFooter
          project={currentProject}
          openedFolderId={folderParam}
        />
      )}
    </main>
  );
}

export default function ProjectsExplorerPage() {
  return (
    <Suspense fallback={<div className="h-screen w-full bg-background" />}>
      <ProjectsExplorerContent />
    </Suspense>
  );
}