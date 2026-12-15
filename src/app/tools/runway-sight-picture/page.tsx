import type { Metadata } from "next";
import { sharedOpenGraph, sharedTwitter } from "../../site-metadata";

const description =
  "An interactive tool for practicing the runway sight picture on approach.";

export const metadata: Metadata = {
  title: "Runway Sight Picture",
  description,
  openGraph: {
    title: "Runway Sight Picture | winslow.aero",
    description,
    url: "/tools/runway-sight-picture",
    ...sharedOpenGraph,
  },
  twitter: {
    title: "Runway Sight Picture | winslow.aero",
    description,
    ...sharedTwitter,
  },
};

// The embed fills the viewport below the header. data-hide-footer removes the
// site footer on this page (see globals.css).
export default function RunwaySightPicture() {
  return (
    <main data-hide-footer className="h-[calc(100dvh-var(--header-height))]">
      <iframe
        src="https://runway-sight-picture.netlify.app/"
        title="Runway Sight Picture"
        className="block h-full w-full border-0"
        allow="fullscreen"
      />
    </main>
  );
}
