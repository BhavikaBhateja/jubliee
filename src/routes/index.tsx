import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Envelope } from "@/components/Envelope";
import { BirdsScene } from "@/components/BirdsScene";
import { DetailsScene } from "@/components/DetailsScene";
import birdsImg from "@/assets/birds-crayon.jpg";
import birdImg from "@/assets/bird-flying.png";
import palaceImg from "@/assets/palace-couple.jpg";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Jatinder & Mona — 25th Wedding Anniversary" },
      { name: "description", content: "You're invited to celebrate Jatinder & Mona's 25th wedding anniversary on 24 May 2026 at Amour — The Grand Ballroom, Zirakpur." },
    ],
    links: [
      { rel: "preload", as: "image", href: birdsImg },
      { rel: "preload", as: "image", href: birdImg },
      { rel: "preload", as: "image", href: palaceImg },
    ],
  }),
});

type Stage = "envelope" | "birds" | "details";

function Index() {
  const [stage, setStage] = useState<Stage>("envelope");

  // Preload all scene images on mount so transitions are instant
  useEffect(() => {
    [birdsImg, birdImg, palaceImg].forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  return (
    <main className="min-h-screen w-full flex items-center justify-center"
      style={{ background: "oklch(0.88 0.04 60)" }}>
      <div className="relative w-full max-w-[480px] mx-auto shadow-2xl overflow-hidden"
        style={{ height: "100vh", maxHeight: "900px", background: "var(--ivory)" }}>
        {stage === "envelope" && <Envelope onOpen={() => setStage("birds")} />}
        {stage === "birds" && <BirdsScene onContinue={() => setStage("details")} />}
        {stage === "details" && <DetailsScene />}
      </div>
    </main>
  );
}
