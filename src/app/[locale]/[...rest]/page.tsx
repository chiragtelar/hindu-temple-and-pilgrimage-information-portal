import { notFound } from "next/navigation";

/** Catch-all so unknown URLs under a locale render the localized `not-found.tsx`. */
export default function CatchAllPage() {
  notFound();
}
