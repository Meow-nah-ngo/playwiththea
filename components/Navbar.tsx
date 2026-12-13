import Link from "next/link";

export default function Navbar() {
  return (
    <nav
      aria-label="Primary Navigation"
      className="sticky top-3 sm:top-4 z-90 w-fit max-w-[calc(100vw-2rem)] mx-auto flex items-center justify-center gap-2.5 sm:gap-4 px-4 sm:px-7 py-2 sm:py-3 font-serif italic text-base sm:text-xl text-foreground bg-background/70 border border-border rounded-full backdrop-blur-md shadow-xs"
    >
      <Link
        href="#about"
        className="inline-block px-1 py-0.5 hover:text-primary hover:rotate-3 active:scale-95 transition-all duration-300 ease-out"
      >
        about
      </Link>
      <span className="text-muted-text text-[10px] sm:text-xs select-none">
        ✦
      </span>
      <Link
        href="#projects"
        className="inline-block px-1 py-0.5 hover:text-primary hover:rotate-3 active:scale-95 transition-all duration-300 ease-out"
      >
        projects
      </Link>
      <span className="text-muted-text text-[10px] sm:text-xs select-none">
        ✦
      </span>
      <Link
        href="#contact"
        className="inline-block px-1 py-0.5 hover:text-primary hover:rotate-3 active:scale-95 transition-all duration-300 ease-out"
      >
        contact
      </Link>
    </nav>
  );
}