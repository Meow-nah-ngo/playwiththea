import syncedProjects from "@/data/projects-sync.json";

export interface ProjectItem {
  id: string;
  title: string;
  year: string;
  role: string;
  summary: string;
  overview?: string;
  highlights?: string[];
  tags: string[];
  coverImage: string;
  galleryImages?: string[];
  accentColor: string;
  liveUrl?: string;
  githubUrl?: string;
}

export interface ProjectFolder {
  id: string;
  name: string;
  subtitle: string;
  folderColor: string;
  tabColor: string;
  iconUrl?: string;
  projects: ProjectItem[];
}

interface SyncedProjectItem extends ProjectItem {
  folderId: string;
}

const ALL_SYNCED = syncedProjects as SyncedProjectItem[];

function getProjectsForFolder(folderId: string): ProjectItem[] {
  return ALL_SYNCED.filter((item) => item.folderId === folderId).map(
    ({ folderId: _ignored, ...project }) => project
  );
}

export const PROJECT_FOLDERS: ProjectFolder[] = [
  {
    id: "fullstack",
    name: "Web & Systems",
    subtitle: "Full-stack apps & backend architecture",
    folderColor: "#dbe4f0",
    tabColor: "#93a3bc",
    projects: getProjectsForFolder("fullstack"),
  },
  {
    id: "uxui",
    name: "UX/UI & Product",
    subtitle: "Design systems, SRS & user flows",
    folderColor: "#f3dfe3",
    tabColor: "#d9a5b3",
    projects: getProjectsForFolder("uxui"),
  },
  {
    id: "aidata",
    name: "AI & Data",
    subtitle: "LLM workflows, vision & analytics",
    folderColor: "#e6e0f0",
    tabColor: "#a696c8",
    projects: getProjectsForFolder("aidata"),
  },
];