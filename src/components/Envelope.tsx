import { useState } from "react";

interface EnvelopeProps {
  onOpen: () => void;
}

export const Envelope = ({ onOpen }: EnvelopeProps) => {
  const [opened, setOpened] = useState(false);

  const handleClick = () => {
    if (opened) return;
    setOpened(true);
    setTimeout(onOpen, 1800);
  };

  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden"
      style={{ background: "radial-gradient(ellipse at center, oklch(0.92 0.025 70), oklch(0.82 0.04 60))" }}>
      {/* ambient floating petals */}
      {Array.from({ length: 14 }).map((_, i) => (
        <span
          key={i}
          className="absolute rounded-full opacity-60"
          style={{
            width: `${6 + (i % 4) * 3}px`,
            height: `${6 + (i % 4) * 3}px`,
            background: "var(--blush)",
            left: `${(i * 73) % 100}%`,
            top: `${(i * 37) % 100}%`,
            animation: `petalFloat ${8 + (i % 5)}s ease-in-out ${i * 0.4}s infinite`,
            filter: "blur(1px)",
          }}
        />
      ))}

      <div
        className="relative cursor-pointer"
        style={{
          width: "min(86vw, 420px)",
          aspectRatio: "1 / 1.35",
          perspective: "1600px",
        }}
        onClick={handleClick}
      >
        {/* Envelope body */}
        <div
          className="absolute inset-0 rounded-sm"
          style={{
            background: "linear-gradient(160deg, oklch(0.96 0.02 75), oklch(0.88 0.035 60))",
            boxShadow: "var(--shadow-envelope), inset 0 0 60px oklch(0.78 0.04 50 / 0.3)",
          }}
        >
          {/* embossed botanical pattern */}
          <svg viewBox="0 0 400 540" className="absolute inset-0 w-full h-full opacity-40">
            <defs>
              <filter id="emboss">
                <feGaussianBlur stdDeviation="0.8" />
              </filter>
            </defs>
            <g stroke="oklch(0.75 0.04 50)" strokeWidth="1.2" fill="none" filter="url(#emboss)">
              <path d="M50 280 Q 100 200, 80 120 T 130 40" />
              <path d="M80 290 Q 130 220, 110 140 T 170 60" />
              <path d="M350 280 Q 300 200, 320 120 T 270 40" />
              <path d="M320 290 Q 270 220, 290 140 T 230 60" />
              <path d="M180 320 Q 200 240, 200 180" />
              <path d="M220 320 Q 200 240, 200 180" />
              {Array.from({ length: 18 }).map((_, i) => (
                <circle key={i} cx={60 + (i * 17) % 280} cy={50 + ((i * 31) % 220)} r={3 + (i % 3)} />
              ))}
              {Array.from({ length: 12 }).map((_, i) => (
                <path key={`l-${i}`} d={`M${70 + i * 25} ${100 + (i % 4) * 30} q 8 -10 16 0 q -8 10 -16 0 z`} />
              ))}
            </g>
          </svg>

          {/* Inscribed text */}
          <div className="absolute left-0 right-0 bottom-[18%] text-center px-8"
            style={{ color: "oklch(0.55 0.06 40 / 0.7)" }}>
            <p className="font-serif italic text-xl leading-relaxed tracking-wide">
              You are invited<br/>to celebrate our journey
            </p>
            <p className="font-sans text-xs tracking-[0.4em] mt-3" style={{ color: "oklch(0.5 0.08 30 / 0.7)" }}>
              24 · 05 · 2026
            </p>
          </div>

          {/* Bottom flap */}
          <div
            className="absolute left-0 right-0 bottom-0 h-[55%]"
            style={{
              background: "linear-gradient(180deg, oklch(0.93 0.025 70), oklch(0.86 0.04 60))",
              clipPath: "polygon(0 40%, 50% 0, 100% 40%, 100% 100%, 0 100%)",
            }}
          />
          {/* Side flaps */}
          <div className="absolute inset-y-0 left-0 w-1/2"
            style={{
              background: "linear-gradient(90deg, oklch(0.9 0.03 65), oklch(0.94 0.025 70))",
              clipPath: "polygon(0 0, 100% 50%, 0 100%)",
              opacity: 0.7,
            }} />
          <div className="absolute inset-y-0 right-0 w-1/2"
            style={{
              background: "linear-gradient(270deg, oklch(0.9 0.03 65), oklch(0.94 0.025 70))",
              clipPath: "polygon(100% 0, 0 50%, 100% 100%)",
              opacity: 0.7,
            }} />
        </div>

        {/* Top flap (the one that opens) */}
        <div
          className="absolute left-0 right-0 top-0 h-[55%] origin-top transition-transform duration-[1600ms]"
          style={{
            background: "linear-gradient(180deg, oklch(0.96 0.02 75), oklch(0.86 0.04 60))",
            clipPath: "polygon(0 0, 100% 0, 50% 100%)",
            transform: opened ? "rotateX(-180deg)" : "rotateX(0deg)",
            transformStyle: "preserve-3d",
            transitionTimingFunction: "cubic-bezier(0.65, 0, 0.35, 1)",
            boxShadow: opened ? "none" : "0 4px 12px oklch(0.3 0.08 25 / 0.15)",
          }}
        >
          {/* Embossed back of flap */}
          <svg viewBox="0 0 400 300" className="absolute inset-0 w-full h-full opacity-50"
            style={{ transform: "rotateX(180deg)" }}>
            <g stroke="oklch(0.7 0.05 50)" strokeWidth="1.2" fill="none">
              <path d="M40 30 Q 120 80, 200 60 T 360 30" />
              <path d="M60 80 Q 140 130, 200 110 T 340 80" />
              {Array.from({ length: 24 }).map((_, i) => (
                <circle key={i} cx={40 + (i * 31) % 320} cy={20 + ((i * 17) % 140)} r={2 + (i % 2)} />
              ))}
            </g>
          </svg>
        </div>

        {/* Wax seal */}
        <div
          className="absolute left-1/2 top-1/2 rounded-full flex items-center justify-center pointer-events-none"
          style={{
            width: "32%",
            aspectRatio: "1",
            transform: opened
              ? "translate(-50%, -50%) scale(0.6) rotate(25deg)"
              : "translate(-50%, -50%) scale(1) rotate(0deg)",
            opacity: opened ? 0 : 1,
            background: "radial-gradient(circle at 32% 28%, oklch(0.92 0.12 25) 0%, oklch(0.72 0.2 22) 25%, oklch(0.5 0.18 22) 65%, oklch(0.32 0.14 22) 100%)",
            boxShadow: "0 12px 32px oklch(0.25 0.12 22 / 0.55), 0 4px 10px oklch(0.25 0.12 22 / 0.4), inset -8px -10px 20px oklch(0.25 0.12 22 / 0.55), inset 6px 8px 18px oklch(0.95 0.1 25 / 0.55)",
            transition: "all 1400ms cubic-bezier(0.65, 0, 0.35, 1)",
            zIndex: 5,
          }}
        >
          {/* glossy highlight */}
          <div className="absolute rounded-full pointer-events-none"
            style={{
              top: "8%", left: "15%", width: "55%", height: "35%",
              background: "radial-gradient(ellipse at center, oklch(1 0.04 25 / 0.85) 0%, oklch(1 0.04 25 / 0) 70%)",
              filter: "blur(2px)",
            }} />
          {/* secondary smaller highlight */}
          <div className="absolute rounded-full pointer-events-none"
            style={{
              bottom: "18%", right: "22%", width: "20%", height: "12%",
              background: "radial-gradient(ellipse at center, oklch(1 0.02 25 / 0.5) 0%, oklch(1 0.02 25 / 0) 70%)",
              filter: "blur(1.5px)",
            }} />
          {/* rim shine */}
          <div className="absolute inset-0 rounded-full pointer-events-none"
            style={{
              background: "conic-gradient(from 220deg, transparent 0%, oklch(1 0.04 25 / 0.35) 8%, transparent 18%, transparent 100%)",
              mixBlendMode: "screen",
            }} />
          <div className="absolute inset-[8%] rounded-full border-2"
            style={{ borderColor: "oklch(0.95 0.05 22 / 0.45)", borderStyle: "dashed" }} />
          <span className="font-display text-5xl select-none relative z-10"
            style={{ color: "oklch(0.97 0.04 25)", textShadow: "0 2px 4px oklch(0.25 0.12 22 / 0.7), 0 0 8px oklch(0.95 0.08 25 / 0.3)" }}>
            J&amp;M
          </span>
        </div>

      </div>

      <style>{`
        @keyframes petalFloat {
          0%, 100% { transform: translateY(0) translateX(0) rotate(0deg); opacity: 0.4; }
          50% { transform: translateY(-30px) translateX(15px) rotate(180deg); opacity: 0.8; }
        }
      `}</style>
    </div>
  );
};
