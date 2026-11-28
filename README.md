# Hidden Gem Explorer

Build the "Local Adventure Finder" web app from this PRD.OVERVIEW: A platform where people discover hidden spots in their city (parks, cafes, trails, events), share their own favorite places with a short description and photo, and save locations to a personal "Adventure List".KEY FEATURES (MVP):1. Discover page: hero banner "Find the hidden gems in your city", category filter chips (All, Parks, Cafes, Trails, Events), search by name/neighborhood, responsive grid of photo place cards (photo, name, category tag, neighborhood, short description, heart Save button). Seed ~10 sample places.2. Map page: interactive map (Leaflet + OpenStreetMap) with pins for each place, split view with list (stacked on mobile).3. Add Place page: form with name, category, description (max 280 chars), photo upload with preview, address/neighborhood, and lat/lng picked by clicking the map.4. Place detail page: large photo, full description, small map, shared-by, Save button.5. My Adventure List page: saved places grid with a "Visited" toggle and a friendly empty state.6. Persist places and saved list in localStorage for now.USER STORIES: As a curious local I want to browse hidden spots on a map so I can find something to do this weekend. As a user who knows a great spot I want to share it with a description and photo so others can discover it. As an explorer I want to save places to my Adventure List so I remember where to go later.UI GUIDELINES: Friendly, outdoorsy, clean, mobile-first. Primary Forest Green #2F7D5B, accent Sunset Orange #F28C38 (save/heart, CTAs), background warm off-white #FAF7F2, text charcoal #1F2933. Category colors: Parks green, Cafes brown #8B5E3C, Trails teal #2A9D8F, Events purple #7C3AED. Poppins headings, Inter body, rounded corners 12-16px, soft shadows, Lucide icons. Top nav: logo, Discover, Map, Add Place, My Adventure List.FUTURE (not now): near-me geolocation, ratings/comments, event calendar, shared lists, badges.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/09bc12c2-391f-46ba-889b-e0eeeb79f323).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
