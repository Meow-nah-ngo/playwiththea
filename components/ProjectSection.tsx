"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import FolderCard3D from "./projects/FolderCard3D";
import { PROJECT_FOLDERS } from "./projects/projectsData";

export default function ProjectsSection() {
  const router = useRouter();
  const [zoomingFolderId, setZoomingFolderId] = useState<string | null>(null);

  // ล้างสถานะซูมทุกครั้งที่หน้าหลักถูกโหลดใหม่หรือกดย้อนกลับมา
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
      className="w-full max-w-7xl mx-auto px-4 sm:px-8 pt-24 pb-32"
    >
      {/* หัวข้อ Section 02 */}
      <div className="flex flex-row items-center justify-start w-full gap-3 mb-16">
        <h1 className="text-foreground font-medium text-7xl">
          02
        </h1>
        <div>
          <h2 className="text-primary font-semibold text-2xl">
            projects
          </h2>
        </div>
      </div>

      {/* หน้าเลือกซองแฟ้มขนาดใหญ่ (max-w-6xl) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-14 max-w-6xl mx-auto pt-8 pb-10">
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