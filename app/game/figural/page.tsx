import type { Metadata } from "next";
import { FiguralGameClient } from "@/components/figural-game-client";

export const metadata: Metadata = {
  title: "Arena Figural — Game Penalaran Visual TIU",
  description:
    "Game penalaran figural tak terbatas (Analogi, Serial, dan Matriks 3×3) lengkap dengan Petunjuk dan Animasi Pembahasan setiap soal.",
};

export const dynamic = "force-static";

export default function FiguralGamePage() {
  return <FiguralGameClient />;
}
