import type { Metadata } from "next";
import { ProjectsPage } from "@/components/pages/ProjectsPage";

export const metadata: Metadata = {
  title: "Projects",
  description: "Education, food relief, healthcare and disaster relief projects run by Hand to Hand Ceylon across 25 districts.",
};

export default function Page() {
  return <ProjectsPage />;
}
