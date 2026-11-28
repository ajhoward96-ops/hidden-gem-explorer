import { Link } from "@tanstack/react-router";
import { Compass, Heart, Map, PlusCircle } from "lucide-react";

const links = [
  { to: "/", label: "Discover", icon: Compass },
  { to: "/map", label: "Map", icon: Map },
  { to: "/add", label: "Add Place", icon: PlusCircle },
  { to: "/list", label: "My Adventure List", icon: Heart },
] as const;

export function Logo() {
  return (
    <svg viewBox="0 0 32 32" className="size-8" aria-hidden>
      <rect width="32" height="32" rx="9" fill="var(--primary)" />
      <path d="M5 24 L13 11 L18 18 L21 14 L27 24 Z" fill="var(--primary-foreground)" />
      <circle cx="23" cy="9" r="3" fill="var(--accent)" />
    </svg>
  );
}

export function SiteNav() {
  return (
    <>
      <header className="sticky top-0 z-[1000] border-b border-border bg-background/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
          <Link to="/" className="flex items-center gap-2">
            <Logo />
            <span className="font-heading text-lg font-bold leading-tight">Local Adventure Finder</span>
          </Link>
          <nav className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <Link key={l.to} to={l.to} activeOptions={{ exact: true }} className="rounded-xl px-3 py-2 text-sm font-medium text-muted-foreground transition hover:bg-secondary hover:text-secondary-foreground" activeProps={{ className: "bg-secondary !text-primary" }}>
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <nav aria-label="Mobile" className="fixed inset-x-0 bottom-0 z-[1000] grid grid-cols-4 border-t border-border bg-card md:hidden">
        {links.map((l) => (
          <Link key={l.to} to={l.to} activeOptions={{ exact: true }} className="flex flex-col items-center gap-0.5 py-2 text-[11px] font-medium text-muted-foreground" activeProps={{ className: "!text-primary" }}>
            <l.icon className="size-5" />
            <span className="truncate">{l.label === "My Adventure List" ? "My List" : l.label}</span>
          </Link>
        ))}
      </nav>
    </>
  );
}
