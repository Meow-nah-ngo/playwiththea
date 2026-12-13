import Link from "next/link";
import { ProjectWithFolder } from "./ProjectTrackStage";

interface ProjectTrackFooterProps {
  project: ProjectWithFolder;
  openedFolderId: string;
}

export default function ProjectTrackFooter({
  project,
  openedFolderId,
}: ProjectTrackFooterProps) {
  return (
    <footer className="hidden md:flex w-full shrink-0 h-[176px] border-t border-border bg-card/90 backdrop-blur-sm px-8 lg:px-12 py-5 z-30 items-center">
      <div
        key={project.id}
        className="w-full max-w-7xl mx-auto flex flex-row items-end justify-between gap-5 animate-folder-pop"
      >
        {/* ฝั่งซ้าย: ข้อมูลโปรเจกต์ */}
        <div className="flex-1 min-w-0 text-left">
          <div className="flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-espresso/75">
            <span>{project.year}</span>
            <span>/</span>
            <span>{project.folderName}</span>
            <span>/</span>
            <span className="truncate">{project.role}</span>
          </div>

          <h3 className="font-serif italic text-4xl lg:text-5xl text-foreground font-normal tracking-tight mt-1 truncate">
            {project.title}
          </h3>

          <p className="font-sans text-sm text-espresso/90 leading-relaxed mt-1.5 max-w-2xl line-clamp-2">
            {project.summary}
          </p>
        </div>

        {/* ฝั่งขวา: Tech Stack + ลิงก์อ่านรายละเอียด */}
        <div className="flex flex-col items-end justify-between gap-3.5 shrink-0">
          <p className="font-mono text-[11px] tracking-wide text-espresso/70">
            {project.tags.join("  ·  ")}
          </p>

          <div className="flex items-center gap-5">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs uppercase tracking-widest text-espresso hover:text-foreground underline underline-offset-4 transition-colors"
              >
                Live ↗
              </a>
            )}

            <Link
              href={`/projects/${project.id}?from=${openedFolderId}`}
              className="group inline-flex items-center gap-3 px-5 py-2.5 rounded-lg bg-foreground text-card font-mono text-xs uppercase tracking-widest hover:bg-espresso transition-colors duration-300"
            >
              <span>Read Case Study</span>
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}