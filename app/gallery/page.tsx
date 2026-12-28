import type { Metadata } from "next";
import { GalleryPage } from "@/components/pages/GalleryPage";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Photos from Hand to Hand Ceylon's campaigns, volunteers and communities across Sri Lanka.",
};

export default function Page() {
  return <GalleryPage />;
}
