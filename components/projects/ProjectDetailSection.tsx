"use client";

import { ProjectWithFolder } from "./ProjectTrackStage";

interface ProjectDetailSectionProps {
  project: ProjectWithFolder;
  onBackToTop: () => void;
}

export default function ProjectDetailSection({
  project,
  onBackToTop,
}: ProjectDetailSectionProps) {
  return (
    <article
      id="project-detail-content"
      className="w-full border-t border-neutral-200 bg-[#f8f8f6] px-4 sm:px-8 md:px-12 py-10 sm:py-16 md:py-20 select-text"
    >
      <div className="w-full max-w-5xl mx-auto">
        {/* แถบหัวข้อของส่วน Detail */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-5 sm:pb-6 border-b border-neutral-200">
          <span className="font-mono text-[11px] sm:text-xs uppercase tracking-widest text-neutral-400">
            Case Study · {project.year} · {project.folderName}
          </span>

          <button
            type="button"
            onClick={onBackToTop}
            className="font-mono text-[11px] sm:text-xs uppercase tracking-widest text-neutral-500 hover:text-neutral-950 transition-colors cursor-pointer"
          >
            ↑ Back to Track
          </button>
        </div>

        {/* ภาพหน้าปกขนาดใหญ่ */}
        <div
          className="mt-7 sm:mt-10 w-full aspect-[16/10] sm:aspect-[16/9] rounded-xl border border-neutral-200 overflow-hidden flex items-center justify-center"
          style={{ backgroundColor: `${project.accentColor}30` }}
        >
          <img
            src={project.coverImage}
            alt={project.title}
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
            className="w-full h-full object-cover"
          />
        </div>

        {/* เนื้อหา 2 คอลัมน์ */}
        <div className="mt-8 sm:mt-12 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10">
          {/* คอลัมน์ซ้าย: Role, Stack, ลิงก์ */}
          <aside className="md:col-span-4 grid grid-cols-2 md:grid-cols-1 gap-6 pb-6 md:pb-0 border-b md:border-b-0 border-neutral-200">
            <div>
              <h4 className="font-mono text-[10px] sm:text-[11px] uppercase tracking-widest text-neutral-400 mb-1.5">
                Role
              </h4>
              <p className="text-xs sm:text-sm text-neutral-800 font-medium">
                {project.role}
              </p>
            </div>

            <div>
              <h4 className="font-mono text-[10px] sm:text-[11px] uppercase tracking-widest text-neutral-400 mb-1.5">
                Tools & Stack
              </h4>
              <p className="font-mono text-[11px] sm:text-xs text-neutral-700 leading-relaxed">
                {project.tags.join(" / ")}
              </p>
            </div>

            {(project.liveUrl || project.githubUrl) && (
              <div className="col-span-2 md:col-span-1 pt-1 flex flex-wrap md:flex-col items-start gap-4 md:gap-2.5">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-xs uppercase tracking-widest font-semibold text-neutral-950 underline underline-offset-4 hover:text-primary transition-colors"
                  >
                    Visit Live Site ↗
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-xs uppercase tracking-widest font-semibold text-neutral-600 underline underline-offset-4 hover:text-neutral-950 transition-colors"
                  >
                    Source Code (GitHub) ↗
                  </a>
                )}
              </div>
            )}
          </aside>

          {/* คอลัมน์ขวา: Overview & Key Highlights */}
          <div className="md:col-span-8 space-y-8 sm:space-y-10">
            <div>
              <h4 className="font-mono text-[10px] sm:text-[11px] uppercase tracking-widest text-neutral-400 mb-2.5 sm:mb-3">
                Overview
              </h4>
              <p className="text-sm sm:text-base md:text-lg text-neutral-800 leading-relaxed">
                {project.overview ?? project.summary}
              </p>
            </div>

            {project.highlights && project.highlights.length > 0 && (
              <div>
                <h4 className="font-mono text-[10px] sm:text-[11px] uppercase tracking-widest text-neutral-400 mb-3.5 sm:mb-4">
                  Key Highlights
                </h4>
                <ul className="space-y-3 sm:space-y-3.5 text-sm sm:text-base text-neutral-700 leading-relaxed">
                  {project.highlights.map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="font-mono text-xs text-neutral-400 mt-1 shrink-0">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Gallery รูปเพิ่มเติม */}
        {project.galleryImages && project.galleryImages.length > 0 && (
          <div className="mt-10 sm:mt-14 pt-8 sm:pt-10 border-t border-neutral-200">
            <h4 className="font-mono text-[10px] sm:text-[11px] uppercase tracking-widest text-neutral-400 mb-5 sm:mb-6">
              Screens & Gallery
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              {project.galleryImages.map((imgUrl, idx) => (
                <img
                  key={idx}
                  src={imgUrl}
                  alt={`${project.title} preview ${idx + 1}`}
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                  className="w-full aspect-[16/10] object-cover rounded-lg border border-neutral-200"
                />
              ))}
            </div>
          </div>
        )}

        {/* ปุ่มกลับขึ้นด้านบนท้ายหน้า */}
        <div className="mt-12 sm:mt-16 pt-6 sm:pt-8 border-t border-neutral-200 flex flex-wrap items-center justify-between gap-4">
          <span className="font-mono text-[11px] sm:text-xs text-neutral-400">
            End of {project.title}
          </span>
          <button
            type="button"
            onClick={onBackToTop}
            className="px-4 sm:px-5 py-2 sm:py-2.5 rounded-full border border-neutral-300 font-mono text-[11px] sm:text-xs uppercase tracking-widest text-neutral-800 hover:border-neutral-950 transition-colors cursor-pointer"
          >
            ↑ Back to Track
          </button>
        </div>
      </div>
    </article>
  );
}