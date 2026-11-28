import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { ImagePlus, MapPin } from "lucide-react";
import { toast } from "sonner";
import { LazyMap } from "@/components/LazyMap";
import { addPlace, CATEGORIES, MAX_DESCRIPTION, type Category } from "@/lib/places";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/add")({
  head: () => ({
    meta: [
      { title: "Share a place — Local Adventure Finder" },
      { name: "description", content: "Share your favorite hidden spot with a photo and short description." },
      { property: "og:title", content: "Share a place — Local Adventure Finder" },
      { property: "og:description", content: "Share your favorite hidden spot with a photo and short description." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AddPlace,
});

function resizeImage(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      const scale = Math.min(1, 1000 / Math.max(img.width, img.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      canvas.getContext("2d")?.drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL("image/jpeg", 0.8));
    };
    img.onerror = () => reject(new Error("Could not read image"));
    img.src = url;
  });
}

const field = "w-full rounded-xl border border-input bg-card px-4 py-2.5 outline-hidden focus:ring-3 focus:ring-ring/30";

function AddPlace() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [category, setCategory] = useState<Category>("Parks");
  const [description, setDescription] = useState("");
  const [photo, setPhoto] = useState<string | null>(null);
  const [neighborhood, setNeighborhood] = useState("");
  const [address, setAddress] = useState("");
  const [sharedBy, setSharedBy] = useState("");
  const [picked, setPicked] = useState<[number, number] | null>(null);
  const [error, setError] = useState<string | null>(null);

  const onFile = async (file: File | undefined) => {
    if (!file) return;
    try {
      setPhoto(await resizeImage(file));
    } catch {
      toast.error("That photo couldn't be read. Try another one.");
    }
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !description.trim() || !neighborhood.trim()) return setError("Please add a name, description and neighborhood.");
    if (!photo) return setError("Please add a photo.");
    if (!picked) return setError("Tap the map to drop a pin where the place is.");
    try {
      const place = addPlace({ name: name.trim(), category, description: description.trim(), photo, neighborhood: neighborhood.trim(), address: address.trim(), lat: picked[0], lng: picked[1], sharedBy: sharedBy.trim() || "A local explorer" });
      toast.success("Thanks for sharing! Your spot is live.");
      navigate({ to: "/places/$placeId", params: { placeId: place.id } });
    } catch {
      setError("Your browser is out of space for photos. Try a smaller photo.");
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <h1 className="text-3xl font-bold">Share a hidden gem</h1>
      <p className="mt-1 text-muted-foreground">Tell fellow explorers about a spot you love.</p>
      <form onSubmit={submit} className="mt-6 grid gap-6 md:grid-cols-2">
        <div className="flex flex-col gap-4">
          <label className="flex flex-col gap-1.5 text-sm font-medium">Name<input className={field} value={name} onChange={(e) => setName(e.target.value)} maxLength={80} placeholder="e.g. Maple Hollow Pond" /></label>
          <fieldset className="flex flex-col gap-1.5 text-sm font-medium">
            <legend className="mb-1.5">Category</legend>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((c) => (
                <button key={c} type="button" aria-pressed={category === c} onClick={() => setCategory(c)} className={cn("rounded-full border px-4 py-1.5 font-semibold", category === c ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card")}>{c}</button>
              ))}
            </div>
          </fieldset>
          <label className="flex flex-col gap-1.5 text-sm font-medium">
            Description
            <textarea className={cn(field, "min-h-28 resize-y")} value={description} maxLength={MAX_DESCRIPTION} onChange={(e) => setDescription(e.target.value.slice(0, MAX_DESCRIPTION))} placeholder="What makes it special?" />
            <span className="self-end text-xs text-muted-foreground">{description.length}/{MAX_DESCRIPTION}</span>
          </label>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="flex flex-col gap-1.5 text-sm font-medium">Neighborhood<input className={field} value={neighborhood} onChange={(e) => setNeighborhood(e.target.value)} placeholder="e.g. Sellwood" /></label>
            <label className="flex flex-col gap-1.5 text-sm font-medium">Address <span className="sr-only">(optional)</span><input className={field} value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Optional" /></label>
          </div>
          <label className="flex flex-col gap-1.5 text-sm font-medium">Your name<input className={field} value={sharedBy} onChange={(e) => setSharedBy(e.target.value)} placeholder="Optional" /></label>
        </div>

        <div className="flex flex-col gap-4">
          <label className="flex cursor-pointer flex-col gap-1.5 text-sm font-medium">
            Photo
            <div className="relative grid aspect-[4/3] place-items-center overflow-hidden rounded-2xl border-2 border-dashed border-border bg-card">
              {photo ? <img src={photo} alt="Preview of your photo" className="size-full object-cover" /> : <span className="flex flex-col items-center gap-2 text-muted-foreground"><ImagePlus className="size-8" />Tap to upload a photo</span>}
            </div>
            <input type="file" accept="image/*" className="sr-only" onChange={(e) => onFile(e.target.files?.[0])} />
          </label>
          <div className="flex flex-col gap-1.5 text-sm font-medium">
            <span className="flex items-center gap-1"><MapPin className="size-4" /> Location — tap the map to drop a pin</span>
            <div className="h-64 overflow-hidden rounded-2xl shadow-soft">
              <LazyMap onPick={(lat, lng) => setPicked([lat, lng])} picked={picked} />
            </div>
            <span className="text-xs text-muted-foreground">{picked ? `Pinned at ${picked[0].toFixed(4)}, ${picked[1].toFixed(4)}` : "No pin yet"}</span>
          </div>
        </div>

        <div className="md:col-span-2">
          {error && <p role="alert" className="mb-3 text-sm font-medium text-destructive">{error}</p>}
          <button type="submit" className="w-full rounded-xl bg-accent px-6 py-3 font-semibold text-accent-foreground shadow-soft transition hover:brightness-105 md:w-auto">Share this place</button>
        </div>
      </form>
    </div>
  );
}
