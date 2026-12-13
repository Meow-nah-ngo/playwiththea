"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import FolderCard3D from "./projects/FolderCard3D";
import { PROJECT_FOLDERS } from "./projects/projectsData";

export default function ProjectsSection() {
  const router = useRouter();
  const [zoomingFolderId, setZoomingFolderId] = useState<string | null>(null);

  useEffect(() => {
    setZoomingFolderId(null);

    const resetZoom = () => setZoomingFolderId(null);
    window.addEventListener("pageshow", resetZoom);
    return () => window.removeEventListener("pageshow", resetZoom);
  }, []);

  const handleOpenFolder = (folderId: string) => {
    setZoomingFolderId(folderId);
    setTimeout(() => {
      router.push(`/projects?folder=${folderId}`);
      setTimeout(() => setZoomingFolderId(null), 400);
    }, 260);
  };

  return (
    <section
      id="projects"
      className="w-full max-w-7xl mx-auto px-4 sm:px-8 pt-16 sm:pt-24 pb-24 sm:pb-32 overflow-x-clip"
    >
      {/* หัวข้อ Section 02 */}
      <div className="flex flex-row items-center justify-start w-full gap-3 mb-12 sm:mb-16">
        <h1 className="text-foreground font-medium text-5xl sm:text-7xl">
          02
        </h1>
        <div>
          <h2 className="text-primary font-semibold text-xl sm:text-2xl">
            projects
          </h2>
        </div>
      </div>

      {/* หน้าเลือกซองแฟ้มขนาดใหญ่ */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-14 sm:gap-16 md:gap-10 lg:gap-14 max-w-6xl mx-auto pt-6 sm:pt-8 pb-6 sm:pb-10 px-2 sm:px-0">
        {PROJECT_FOLDERS.map((folder) => (
          <FolderCard3D
            key={folder.id}
            folder={folder}
            isZooming={zoomingFolderId === folder.id}
            onClick={() => handleOpenFolder(folder.id)}
          />
        ))}
      </div>
    </section>
  );
}