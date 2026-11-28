import { createFileRoute, Link } from "@tanstack/react-router";
import { Compass } from "lucide-react";
import { PlaceCard } from "@/components/PlaceCard";
import { Switch } from "@/components/ui/switch";
import { setVisited, usePlaces, useSaved } from "@/lib/places";

export const Route = createFileRoute("/list")({
  head: () => ({
    meta: [
      { title: "My Adventure List — Local Adventure Finder" },
      { name: "description", content: "The hidden gems you've saved to explore." },
      { property: "og:title", content: "My Adventure List — Local Adventure Finder" },
      { property: "og:description", content: "The hidden gems you've saved to explore." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AdventureList,
});

function AdventureList() {
  const places = usePlaces();
  const saved = useSaved();
  const list = places.filter((p) => saved[p.id]).sort((a, b) => (saved[b.id]?.savedAt ?? 0) - (saved[a.id]?.savedAt ?? 0));
  const visited = list.filter((p) => saved[p.id]?.visited).length;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="text-3xl font-bold">My Adventure List</h1>
      {list.length > 0 && <p className="mt-1 text-muted-foreground">{visited} of {list.length} visited</p>}
      {list.length === 0 ? (
        <div className="mt-10 rounded-2xl bg-card p-10 text-center shadow-soft">
          <div className="mx-auto grid size-16 place-items-center rounded-full bg-secondary"><Compass className="size-8 text-primary" /></div>
          <h2 className="mt-4 text-xl font-semibold">Your adventure starts here</h2>
          <p className="mx-auto mt-2 max-w-sm text-muted-foreground">Tap the heart on any spot you'd love to visit and it'll show up here.</p>
          <Link to="/" className="mt-6 inline-block rounded-xl bg-accent px-5 py-2.5 font-semibold text-accent-foreground">Find hidden gems</Link>
        </div>
      ) : (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p) => {
            const isVisited = !!saved[p.id]?.visited;
            return (
              <PlaceCard
                key={p.id}
                place={p}
                footer={
                  <label className="flex items-center justify-between rounded-xl bg-muted px-3 py-2 text-sm font-medium">
                    {isVisited ? "Visited ✓" : "Not visited yet"}
                    <Switch checked={isVisited} onCheckedChange={(v) => setVisited(p.id, v)} aria-label={`Mark ${p.name} as visited`} />
                  </label>
                }
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
