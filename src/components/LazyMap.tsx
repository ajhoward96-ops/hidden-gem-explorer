import { ClientOnly } from "@tanstack/react-router";
import { lazy, Suspense, type ComponentProps } from "react";

const PlacesMap = lazy(() => import("./PlacesMap"));

const Fallback = () => <div className="size-full animate-pulse bg-secondary" aria-hidden />;

export function LazyMap(props: ComponentProps<typeof PlacesMap>) {
  return (
    <ClientOnly fallback={<Fallback />}>
      <Suspense fallback={<Fallback />}>
        <PlacesMap {...props} />
      </Suspense>
    </ClientOnly>
  );
}
