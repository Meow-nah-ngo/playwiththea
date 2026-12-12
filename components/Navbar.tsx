import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex items-center justify-center gap-4 py-3 font-serif italic text-xl text-foreground border border-border rounded-full p-5 backdrop-blur-3xl">
      <Link href="/" className="inline-block hover:text-primary hover:rotate-3 transition-all duration-300 ease-out">
        about
      </Link>
      <span className="text-muted-text text-xs select-none">✦</span>
      <Link href="/projects" className="inline-block hover:text-primary hover:rotate-3 transition-all duration-300 ease-out">
        projects
      </Link>
      <span className="text-muted-text text-xs select-none">✦</span>
      <Link href="/contact" className="inline-block hover:text-primary hover:rotate-3 transition-all duration-300 ease-out">
        contact
      </Link>
    </nav>
  );
}