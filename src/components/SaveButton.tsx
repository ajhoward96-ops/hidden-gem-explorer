import { Heart } from "lucide-react";
import { toast } from "sonner";
import { toggleSaved, useSaved } from "@/lib/places";
import { cn } from "@/lib/utils";

export function SaveButton({ id, name, variant = "icon", className }: { id: string; name: string; variant?: "icon" | "full"; className?: string }) {
  const saved = !!useSaved()[id];
  const onClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const now = toggleSaved(id);
    toast(now ? `Saved ${name} to your Adventure List` : `Removed ${name}`);
  };
  const label = saved ? `Remove ${name} from Adventure List` : `Save ${name}`;
  if (variant === "full") {
    return (
      <button type="button" onClick={onClick} aria-pressed={saved} className={cn("inline-flex items-center gap-2 rounded-xl px-5 py-2.5 font-semibold shadow-soft transition", saved ? "bg-card text-accent ring-2 ring-accent" : "bg-accent text-accent-foreground hover:brightness-105", className)}>
        <Heart className={cn("size-5", saved && "fill-accent")} />
        {saved ? "Saved" : "Save to Adventure List"}
      </button>
    );
  }
  return (
    <button type="button" onClick={onClick} aria-pressed={saved} aria-label={label} className={cn("grid size-10 place-items-center rounded-full bg-card/95 shadow-soft transition hover:scale-105", className)}>
      <Heart className={cn("size-5 text-accent", saved && "fill-accent")} />
    </button>
  );
}
