import { useEffect, useState } from "react";
import birdsImg from "@/assets/birds-crayon.jpg";
import birdImg from "@/assets/bird-flying.png";

interface BirdsSceneProps {
  onContinue: () => void;
}

export const BirdsScene = ({ onContinue }: BirdsSceneProps) => {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const loadImg = (src: string) =>
      new Promise<void>((resolve) => {
        const img = new Image();
        img.onload = () => resolve();
        img.onerror = () => resolve();
        img.src = src;
      });
    Promise.all([loadImg(birdsImg), loadImg(birdImg)]).then(() => {
      if (!cancelled) setReady(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div
      className="relative w-full h-full overflow-hidden flex items-center justify-center cursor-pointer"
      style={{
        backgroundImage: ready ? `url(${birdsImg})` : undefined,
        backgroundColor: "oklch(0.92 0.04 70)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        opacity: ready ? 1 : 0,
        transition: "opacity 600ms ease-out",
      }}
      onClick={ready ? onContinue : undefined}
    >
      {/* warm overlay */}
      <div className="absolute inset-0" style={{
        background: "linear-gradient(180deg, oklch(0.97 0.02 70 / 0.05), oklch(0.92 0.04 30 / 0.15))",
      }} />

      {/* flying bird across the scene */}
      {ready && Array.from({ length: 4 }).map((_, i) => {
        const size = 70 + (i % 3) * 30;
        return (
          <img
            key={i}
            src={birdImg}
            alt=""
            className="absolute pointer-events-none"
            style={{
              width: size,
              height: size,
              top: `${12 + i * 18}%`,
              left: "-20%",
              animation: `birdFly ${14 + i * 3}s linear ${i * 2.5}s infinite`,
              filter: "drop-shadow(0 4px 8px oklch(0.3 0.08 25 / 0.25))",
            }}
          />
        );
      })}

      {/* center poetic text */}
      {ready && (
        <div className="relative z-10 text-center px-8" style={{ animation: "riseIn 1.6s ease-out 0.4s both" }}>
          <p className="font-display text-6xl md:text-8xl mb-6" style={{
            color: "oklch(0.4 0.16 22)",
            textShadow: "0 2px 16px oklch(1 0 0 / 0.85)",
          }}>
            A love story
          </p>
          <p className="font-serif italic text-2xl md:text-3xl tracking-wide" style={{
            color: "oklch(0.35 0.12 25)",
            textShadow: "0 1px 8px oklch(1 0 0 / 0.7)",
          }}>
            twenty-five years in the making
          </p>
        </div>
      )}

      <style>{`
        @keyframes riseIn {
          from { opacity: 0; transform: translateY(30px); filter: blur(8px); }
          to { opacity: 1; transform: translateY(0); filter: blur(0); }
        }
        @keyframes birdFly {
          0% { transform: translate(0, 0) rotate(-4deg) scaleY(1); }
          15% { transform: translate(20vw, -30px) rotate(2deg) scaleY(0.92); }
          30% { transform: translate(40vw, 10px) rotate(-3deg) scaleY(1); }
          50% { transform: translate(60vw, -25px) rotate(3deg) scaleY(0.9); }
          70% { transform: translate(80vw, 5px) rotate(-2deg) scaleY(1); }
          100% { transform: translate(140vw, -20px) rotate(2deg) scaleY(0.95); }
        }
      `}</style>
    </div>
  );
};
