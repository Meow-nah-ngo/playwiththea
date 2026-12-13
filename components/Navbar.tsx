import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="sticky top-4 z-90 w-fit mx-auto flex items-center justify-center gap-4 px-7 py-3 font-serif italic text-xl text-foreground bg-background/50 border border-border rounded-full backdrop-blur-sm shadow-xs">
      <Link
        href="#about"
        className="inline-block hover:text-primary hover:rotate-3 transition-all duration-300 ease-out"
      >
        about
      </Link>
      <span className="text-muted-text text-xs select-none">✦</span>
      <Link
        href="#projects"
        className="inline-block hover:text-primary hover:rotate-3 transition-all duration-300 ease-out"
      >
        projects
      </Link>
      <span className="text-muted-text text-xs select-none">✦</span>
      <Link
        href="#contact"
        className="inline-block hover:text-primary hover:rotate-3 transition-all duration-300 ease-out"
      >
        contact
      </Link>
    </nav>
  );
}