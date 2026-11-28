import { createFileRoute, Link } from "@tanstack/react-router";
import { Search, PlusCircle } from "lucide-react";
import hero from "@/assets/hero.jpg";
import { PlaceCard } from "@/components/PlaceCard";
import { CATEGORIES, filterPlaces, isCategory, usePlaces, type Category } from "@/lib/places";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { q?: string | undefined; cat?: Category | undefined } => ({
    ...(typeof search["q"] === "string" && search["q"] ? { q: search["q"] } : {}),
    ...(isCategory(search["cat"]) ? { cat: search["cat"] } : {}),
  }),
  head: () => ({
    meta: [
      { title: "Discover hidden gems — Local Adventure Finder" },
      { name: "description", content: "Browse hidden parks, cafes, trails and events shared by locals." },
      { property: "og:title", content: "Discover hidden gems — Local Adventure Finder" },
      { property: "og:description", content: "Browse hidden parks, cafes, trails and events shared by locals." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Discover,
});

function Discover() {
  const { q = "", cat } = Route.useSearch();
  const navigate = Route.useNavigate();
  const places = usePlaces();
  const active = cat ?? "All";
  const results = filterPlaces(places, q, active);

  return (
    <div>
      <section className="relative isolate overflow-hidden">
        <img src={hero} alt="Forest trail overlooking the city at sunset" width={1920} height={896} fetchPriority="high" className="absolute inset-0 -z-10 size-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-foreground/80 via-foreground/40 to-foreground/10" />
        <div className="mx-auto max-w-6xl px-4 pb-14 pt-20 md:pb-20 md:pt-32">
          <h1 className="max-w-2xl text-4xl font-bold leading-tight text-primary-foreground md:text-6xl">Find the hidden gems in your city</h1>
          <p className="mt-4 max-w-xl text-lg text-primary-foreground/90">Quiet parks, cozy cafes, secret trails and local events — shared by people who love them.</p>
          <label className="mt-8 flex max-w-xl items-center gap-3 rounded-2xl bg-card px-4 py-3 shadow-lift">
            <Search className="size-5 shrink-0 text-muted-foreground" />
            <span className="sr-only">Search places</span>
            <input
              value={q}
              onChange={(e) => navigate({ search: (prev) => ({ ...prev, q: e.target.value || undefined }), replace: true })}
              placeholder="Search by name or neighborhood"
              className="w-full bg-transparent text-base outline-hidden placeholder:text-muted-foreground"
            />
          </label>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-8">
        <div className="flex gap-2 overflow-x-auto pb-2" role="group" aria-label="Filter by category">
          {(["All", ...CATEGORIES] as const).map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={active === c}
              onClick={() => navigate({ search: (prev) => ({ ...prev, cat: c === "All" ? undefined : c }), replace: true })}
              className={cn("shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition", active === c ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-foreground hover:border-primary")}
            >
              {c}
            </button>
          ))}
        </div>

        {results.length > 0 ? (
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((p) => <PlaceCard key={p.id} place={p} />)}
          </div>
        ) : (
          <div className="mt-10 rounded-2xl bg-card p-10 text-center shadow-soft">
            <h2 className="text-xl font-semibold">No spots match yet</h2>
            <p className="mt-2 text-muted-foreground">Know one? Be the first to share it.</p>
            <Link to="/add" className="mt-5 inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 font-semibold text-accent-foreground"><PlusCircle className="size-5" /> Add a place</Link>
          </div>
        )}
      </section>
    </div>
  );
}
