import { useSyncExternalStore } from "react";
import parkPond from "@/assets/place-park-pond.jpg";
import cafePlants from "@/assets/place-cafe-plants.jpg";
import trailCreek from "@/assets/place-trail-creek.jpg";
import eventMarket from "@/assets/place-event-market.jpg";
import parkGarden from "@/assets/place-park-garden.jpg";
import cafeBakery from "@/assets/place-cafe-bakery.jpg";
import trailView from "@/assets/place-trail-viewpoint.jpg";
import eventMovie from "@/assets/place-event-movie.jpg";
import cafeTea from "@/assets/place-cafe-tea.jpg";
import parkRiver from "@/assets/place-park-river.jpg";

export const CATEGORIES = ["Parks", "Cafes", "Trails", "Events"] as const;
export type Category = (typeof CATEGORIES)[number];
export const MAX_DESCRIPTION = 280;

export interface Place {
  id: string;
  name: string;
  category: Category;
  description: string;
  photo: string;
  neighborhood: string;
  address: string;
  lat: number;
  lng: number;
  sharedBy: string;
  createdAt: number;
}

export const CITY_CENTER: [number, number] = [45.523, -122.665];

export const SEED_PLACES: Place[] = [
  { id: "maple-pond", name: "Maple Hollow Pond", category: "Parks", description: "A tucked-away pond ringed with Japanese maples. Grab the bench on the east side at golden hour — the reflections are unreal and it's almost always quiet.", photo: parkPond, neighborhood: "Goose Hollow", address: "SW Jefferson St & 18th Ave", lat: 45.5185, lng: -122.6905, sharedBy: "Maya R.", createdAt: 1 },
  { id: "fern-cup", name: "The Fern Cup", category: "Cafes", description: "Tiny plant-filled coffee shop with the best oat cortado in town. Six seats, zero laptops on weekends.", photo: cafePlants, neighborhood: "Mississippi", address: "4012 N Mississippi Ave", lat: 45.5525, lng: -122.6755, sharedBy: "Jonah P.", createdAt: 2 },
  { id: "mossy-creek", name: "Mossy Creek Loop", category: "Trails", description: "A 2.5 mile loop through old-growth fir with a little wooden footbridge over a babbling creek. Muddy after rain — bring boots.", photo: trailCreek, neighborhood: "Forest Park", address: "NW Thurman St trailhead", lat: 45.5395, lng: -122.7215, sharedBy: "Priya S.", createdAt: 3 },
  { id: "lantern-market", name: "Lantern Night Market", category: "Events", description: "Friday-night food stalls under string lights: Thai, BBQ, dumplings and live music. Come hungry, bring cash.", photo: eventMarket, neighborhood: "Central Eastside", address: "SE Water Ave & Salmon St", lat: 45.5145, lng: -122.6635, sharedBy: "Leo M.", createdAt: 4 },
  { id: "secret-roses", name: "The Secret Rose Garden", category: "Parks", description: "Hidden behind an old stone wall, this volunteer-run garden has rose arbors and a single shady bench. Best in June.", photo: parkGarden, neighborhood: "Ladd's Addition", address: "SE Ladd Ave & Harrison St", lat: 45.5075, lng: -122.6505, sharedBy: "Ana G.", createdAt: 5 },
  { id: "riverstone-bakery", name: "Riverstone Bakery", category: "Cafes", description: "Flaky almond croissants straight from the oven at 7am. Sit outside on the bistro chairs and watch the neighborhood wake up.", photo: cafeBakery, neighborhood: "Pearl District", address: "1120 NW Glisan St", lat: 45.5265, lng: -122.6825, sharedBy: "Sam K.", createdAt: 6 },
  { id: "sunrise-point", name: "Sunrise Point", category: "Trails", description: "A short but steep climb to a rocky overlook with river views. Worth the 6am alarm for the sunrise.", photo: trailView, neighborhood: "Mt. Tabor", address: "SE Salmon St & 69th Ave", lat: 45.5115, lng: -122.5945, sharedBy: "Chris T.", createdAt: 7 },
  { id: "park-cinema", name: "Movies on the Lawn", category: "Events", description: "Free outdoor screenings every summer Saturday. Bring a blanket and snacks; the city skyline is the backdrop.", photo: eventMovie, neighborhood: "Laurelhurst", address: "Laurelhurst Park meadow", lat: 45.5215, lng: -122.6255, sharedBy: "Dee W.", createdAt: 8 },
  { id: "willow-tea", name: "Willow Tea House", category: "Cafes", description: "Calm, wood-lined tea room with floor-to-ceiling windows over the river. Order the hojicha and stay a while.", photo: cafeTea, neighborhood: "South Waterfront", address: "3500 S River Pkwy", lat: 45.4985, lng: -122.6715, sharedBy: "Kenji O.", createdAt: 9 },
  { id: "elm-walk", name: "Elm Row River Walk", category: "Parks", description: "A tree-lined riverside path that turns pure gold in autumn. Flat, stroller friendly and great for a slow Sunday.", photo: parkRiver, neighborhood: "Sellwood", address: "SE Spokane St & Oaks Pkwy", lat: 45.4675, lng: -122.6595, sharedBy: "Rosa L.", createdAt: 10 },
];

const PLACES_KEY = "laf:places";
const SAVED_KEY = "laf:saved";

export type SavedMap = Record<string, { visited: boolean; savedAt: number }>;

const listeners = new Set<() => void>();
function emit() {
  listeners.forEach((l) => l());
}
function subscribe(l: () => void) {
  listeners.add(l);
  const onStorage = () => l();
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(l);
    window.removeEventListener("storage", onStorage);
  };
}

const cache: Record<string, { raw: string | null; value: unknown }> = {};
function readJson<T>(key: string, fallback: T): T {
  const raw = window.localStorage.getItem(key);
  const hit = cache[key];
  if (hit && hit.raw === raw) return hit.value as T;
  let value: T = fallback;
  if (raw) {
    try {
      value = JSON.parse(raw) as T;
    } catch {
      value = fallback;
    }
  }
  cache[key] = { raw, value };
  return value;
}
function writeJson(key: string, value: unknown) {
  window.localStorage.setItem(key, JSON.stringify(value));
  emit();
}

const EMPTY_USER_PLACES: Place[] = [];
const EMPTY_SAVED: SavedMap = {};
let mergedCache: { user: Place[]; all: Place[] } | null = null;

function getPlacesSnapshot(): Place[] {
  const user = readJson<Place[]>(PLACES_KEY, EMPTY_USER_PLACES);
  if (mergedCache && mergedCache.user === user) return mergedCache.all;
  const all = [...user, ...SEED_PLACES];
  mergedCache = { user, all };
  return all;
}

export function usePlaces(): Place[] {
  return useSyncExternalStore(subscribe, getPlacesSnapshot, () => SEED_PLACES);
}

export function usePlace(id: string): Place | undefined {
  return usePlaces().find((p) => p.id === id);
}

export function useSaved(): SavedMap {
  return useSyncExternalStore(
    subscribe,
    () => readJson<SavedMap>(SAVED_KEY, EMPTY_SAVED),
    () => EMPTY_SAVED,
  );
}

/** Throws when browser storage is full (large photos). */
export function addPlace(input: Omit<Place, "id" | "createdAt">): Place {
  const place: Place = {
    ...input,
    id: `${input.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 40)}-${Date.now().toString(36)}`,
    createdAt: Date.now(),
  };
  const user = readJson<Place[]>(PLACES_KEY, EMPTY_USER_PLACES);
  writeJson(PLACES_KEY, [place, ...user]);
  return place;
}

export function toggleSaved(id: string): boolean {
  const saved = { ...readJson<SavedMap>(SAVED_KEY, EMPTY_SAVED) };
  const nowSaved = !saved[id];
  if (nowSaved) saved[id] = { visited: false, savedAt: Date.now() };
  else delete saved[id];
  writeJson(SAVED_KEY, saved);
  return nowSaved;
}

export function setVisited(id: string, visited: boolean) {
  const saved = { ...readJson<SavedMap>(SAVED_KEY, EMPTY_SAVED) };
  const entry = saved[id];
  if (!entry) return;
  saved[id] = { ...entry, visited };
  writeJson(SAVED_KEY, saved);
}

export function filterPlaces(places: Place[], query: string, category: Category | "All"): Place[] {
  const q = query.trim().toLowerCase();
  return places.filter(
    (p) =>
      (category === "All" || p.category === category) &&
      (!q || p.name.toLowerCase().includes(q) || p.neighborhood.toLowerCase().includes(q)),
  );
}

export const CATEGORY_STYLE: Record<Category, { bg: string; text: string; varName: string }> = {
  Parks: { bg: "bg-cat-parks", text: "text-cat-parks", varName: "--cat-parks" },
  Cafes: { bg: "bg-cat-cafes", text: "text-cat-cafes", varName: "--cat-cafes" },
  Trails: { bg: "bg-cat-trails", text: "text-cat-trails", varName: "--cat-trails" },
  Events: { bg: "bg-cat-events", text: "text-cat-events", varName: "--cat-events" },
};

export function isCategory(v: unknown): v is Category {
  return typeof v === "string" && (CATEGORIES as readonly string[]).includes(v);
}
