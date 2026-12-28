import type { Metadata } from "next";
import { AboutPage } from "@/components/pages/AboutPage";

export const metadata: Metadata = {
  title: "About Us",
  description: "Meet Hand to Hand Ceylon — our story, our values and the people who carry kindness to families across Sri Lanka.",
};

export default function Page() {
  return <AboutPage />;
}
