import { Link } from "@tanstack/react-router";
import { MapPin } from "lucide-react";
import type { Place } from "@/lib/places";
import { CategoryTag } from "./CategoryTag";
import { SaveButton } from "./SaveButton";

export function PlaceCard({ place, footer }: { place: Place; footer?: React.ReactNode }) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl bg-card shadow-soft transition hover:-translate-y-0.5 hover:shadow-lift">
      <Link to="/places/$placeId" params={{ placeId: place.id }} className="relative block aspect-[4/3] overflow-hidden bg-muted">
        <img src={place.photo} alt={place.name} loading="lazy" width={944} height={704} className="size-full object-cover transition duration-500 group-hover:scale-105" />
        <CategoryTag category={place.category} className="absolute left-3 top-3" />
      </Link>
      <SaveButton id={place.id} name={place.name} className="absolute right-3 top-3" />
      <div className="flex flex-1 flex-col gap-1.5 p-4">
        <Link to="/places/$placeId" params={{ placeId: place.id }}>
          <h3 className="truncate text-lg font-semibold">{place.name}</h3>
        </Link>
        <p className="flex items-center gap-1 text-sm text-muted-foreground">
          <MapPin className="size-3.5 shrink-0" /> {place.neighborhood}
        </p>
        <p className="line-clamp-2 text-sm text-foreground/80">{place.description}</p>
        {footer && <div className="mt-auto pt-2">{footer}</div>}
      </div>
    </article>
  );
}
