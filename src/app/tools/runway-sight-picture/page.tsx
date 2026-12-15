import type { Metadata } from "next";
import { sharedOpenGraph, sharedTwitter } from "../../site-metadata";

const description = "Visualize the sight picture to any runway.";

// Same image as the post at /posts/runway-sight-picture.
const shareImage = {
  url: "/blog/runway-sight-picture.jpg",
  width: 1600,
  height: 900,
};

export const metadata: Metadata = {
  title: "Runway Sight Picture",
  description,
  openGraph: {
    title: "Runway Sight Picture | winslow.aero",
    description,
    url: "/tools/runway-sight-picture",
    ...sharedOpenGraph,
    images: [shareImage],
  },
  twitter: {
    title: "Runway Sight Picture | winslow.aero",
    description,
    ...sharedTwitter,
    images: [shareImage.url],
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
