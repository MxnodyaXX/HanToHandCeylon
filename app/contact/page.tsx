import type { Metadata } from "next";
import { ContactPage } from "@/components/pages/ContactPage";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with Hand to Hand Ceylon to volunteer, partner with us or ask about a donation.",
};

export default function Page() {
  return <ContactPage />;
}
