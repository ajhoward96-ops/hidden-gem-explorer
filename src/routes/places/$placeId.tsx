import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, MapPin, User } from "lucide-react";
import { LazyMap } from "@/components/LazyMap";
import { CategoryTag } from "@/components/CategoryTag";
import { SaveButton } from "@/components/SaveButton";
import { SEED_PLACES, usePlace } from "@/lib/places";

export const Route = createFileRoute("/places/$placeId")({
  head: ({ params }) => {
    const seed = SEED_PLACES.find((p) => p.id === params.placeId);
    const title = seed ? `${seed.name} — Local Adventure Finder` : "Place — Local Adventure Finder";
    const desc = seed?.description ?? "A hidden gem shared by a local.";
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: PlaceDetail,
});

function PlaceDetail() {
  const { placeId } = Route.useParams();
  const place = usePlace(placeId);

  if (!place) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold">We couldn't find that spot</h1>
        <p className="mt-2 text-muted-foreground">It may have been shared on another device.</p>
        <Link to="/" className="mt-6 inline-block rounded-xl bg-primary px-5 py-2.5 font-semibold text-primary-foreground">Back to Discover</Link>
      </div>
    );
  }

  return (
    <article className="mx-auto max-w-5xl px-4 py-6">
      <Link to="/" className="inline-flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-primary"><ArrowLeft className="size-4" /> Discover</Link>
      <div className="mt-4 overflow-hidden rounded-2xl shadow-soft">
        <img src={place.photo} alt={place.name} fetchPriority="high" className="aspect-[16/9] w-full object-cover" />
      </div>
      <div className="mt-6 grid gap-8 md:grid-cols-[minmax(0,1fr)_320px]">
        <div className="min-w-0">
          <CategoryTag category={place.category} />
          <h1 className="mt-3 text-3xl font-bold md:text-4xl">{place.name}</h1>
          <p className="mt-2 flex items-center gap-1.5 text-muted-foreground"><MapPin className="size-4" /> {place.neighborhood}{place.address && ` · ${place.address}`}</p>
          <p className="mt-6 text-lg leading-relaxed">{place.description}</p>
          <p className="mt-6 flex items-center gap-2 text-sm text-muted-foreground"><User className="size-4" /> Shared by <strong className="text-foreground">{place.sharedBy}</strong></p>
          <SaveButton id={place.id} name={place.name} variant="full" className="mt-6" />
        </div>
        <div className="h-64 overflow-hidden rounded-2xl shadow-soft md:h-72">
          <LazyMap places={[place]} center={[place.lat, place.lng]} zoom={15} interactive={false} />
        </div>
      </div>
    </article>
  );
}
