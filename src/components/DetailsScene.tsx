// import { useEffect, useState } from "react";
// import palaceImg from "@/assets/palace-couple.jpg";

// export const DetailsScene = () => {
//   const [imgReady, setImgReady] = useState(false);

//   useEffect(() => {
//     const img = new Image();
//     img.onload = () => setImgReady(true);
//     img.onerror = () => setImgReady(true);
//     img.src = palaceImg;
//   }, []);

//   return (
//     <div className="relative w-full h-full overflow-hidden"
//       style={{ background: "oklch(0.96 0.02 70)" }}>
//       {/* Palace illustration */}
//       <img
//         src={palaceImg}
//         alt="Bride and groom palace illustration"
//         className="absolute inset-0 w-full h-full object-cover"
//         style={{
//           animation: imgReady ? "kenBurns 18s ease-out both" : undefined,
//           opacity: imgReady ? 1 : 0,
//           transition: "opacity 700ms ease-out",
//         }}
//       />

//       {/* warm vignette so text reads */}
//       <div className="absolute inset-0" style={{
//         background: "linear-gradient(180deg, oklch(0.96 0.02 70 / 0.55) 0%, oklch(0.96 0.02 70 / 0.1) 30%, oklch(0.96 0.02 70 / 0.15) 60%, oklch(0.94 0.04 60 / 0.85) 100%)",
//         opacity: imgReady ? 1 : 0,
//         transition: "opacity 700ms ease-out",
//       }} />

//       {/* Content */}
//       <div className="relative z-10 h-full flex flex-col items-center justify-between py-8 px-6 text-center"
//         style={{ opacity: imgReady ? 1 : 0, transition: "opacity 500ms ease-out" }}>
//         {/* TOP — invitation */}
//         <div style={{ animation: "softRise 1.2s ease-out 0.2s both" }}>
//           <p className="font-sans text-[10px] tracking-[0.6em] mb-2" style={{ color: "var(--maroon)" }}>
//             ✦ TOGETHER FOREVER ✦
//           </p>
//           <p className="font-serif italic text-lg md:text-xl" style={{ color: "oklch(0.35 0.1 25)" }}>
//             with hearts full of gratitude
//           </p>
//         </div>

//         {/* CENTER — names */}
//         <div className="flex flex-col items-center" style={{ animation: "softRise 1.4s ease-out 1s both" }}>
//           <h1 className="font-display text-7xl md:text-9xl leading-none"
//             style={{
//               color: "var(--maroon)",
//               textShadow: "0 2px 18px oklch(1 0 0 / 0.7)",
//             }}>
//             Jatinder
//           </h1>
//           <div className="flex items-center gap-4 my-2" style={{ animation: "softRise 1s ease-out 1.6s both" }}>
//             <span className="h-px w-16" style={{ background: "var(--gold-deep)" }} />
//             <span className="font-display text-4xl" style={{ color: "var(--gold-deep)" }}>&amp;</span>
//             <span className="h-px w-16" style={{ background: "var(--gold-deep)" }} />
//           </div>
//           <h1 className="font-display text-7xl md:text-9xl leading-none"
//             style={{
//               color: "var(--maroon)",
//               textShadow: "0 2px 18px oklch(1 0 0 / 0.7)",
//               animation: "softRise 1.4s ease-out 2s both",
//             }}>
//             Mona
//           </h1>

//           <p className="font-sans text-[11px] tracking-[0.5em] mt-6"
//             style={{ color: "var(--maroon)", animation: "softRise 1s ease-out 2.6s both" }}>
//             25<sup>TH</sup> WEDDING ANNIVERSARY
//           </p>
//         </div>

//         {/* BOTTOM — date / venue / time */}
//         <div className="w-full max-w-md" style={{ animation: "softRise 1.2s ease-out 3.2s both" }}>
//           {/* Date pill */}
//           <div className="flex items-center justify-center gap-5 mb-4">
//             <div className="text-center">
//               <p className="font-sans text-[9px] tracking-[0.4em]" style={{ color: "var(--maroon)" }}>SUNDAY</p>
//               <p className="font-serif text-3xl leading-none mt-1" style={{ color: "var(--maroon)" }}>24</p>
//             </div>
//             <div className="h-12 w-px" style={{ background: "var(--gold-deep)" }} />
//             <div className="text-center">
//               <p className="font-display text-4xl leading-none" style={{ color: "var(--maroon)" }}>May</p>
//               <p className="font-sans text-[10px] tracking-[0.3em] mt-1" style={{ color: "var(--maroon)" }}>2026</p>
//             </div>
//             <div className="h-12 w-px" style={{ background: "var(--gold-deep)" }} />
//             <div className="text-center">
//               <p className="font-sans text-[9px] tracking-[0.4em]" style={{ color: "var(--maroon)" }}>EVENING</p>
//               <p className="font-serif text-3xl leading-none mt-1" style={{ color: "var(--maroon)" }}>8 PM</p>
//             </div>
//           </div>

//           <div className="flex items-center justify-center gap-3 my-3">
//             <span className="h-px flex-1 max-w-[60px]" style={{ background: "var(--gold-deep)", opacity: 0.6 }} />
//             <span style={{ color: "var(--gold-deep)" }}>✦</span>
//             <span className="h-px flex-1 max-w-[60px]" style={{ background: "var(--gold-deep)", opacity: 0.6 }} />
//           </div>

//           <p className="font-sans text-[10px] tracking-[0.4em]" style={{ color: "var(--maroon)" }}>VENUE</p>
//           <p className="font-serif text-xl md:text-2xl mt-1 leading-tight" style={{ color: "var(--maroon)" }}>
//             Amour — The Grand Ballroom
//           </p>
//           <p className="font-serif italic text-base mt-1" style={{ color: "oklch(0.4 0.1 25)" }}>
//             Zirakpur
//           </p>

//           <p className="font-display text-3xl mt-6" style={{ color: "var(--gold-deep)", animation: "softRise 1s ease-out 4.2s both" }}>
//             with love &amp; blessings
//           </p>
//         </div>
//       </div>

//       <style>{`
//         @keyframes kenBurns {
//           0% { transform: scale(1.15) translateY(0); }
//           100% { transform: scale(1.05) translateY(-2%); }
//         }
//         @keyframes softRise {
//           from { opacity: 0; transform: translateY(24px); filter: blur(6px); }
//           to { opacity: 1; transform: translateY(0); filter: blur(0); }
//         }
//       `}</style>
//     </div>
//   );
// };


// import { useEffect, useRef, useState } from "react";
// import palaceImg from "@/assets/palace-couple.jpg";

// export const DetailsScene = () => {
//   const [imgReady, setImgReady] = useState(false);
//   const canvasRef = useRef<HTMLCanvasElement>(null);
//   const animFrameRef = useRef<number>(0);

//   useEffect(() => {
//     const img = new Image();
//     img.onload = () => setImgReady(true);
//     img.onerror = () => setImgReady(true);
//     img.src = palaceImg;
//   }, []);

//   // Rose petal canvas animation
//   useEffect(() => {
//     if (!imgReady) return;
//     const canvas = canvasRef.current;
//     if (!canvas) return;
//     const ctx = canvas.getContext("2d");
//     if (!ctx) return;

//     const PETAL_COLORS = [
//       "rgba(210,60,80,0.80)",
//       "rgba(230,80,100,0.72)",
//       "rgba(255,120,140,0.68)",
//       "rgba(245,90,115,0.76)",
//       "rgba(190,35,60,0.62)",
//       "rgba(255,150,168,0.58)",
//       "rgba(220,55,75,0.70)",
//     ];

//     type Petal = {
//       x: number;
//       y: number;
//       size: number;
//       speedY: number;
//       speedX: number;
//       rot: number;
//       rotSpeed: number;
//       sway: number;
//       swaySpeed: number;
//       swayAmp: number;
//       color: string;
//       opacity: number;
//     };

//     const makePetal = (fromTop = true): Petal => ({
//       x: Math.random() * canvas.width,
//       y: fromTop ? -20 - Math.random() * 100 : Math.random() * canvas.height,
//       size: 5 + Math.random() * 10,
//       speedY: 0.7 + Math.random() * 1.3,
//       speedX: -0.5 + Math.random() * 1.0,
//       rot: Math.random() * Math.PI * 2,
//       rotSpeed: (Math.random() - 0.5) * 0.055,
//       sway: Math.random() * Math.PI * 2,
//       swaySpeed: 0.01 + Math.random() * 0.018,
//       swayAmp: 0.5 + Math.random() * 1.3,
//       color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
//       opacity: 0.55 + Math.random() * 0.45,
//     });

//     const resize = () => {
//       const parent = canvas.parentElement;
//       if (!parent) return;
//       canvas.width = parent.offsetWidth;
//       canvas.height = parent.offsetHeight;
//     };
//     resize();
//     window.addEventListener("resize", resize);

//     let petals: Petal[] = Array.from({ length: 45 }, () => makePetal(false));

//     const drawPetal = (p: Petal) => {
//       ctx.save();
//       ctx.translate(p.x, p.y);
//       ctx.rotate(p.rot);
//       ctx.globalAlpha = p.opacity;
//       ctx.fillStyle = p.color;
//       // realistic teardrop petal using bezier curves
//       ctx.beginPath();
//       ctx.moveTo(0, -p.size);
//       ctx.bezierCurveTo(
//         p.size * 0.6,  -p.size * 0.5,
//         p.size * 0.7,   p.size * 0.4,
//         0,              p.size
//       );
//       ctx.bezierCurveTo(
//         -p.size * 0.7,  p.size * 0.4,
//         -p.size * 0.6, -p.size * 0.5,
//         0,             -p.size
//       );
//       ctx.closePath();
//       ctx.fill();
//       // subtle center vein
//       ctx.strokeStyle = "rgba(160,20,40,0.15)";
//       ctx.lineWidth = 0.6;
//       ctx.beginPath();
//       ctx.moveTo(0, -p.size * 0.75);
//       ctx.lineTo(0,  p.size * 0.75);
//       ctx.stroke();
//       ctx.restore();
//     };

//     const animate = () => {
//       ctx.clearRect(0, 0, canvas.width, canvas.height);
//       for (const p of petals) {
//         p.sway += p.swaySpeed;
//         p.x += p.speedX + Math.sin(p.sway) * p.swayAmp;
//         p.y += p.speedY;
//         p.rot += p.rotSpeed;
//         if (p.y > canvas.height + 20) {
//           Object.assign(p, makePetal(true));
//         }
//         drawPetal(p);
//       }
//       if (petals.length < 65 && Math.random() < 0.05) {
//         petals.push(makePetal(true));
//       }
//       animFrameRef.current = requestAnimationFrame(animate);
//     };

//     animate();

//     return () => {
//       window.removeEventListener("resize", resize);
//       cancelAnimationFrame(animFrameRef.current);
//     };
//   }, [imgReady]);

//   return (
//     <div
//       className="relative w-full h-full overflow-hidden"
//       style={{ background: "oklch(0.96 0.02 70)" }}
//     >
//       {/* Palace illustration */}
//       <img
//         src={palaceImg}
//         alt="Bride and groom palace illustration"
//         className="absolute inset-0 w-full h-full object-cover"
//         style={{
//           animation: imgReady ? "kenBurns 18s ease-out both" : undefined,
//           opacity: imgReady ? 1 : 0,
//           transition: "opacity 700ms ease-out",
//         }}
//       />

//       {/* warm vignette so text reads */}
//       <div
//         className="absolute inset-0"
//         style={{
//           background:
//             "linear-gradient(180deg, oklch(0.96 0.02 70 / 0.55) 0%, oklch(0.96 0.02 70 / 0.1) 30%, oklch(0.96 0.02 70 / 0.15) 60%, oklch(0.94 0.04 60 / 0.85) 100%)",
//           opacity: imgReady ? 1 : 0,
//           transition: "opacity 700ms ease-out",
//         }}
//       />

//       {/* Rose petal canvas */}
//       <canvas
//         ref={canvasRef}
//         className="absolute inset-0 pointer-events-none"
//         style={{ zIndex: 4 }}
//       />

//       {/* Content */}
//       <div
//         className="relative z-10 h-full flex flex-col items-center justify-between py-8 px-6 text-center"
//         style={{
//           opacity: imgReady ? 1 : 0,
//           transition: "opacity 500ms ease-out",
//         }}
//       >
//         {/* TOP — invitation */}
//         <div style={{ animation: "softRise 1.2s ease-out 0.2s both" }}>
//           <p
//             className="font-sans text-[10px] tracking-[0.6em] mb-2"
//             style={{ color: "var(--maroon)" }}
//           >
//             ✦ 25TH WEDDING ANNIVERSARY ✦
//           </p>
//           <p
//             className="font-serif italic text-lg md:text-xl"
//             style={{ color: "oklch(0.35 0.1 25)" }}
//           >
//             with hearts full of gratitude
//           </p>
//         </div>

        

//         {/* CENTER — names shifted up via negative marginBottom on wrapper */}
//         <div
//           className="flex flex-col items-center"
//           style={{
//             animation: "softRise 1.4s ease-out 1s both",
//             marginBottom: "4rem", // pulls names up relative to bottom section
//           }}
//         >
//           <h1
//             className="font-display text-7xl md:text-9xl leading-none"
//             style={{
//               color: "var(--maroon)",
//               textShadow: "0 2px 18px oklch(1 0 0 / 0.7)",
//             }}
//           >
//             Jatinder
//           </h1>

//           <div
//             className="flex items-center gap-4 my-2"
//             style={{ animation: "softRise 1s ease-out 1.6s both" }}
//           >
//             <span
//               className="h-px w-16"
//               style={{ background: "var(--gold-deep)" }}
//             />
//             <span
//               className="font-display text-4xl"
//               style={{ color: "var(--gold-deep)" }}
//             >
//               &amp;
//             </span>
//             <span
//               className="h-px w-16"
//               style={{ background: "var(--gold-deep)" }}
//             />
//           </div>

//           <h1
//             className="font-display text-7xl md:text-9xl leading-none"
//             style={{
//               color: "var(--maroon)",
//               textShadow: "0 2px 18px oklch(1 0 0 / 0.7)",
//               animation: "softRise 1.4s ease-out 2s both",
//             }}
//           >
//             Mona
//           </h1>

//         {/* <p
//   className="font-sans text-[11px] tracking-[0.5em] mt-6"
//   style={{
//     color: "var(--maroon)",
//     animation: "softRise 1s ease-out 2.6s both",
//     textShadow: `
//       0 0 8px oklch(1 0 0 / 0.9),
//       0 0 16px oklch(1 0 0 / 0.7),
//       0 0 28px oklch(1 0 0 / 0.5)
//     `,
//     fontWeight: 900,
//   }}
// >
//   25<sup>TH</sup> WEDDING ANNIVERSARY
// </p> */}
//         </div>

//         {/* BOTTOM — date / venue / time / blessings */}
//         <div
//           className="w-full max-w-md"
//           style={{ animation: "softRise 1.2s ease-out 3.2s both" }}
//         >
//           {/* Date pill */}
//           <div className="flex items-center justify-center gap-5 mb-4">
//             <div className="text-center">
//               <p
//                 className="font-sans text-[9px] tracking-[0.4em]"
//                 style={{ color: "var(--maroon)" }}
//               >
//                 SUNDAY
//               </p>
//               <p
//                 className="font-serif text-3xl leading-none mt-1"
//                 style={{ color: "var(--maroon)" }}
//               >
//                 24
//               </p>
//             </div>
//             <div
//               className="h-12 w-px"
//               style={{ background: "var(--gold-deep)" }}
//             />
//             <div className="text-center">
//               <p
//                 className="font-display text-4xl leading-none"
//                 style={{ color: "var(--maroon)" }}
//               >
//                 May
//               </p>
//               <p
//                 className="font-sans text-[10px] tracking-[0.3em] mt-1"
//                 style={{ color: "var(--maroon)" }}
//               >
//                 2026
//               </p>
//             </div>
//             <div
//               className="h-12 w-px"
//               style={{ background: "var(--gold-deep)" }}
//             />
//             <div className="text-center">
//               <p
//                 className="font-sans text-[9px] tracking-[0.4em]"
//                 style={{ color: "var(--maroon)" }}
//               >
//                 EVENING
//               </p>
//               <p
//                 className="font-serif text-3xl leading-none mt-1"
//                 style={{ color: "var(--maroon)" }}
//               >
//                 8 PM
//               </p>
//             </div>
//           </div>

//           <div className="flex items-center justify-center gap-3 my-3">
//             <span
//               className="h-px flex-1 max-w-[60px]"
//               style={{ background: "var(--gold-deep)", opacity: 0.6 }}
//             />
//             <span style={{ color: "var(--gold-deep)" }}>✦</span>
//             <span
//               className="h-px flex-1 max-w-[60px]"
//               style={{ background: "var(--gold-deep)", opacity: 0.6 }}
//             />
//           </div>

//           <p
//             className="font-sans text-[10px] tracking-[0.4em]"
//             style={{ color: "var(--maroon)" }}
//           >
//             VENUE
//           </p>
//           <p
//             className="font-serif text-xl md:text-2xl mt-1 leading-tight"
//             style={{ color: "var(--maroon)" }}
//           >
//             Amour — The Grand Ballroom
//           </p>
//           <p
//             className="font-serif italic text-base mt-1"
//             style={{ color: "oklch(0.4 0.1 25)" }}
//           >
//             Zirakpur
//           </p>

//           {/* Blessings line */}
//           <div
//             style={{ animation: "softRise 1s ease-out 4s both" }}
//             className="mt-5"
//           >
//             <p
//               className="font-serif italic text-sm md:text-base"
//               style={{
//                 color: "oklch(0.38 0.10 28)",
//                 lineHeight: 1.8,
//               }}
//             >
//               With love and blessings of
//             </p>
//             <p
//               className="font-serif text-xs md:text-sm mt-1"
//               style={{
//                 color: "var(--maroon)",
//                 letterSpacing: "0.02em",
//                 lineHeight: 1.8,
//                 whiteSpace: "nowrap",
//               }}
//             >
//               Late Sh. Satish Verma &nbsp;·&nbsp; Smt. Usha Verma &nbsp;·&nbsp; Late Smt. Shakuntala Tuteja
//             </p>
//           </div>

//           <p
//             className="font-display text-3xl mt-5"
//             style={{
//               color: "var(--gold-deep)",
//               animation: "softRise 1s ease-out 4.8s both",
//             }}
//           >
//             with love &amp; blessings
//           </p>
//         </div>

        
//       </div>

//       <style>{`
//         @keyframes kenBurns {
//           0%   { transform: scale(1.15) translateY(0);    }
//           100% { transform: scale(1.05) translateY(-2%);  }
//         }
//         @keyframes softRise {
//           from { opacity: 0; transform: translateY(24px); filter: blur(6px); }
//           to   { opacity: 1; transform: translateY(0);    filter: blur(0);   }
//         }
//       `}</style>
//     </div>
//   );
// };


import { useEffect, useRef, useState } from "react";
import palaceImg from "@/assets/palace-couple.jpg";

export const DetailsScene = () => {
  const [imgReady, setImgReady] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animFrameRef = useRef<number>(0);

  useEffect(() => {
    const img = new Image();
    img.onload = () => setImgReady(true);
    img.onerror = () => setImgReady(true);
    img.src = palaceImg;
  }, []);

  // Rose petal canvas animation
  useEffect(() => {
    if (!imgReady) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const PETAL_COLORS = [
      "rgba(210,60,80,0.80)",
      "rgba(230,80,100,0.72)",
      "rgba(255,120,140,0.68)",
      "rgba(245,90,115,0.76)",
      "rgba(190,35,60,0.62)",
      "rgba(255,150,168,0.58)",
      "rgba(220,55,75,0.70)",
    ];

    type Petal = {
      x: number;
      y: number;
      size: number;
      speedY: number;
      speedX: number;
      rot: number;
      rotSpeed: number;
      sway: number;
      swaySpeed: number;
      swayAmp: number;
      color: string;
      opacity: number;
    };

    const makePetal = (fromTop = true): Petal => ({
      x: Math.random() * canvas.width,
      y: fromTop ? -20 - Math.random() * 100 : Math.random() * canvas.height,
      size: 5 + Math.random() * 10,
      speedY: 0.7 + Math.random() * 1.3,
      speedX: -0.5 + Math.random() * 1.0,
      rot: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.055,
      sway: Math.random() * Math.PI * 2,
      swaySpeed: 0.01 + Math.random() * 0.018,
      swayAmp: 0.5 + Math.random() * 1.3,
      color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
      opacity: 0.55 + Math.random() * 0.45,
    });

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      canvas.width = parent.offsetWidth;
      canvas.height = parent.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    let petals: Petal[] = Array.from({ length: 45 }, () => makePetal(false));

    const drawPetal = (p: Petal) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = p.opacity;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.moveTo(0, -p.size);
      ctx.bezierCurveTo(
        p.size * 0.6,  -p.size * 0.5,
        p.size * 0.7,   p.size * 0.4,
        0,              p.size
      );
      ctx.bezierCurveTo(
        -p.size * 0.7,  p.size * 0.4,
        -p.size * 0.6, -p.size * 0.5,
        0,             -p.size
      );
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "rgba(160,20,40,0.15)";
      ctx.lineWidth = 0.6;
      ctx.beginPath();
      ctx.moveTo(0, -p.size * 0.75);
      ctx.lineTo(0,  p.size * 0.75);
      ctx.stroke();
      ctx.restore();
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of petals) {
        p.sway += p.swaySpeed;
        p.x += p.speedX + Math.sin(p.sway) * p.swayAmp;
        p.y += p.speedY;
        p.rot += p.rotSpeed;
        if (p.y > canvas.height + 20) {
          Object.assign(p, makePetal(true));
        }
        drawPetal(p);
      }
      if (petals.length < 65 && Math.random() < 0.05) {
        petals.push(makePetal(true));
      }
      animFrameRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animFrameRef.current);
    };
  }, [imgReady]);

  return (
    <div
      className="relative w-full h-full overflow-hidden"
      style={{ background: "oklch(0.96 0.02 70)" }}
    >
      {/* Palace illustration */}
      <img
        src={palaceImg}
        alt="Bride and groom palace illustration"
        className="absolute inset-0 w-full h-full object-cover"
        style={{
          animation: imgReady ? "kenBurns 18s ease-out both" : undefined,
          opacity: imgReady ? 1 : 0,
          transition: "opacity 700ms ease-out",
        }}
      />

      {/* warm vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, oklch(0.96 0.02 70 / 0.55) 0%, oklch(0.96 0.02 70 / 0.1) 30%, oklch(0.96 0.02 70 / 0.15) 60%, oklch(0.94 0.04 60 / 0.85) 100%)",
          opacity: imgReady ? 1 : 0,
          transition: "opacity 700ms ease-out",
        }}
      />

      {/* Rose petal canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none"
        style={{ zIndex: 4 }}
      />

      {/* ── TOP BLOCK: fixed at top ── */}
      <div
        className="absolute top-0 left-0 right-0 flex flex-col items-center pt-8 px-6 text-center z-10"
        style={{
          opacity: imgReady ? 1 : 0,
          transition: "opacity 500ms ease-out",
        }}
      >
        {/* Invitation line */}
        <div style={{ animation: "softRise 1.2s ease-out 0.2s both" }}>
          <p
            className="font-sans text-[10px] tracking-[0.6em] mb-2"
            style={{ color: "var(--maroon)" }}
          >
            ✦ 25TH WEDDING ANNIVERSARY ✦
          </p>
          <p
            className="font-serif italic text-lg md:text-xl"
            style={{ color: "oklch(0.35 0.1 25)" }}
          >
            with hearts full of gratitude
          </p>
        </div>

        {/* Names */}
        <div
          className="flex flex-col items-center mt-2"
          style={{ animation: "softRise 1.4s ease-out 1s both" }}
        >
          <h1
            className="font-display leading-none flex items-center gap-3"
            style={{
              color: "var(--maroon)",
              textShadow: "0 2px 18px oklch(1 0 0 / 0.7)",
              fontSize: "clamp(2.0rem, 8vw, 4rem)",
            }}
          >
            Jatinder
            <span style={{ color: "var(--gold-deep)", fontSize: "0.65em" }}>
              &amp;
            </span>
            Mona
          </h1>
        </div>

        {/* Date / Time — right below names */}
        <div
          className="flex items-center justify-center gap-5 mt-4"
          style={{ animation: "softRise 1.2s ease-out 1.8s both" }}
        >
          <div className="text-center">
            <p
              className="font-sans text-[9px] tracking-[0.4em]"
              style={{ color: "var(--maroon)" }}
            >
              SUNDAY
            </p>
            <p
              className="font-serif text-3xl leading-none mt-1"
              style={{ color: "var(--maroon)" }}
            >
              24
            </p>
          </div>
          <div
            className="h-12 w-px"
            style={{ background: "var(--gold-deep)" }}
          />
          <div className="text-center">
            <p
              className="font-display text-4xl leading-none"
              style={{ color: "var(--maroon)" }}
            >
              May
            </p>
            <p
              className="font-sans text-[10px] tracking-[0.3em] mt-1"
              style={{ color: "var(--maroon)" }}
            >
              2026
            </p>
          </div>
          <div
            className="h-12 w-px"
            style={{ background: "var(--gold-deep)" }}
          />
          <div className="text-center">
            <p
              className="font-sans text-[9px] tracking-[0.4em]"
              style={{ color: "var(--maroon)" }}
            >
              EVENING
            </p>
            <p
              className="font-serif text-3xl leading-none mt-1"
              style={{ color: "var(--maroon)" }}
            >
              8 PM
            </p>
          </div>
        </div>
      </div>

      {/* ── BOTTOM BLOCK: fixed at bottom ── */}
      <div
        className="absolute bottom-0 left-0 right-0 flex flex-col items-center pb-8 px-6 text-center z-10"
        style={{
          opacity: imgReady ? 1 : 0,
          transition: "opacity 500ms ease-out",
        }}
      >
        <div
          className="w-full max-w-md"
          style={{ animation: "softRise 1.2s ease-out 3.2s both" }}
        >
          <div className="flex items-center justify-center gap-3 mb-3">
            <span
              className="h-px flex-1 max-w-[60px]"
              style={{ background: "var(--gold-deep)", opacity: 0.6 }}
            />
            <span style={{ color: "var(--gold-deep)" }}>✦</span>
            <span
              className="h-px flex-1 max-w-[60px]"
              style={{ background: "var(--gold-deep)", opacity: 0.6 }}
            />
          </div>

          <p
            className="font-sans text-[10px] tracking-[0.4em]"
            style={{ color: "var(--maroon)" }}
          >
            VENUE
          </p>
          <p
            className="font-serif text-xl md:text-2xl mt-1 leading-tight"
            style={{ color: "var(--maroon)" }}
          >
            Amour — The Grand Ballroom
          </p>
          <p
            className="font-serif italic text-base mt-1"
            style={{ color: "oklch(0.4 0.1 25)" }}
          >
            Zirakpur
          </p>

          {/* Blessings */}
          <div
            style={{ animation: "softRise 1s ease-out 4s both" }}
            className="mt-4"
          >
            {/* <p
              className="font-serif italic text-sm md:text-base"
              style={{ color: "oklch(0.38 0.10 28)", lineHeight: 1.8 }}
            >
              With love and blessings of
            </p> */}
            {/* <p
              className="font-serif text-xs md:text-sm mt-1"
              style={{
                color: "var(--maroon)",
                letterSpacing: "0.02em",
                lineHeight: 1.8,
                whiteSpace: "nowrap",
              }}
            >
              Late Sh. Satish Verma &nbsp;·&nbsp; Smt. Usha Verma &nbsp;·&nbsp; Late Smt. Shakuntala Tuteja
            </p> */}
          </div>

          <p
            className="font-display text-3xl mt-4"
            style={{
              color: "var(--gold-deep)",
              animation: "softRise 1s ease-out 4.8s both",
            }}
          >
            With love &amp; blessings
          </p>
          <p
              className="font-serif text-xs md:text-sm mt-1"
              style={{
                color: "var(--maroon)",
                letterSpacing: "0.02em",
                lineHeight: 1.8,
                whiteSpace: "nowrap",
              }}
            >
              Late Sh. Satish Verma &nbsp;·&nbsp; Smt. Usha Verma &nbsp;·&nbsp; Late Smt. Shakuntala Tuteja
            </p>
        </div>
      </div>

      <style>{`
        @keyframes kenBurns {
          0%   { transform: scale(1.15) translateY(0);    }
          100% { transform: scale(1.05) translateY(-2%);  }
        }
        @keyframes softRise {
          from { opacity: 0; transform: translateY(24px); filter: blur(6px); }
          to   { opacity: 1; transform: translateY(0);    filter: blur(0);   }
        }
      `}</style>
    </div>
  );
};