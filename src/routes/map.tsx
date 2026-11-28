import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { MapPin } from "lucide-react";
import { LazyMap } from "@/components/LazyMap";
import { CategoryTag } from "@/components/CategoryTag";
import { usePlaces } from "@/lib/places";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/map")({
  head: () => ({
    meta: [
      { title: "Map — Local Adventure Finder" },
      { name: "description", content: "See every hidden gem on a map of the city." },
      { property: "og:title", content: "Map — Local Adventure Finder" },
      { property: "og:description", content: "See every hidden gem on a map of the city." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MapPage,
});

function MapPage() {
  const places = usePlaces();
  const [selectedId, setSelectedId] = useState<string>();
  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-4 p-4 md:h-[calc(100vh-4rem)] md:flex-row">
      <div className="h-[55vh] overflow-hidden rounded-2xl shadow-soft md:order-2 md:h-full md:flex-1">
        <LazyMap places={places} selectedId={selectedId} onSelect={setSelectedId} />
      </div>
      <aside className="md:w-96 md:overflow-y-auto">
        <h1 className="mb-3 text-2xl font-bold">{places.length} hidden gems</h1>
        <ul className="flex flex-col gap-3">
          {places.map((p) => (
            <li key={p.id}>
              <button type="button" onClick={() => setSelectedId(p.id)} className={cn("flex w-full gap-3 rounded-2xl bg-card p-2 text-left shadow-soft transition", selectedId === p.id && "ring-2 ring-primary")}>
                <img src={p.photo} alt="" loading="lazy" className="size-20 shrink-0 rounded-xl object-cover" />
                <div className="min-w-0 py-1">
                  <h2 className="truncate font-semibold">{p.name}</h2>
                  <p className="flex items-center gap-1 text-sm text-muted-foreground"><MapPin className="size-3.5" />{p.neighborhood}</p>
                  <CategoryTag category={p.category} className="mt-1" />
                </div>
              </button>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}
