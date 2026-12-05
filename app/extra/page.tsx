import type { Metadata } from "next";
import { ExtraClient } from "@/components/extra-client";

export const metadata: Metadata = {
  title: "Extra",
  description:
    "Bank Try Out dan Drill soal ekstra SKD CPNS lengkap dengan filter seri, kategori, topik, dan pencarian.",
};

export const dynamic = "force-static";

export default function ExtraPage() {
  return <ExtraClient />;
}
