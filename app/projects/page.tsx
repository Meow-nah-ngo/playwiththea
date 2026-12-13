"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import ProjectTrackFooter from "@/components/projects/ProjectTrackFooter";
import ProjectTrackStage, {
  ProjectWithFolder,
} from "@/components/projects/ProjectTrackStage";
import { PROJECT_FOLDERS } from "@/components/projects/projectsData";

function ProjectsExplorerContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const folderParam = searchParams.get("folder") || "all";

  const [openedFolderId, setOpenedFolderId] = useState<string>(folderParam);
  const [activeIndex, setActiveIndex] = useState(0);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const [isStageHovered, setIsStageHovered] = useState(false);
  const [mouseTilt, setMouseTilt] = useState({ x: 0, y: 0 });

  const wheelLockRef = useRef(0);

  useEffect(() => {
    setOpenedFolderId(folderParam);
    setActiveIndex(0);
  }, [folderParam]);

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

  const currentTracks: ProjectWithFolder[] = useMemo(() => {
    if (openedFolderId === "all") return allProjects;
    const found = PROJECT_FOLDERS.find((f) => f.id === openedFolderId);
    if (!found) return allProjects;
    return found.projects.map((p) => ({
      ...p,
      folderId: found.id,
      folderName: found.name,
    }));
  }, [openedFolderId, allProjects]);

  const activeFolderObj = useMemo(
    () => PROJECT_FOLDERS.find((f) => f.id === openedFolderId),
    [openedFolderId]
  );

  const activeProject = currentTracks[activeIndex] ?? currentTracks[0];
  const total = currentTracks.length;

  const handleSelectFolder = useCallback(
    (folderId: string) => {
      setOpenedFolderId(folderId);
      setActiveIndex(0);
      router.replace(`/projects?folder=${folderId}`, { scroll: false });
    },
    [router]
  );

  const handleWheel = useCallback(
    (e: React.WheelEvent<HTMLDivElement>) => {
      if (total <= 1) return;
      const now = Date.now();
      if (now - wheelLockRef.current < 320) return;
      if (Math.abs(e.deltaY) < 12) return;

      wheelLockRef.current = now;
      setHasInteracted(true);
      setActiveIndex((prev) =>
        e.deltaY > 0 ? (prev + 1) % total : (prev - 1 + total) % total
      );
    },
    [total]
  );

  useEffect(() => {
    if (!isAutoPlay || isStageHovered || total <= 1) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 3400);
    return () => clearInterval(timer);
  }, [isAutoPlay, isStageHovered, total]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        router.push("/#projects");
      } else if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        e.preventDefault();
        setHasInteracted(true);
        setActiveIndex((prev) => (prev + 1) % total);
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault();
        setHasInteracted(true);
        setActiveIndex((prev) => (prev - 1 + total) % total);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [total, router]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setMouseTilt({ x, y });
  };

  const progressPercent = total > 0 ? ((activeIndex + 1) / total) * 100 : 0;

  return (
    <main
      onWheel={handleWheel}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setMouseTilt({ x: 0, y: 0 })}
      className="fixed inset-0 z-50 bg-background text-foreground flex flex-col justify-between select-none overflow-hidden"
    >
      {/* =========================================================
          Header: แยกจัดวางบนมือถือ (< md) กับจอคอม (md ขึ้นไป) ไม่ให้ทับกัน
      ========================================================= */}
      <header className="w-full shrink-0 px-4 sm:px-8 md:px-12 pt-4 pb-2 md:py-0 md:h-20 flex flex-col md:grid md:grid-cols-3 md:items-center gap-2.5 md:gap-4 z-30">
        {/* แถวบนบนมือถือ (และคอลัมน์ซ้าย/ขวาบนจอคอม) */}
        <div className="flex items-center justify-between md:contents">
          {/* ซ้าย: ปุ่มกลับไปหน้าแฟ้ม */}
          <div className="flex items-center justify-start">
            <Link
              href="/#projects"
              className="group inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-card/90 border border-border shadow-[2px_2px_0px_#dfd6c7] hover:-translate-y-0.5 font-mono text-[11px] uppercase tracking-widest text-espresso hover:text-foreground transition-all duration-200"
            >
              <span className="transition-transform duration-300 group-hover:-translate-x-1">
                ←
              </span>
              <span>Folders</span>
            </Link>
          </div>

          {/* กลาง (แสดงตรงนี้เฉพาะจอคอม md ขึ้นไป) */}
          <div className="hidden md:flex flex-col items-center justify-center text-center min-w-0">
            <h1
              className="font-serif italic text-3xl lg:text-4xl font-normal tracking-tight truncate max-w-full"
              style={{ color: activeFolderObj?.tabColor || "var(--foreground)" }}
            >
              {activeFolderObj ? activeFolderObj.name : "All Selected Works"}
            </h1>
          </div>

          {/* ขวา: ตัวเลขลำดับ + แถบ Progress + ปุ่ม Autoplay */}
          <div className="flex items-center justify-end gap-2.5 sm:gap-3.5">
            <div className="flex flex-col items-end">
              <span className="font-mono text-xs tracking-widest text-foreground tabular-nums">
                {String(activeIndex + 1).padStart(2, "0")}{" "}
                <span className="text-espresso/45">/</span>{" "}
                {String(total).padStart(2, "0")}
              </span>
              <div className="w-16 sm:w-20 h-[2px] bg-border rounded-full overflow-hidden mt-1">
                <div
                  className="h-full bg-foreground transition-all duration-500 ease-out"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsAutoPlay((prev) => !prev)}
              title={isAutoPlay ? "Pause autoplay" : "Play autoplay"}
              className="w-8 h-8 rounded-full bg-card/90 border border-border shadow-[2px_2px_0px_#dfd6c7] flex items-center justify-center text-espresso hover:text-foreground transition-colors cursor-pointer"
            >
              <span className="w-2 h-2 rounded-full bg-current" />
            </button>
          </div>
        </div>

        {/* ชื่อหมวดหมู่เต็มบรรทัดสำหรับจอมือถือ (< md) ไม่ทับปุ่มซ้าย-ขวา */}
        <div className="md:hidden flex items-center justify-center text-center pt-0.5">
          <h1
            className="font-serif italic text-2xl font-normal tracking-tight leading-none"
            style={{ color: activeFolderObj?.tabColor || "var(--foreground)" }}
          >
            {activeFolderObj ? activeFolderObj.name : "All Selected Works"}
          </h1>
        </div>
      </header>

      {/* เวทีแสดงผลงาน */}
      {activeProject && (
        <ProjectTrackStage
          tracks={currentTracks}
          activeIndex={activeIndex}
          openedFolderId={openedFolderId}
          mouseTilt={mouseTilt}
          hasInteracted={hasInteracted}
          onSelectIndex={(idx) => {
            setHasInteracted(true);
            setActiveIndex(idx);
          }}
          onSelectFolder={handleSelectFolder}
          onHoverStageChange={setIsStageHovered}
        />
      )}

      {/* แถบข้อมูลด้านล่าง (ซ่อนอัตโนมัติบนจอมือถือ เพราะแสดงในการ์ดแล้ว) */}
      {activeProject && (
        <ProjectTrackFooter
          project={activeProject}
          openedFolderId={openedFolderId}
        />
      )}
    </main>
  );
}

export default function ProjectsPage() {
  return (
    <Suspense
      fallback={
        <div className="fixed inset-0 bg-background flex items-center justify-center font-mono text-xs uppercase tracking-widest text-espresso">
          Loading Archive...
        </div>
      }
    >
      <ProjectsExplorerContent />
    </Suspense>
  );
}