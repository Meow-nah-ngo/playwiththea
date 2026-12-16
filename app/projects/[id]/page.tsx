import { notFound } from "next/navigation";
import {
  CaseStudyBackLink,
  CaseStudyNextLink,
} from "@/components/projects/CaseStudyNav";
import { PROJECT_FOLDERS } from "@/components/projects/projectsData";
import { ProjectGallery } from "@/components/projects/ProjectGallery";
import { FadeImage } from "@/components/ui/FadeImage";

interface ProjectPageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  const params = PROJECT_FOLDERS.flatMap((folder) =>
    (folder.projects || []).map((project) => ({ id: project.id }))
  );

  // ป้องกัน Next.js Build Error กรณีรายการโปรเจกต์ว่าง (0 รายการ)
  if (params.length === 0) {
    return [{ id: "placeholder" }];
  }

  return params;
}

export default async function ProjectCaseStudyPage({
  params,
}: ProjectPageProps) {
  const { id } = await params;

  const allProjects = PROJECT_FOLDERS.flatMap((folder) =>
    folder.projects.map((p) => ({
      ...p,
      folderId: folder.id,
      folderName: folder.name,
    }))
  );

  const currentIndex = allProjects.findIndex((p) => p.id === id);
  if (currentIndex === -1) notFound();

  const project = allProjects[currentIndex];
  const nextProject = allProjects[(currentIndex + 1) % allProjects.length];

  return (
    <main className="min-h-screen bg-background text-foreground selection:bg-primary/25 animate-folder-pop">
      {/* แถบนำทางด้านบน */}
      <nav className="sticky top-0 z-30 w-full bg-background/90 backdrop-blur-md border-b border-border">
        <div className="max-w-5xl mx-auto px-6 sm:px-10 h-16 flex items-center justify-between">
          <CaseStudyBackLink defaultFolderId={project.folderId} />

          <span className="font-mono text-xs uppercase tracking-widest text-espresso/75">
            {project.year} · Case Study
          </span>
        </div>
      </nav>

      {/* เนื้อหาหลัก */}
      <article className="max-w-5xl mx-auto px-6 sm:px-10 pt-12 sm:pt-16 pb-24">
        <header className="max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-widest text-primary font-medium">
            {project.role}
          </p>
          <h1 className="font-serif italic text-4xl sm:text-6xl font-normal tracking-tight mt-2 leading-tight text-foreground">
            {project.title}
          </h1>
          <p className="font-sans text-base sm:text-lg text-espresso leading-relaxed mt-4">
            {project.summary}
          </p>
        </header>

        {/* ภาพหน้าปก */}
        <div
          className="mt-10 w-full aspect-[16/9] rounded-2xl border border-border bg-card shadow-cozy overflow-hidden flex items-center justify-center"
          style={{ backgroundColor: `${project.accentColor}28` }}
        >
          {project.coverImage && (
            <FadeImage
              src={project.coverImage}
              alt={project.title}
              className="w-full h-full object-cover"
            />
          )}
        </div>

        {/* Layout 2 คอลัมน์ */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-12 gap-10">
          <aside className="md:col-span-4 space-y-6">
            <div>
              <h2 className="font-mono text-[11px] uppercase tracking-widest text-espresso/65 mb-1.5">
                Category
              </h2>
              <p className="font-sans text-sm font-medium text-foreground">
                {project.folderName} ({project.year})
              </p>
            </div>

            <div>
              <h2 className="font-mono text-[11px] uppercase tracking-widest text-espresso/65 mb-1.5">
                Tools & Stack
              </h2>
              <p className="font-mono text-xs text-espresso leading-relaxed">
                {project.tags.join(" / ")}
              </p>
            </div>

            {(project.liveUrl || project.githubUrl) && (
              <div className="pt-2 flex flex-col items-start gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 rounded-full bg-foreground text-card font-mono text-xs uppercase tracking-widest hover:bg-primary hover:text-primary-foreground transition-colors shadow-[2px_2px_0px_#dfd6c7]"
                  >
                    Visit Live Site ↗
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-xs uppercase tracking-widest font-medium text-espresso underline underline-offset-4 hover:text-foreground transition-colors"
                  >
                    Source Code (GitHub) ↗
                  </a>
                )}
              </div>
            )}
          </aside>

          <div className="md:col-span-8 space-y-10">
            <section>
              <h2 className="font-mono text-[11px] uppercase tracking-widest text-espresso/65 mb-3">
                Overview
              </h2>
              <p className="font-sans text-base sm:text-lg text-foreground/90 leading-relaxed">
                {project.overview ?? project.summary}
              </p>
            </section>

            {project.highlights && project.highlights.length > 0 && (
              <section>
                <h2 className="font-mono text-[11px] uppercase tracking-widest text-espresso/65 mb-4">
                  Key Highlights
                </h2>
                <ul className="space-y-3.5 font-sans text-sm sm:text-base text-espresso leading-relaxed">
                  {project.highlights.map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="font-mono text-xs text-primary font-medium mt-1">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </div>

        {/* Gallery */}
        {project.galleryImages && project.galleryImages.length > 0 && (
          <section className="mt-16 pt-12 border-t border-border">
            <h2 className="font-mono text-[11px] uppercase tracking-widest text-espresso/65 mb-6">
              Screens & Gallery
            </h2>
            <ProjectGallery images={project.galleryImages} title={project.title} />
          </section>
        )}

        {/* ปุ่มเปลี่ยนไปโปรเจกต์ถัดไปท้ายหน้า */}
        <footer className="mt-20 pt-10 border-t border-border flex items-center justify-between gap-4">
          <CaseStudyBackLink defaultFolderId={project.folderId} />

          <CaseStudyNextLink
            nextProjectId={nextProject.id}
            nextProjectTitle={nextProject.title}
            defaultFolderId={project.folderId}
          />
        </footer>
      </article>
    </main>
  );
}