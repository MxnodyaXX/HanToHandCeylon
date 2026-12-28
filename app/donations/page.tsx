import type { Metadata } from "next";
import { DonationsPage } from "@/components/pages/DonationsPage";

export const metadata: Metadata = {
  title: "Donations",
  description: "Donate to Hand to Hand Ceylon — choose a cause, see where your money goes, and give by bank transfer, goods or CSR.",
};

export default function Page() {
  return <DonationsPage />;
}
