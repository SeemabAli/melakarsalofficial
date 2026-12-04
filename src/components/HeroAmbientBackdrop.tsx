"use client";

import Image from "next/image";

/**
 * Meditative, seamlessly looping 2.5D atmospheric hero background:
 * - Soft-3D classical instruments (tabla pair, sitar, blurred bansuri & tanpura)
 *   in exact website colors (#0B4F6C, #00A693, #C5A059 Heritage Gold).
 * - Subtle 2% locked-camera parallax drift.
 * - Calm 4-beat (4.8s) tabla skin ripples, sitar string resonance waves,
 *   breathing golden mandala filigree, flowing sound-wave ribbons, and drifting light motes.
 * - Keeps the start 40% calm and clear for hero typography (auto-mirrors in Urdu RTL).
 */

const LIGHT_MOTES = [
  { x: "48%", y: "62%", size: 4, delay: "0s", dur: "6.4s" },
  { x: "53%", y: "44%", size: 3, delay: "1.2s", dur: "7.2s" },
  { x: "57%", y: "74%", size: 5, delay: "2.4s", dur: "6.8s" },
  { x: "61%", y: "28%", size: 3, delay: "0.6s", dur: "7.6s" },
  { x: "66%", y: "49%", size: 4, delay: "1.8s", dur: "6.0s" },
  { x: "70%", y: "83%", size: 3, delay: "3.0s", dur: "7.4s" },
  { x: "74%", y: "22%", size: 5, delay: "0.9s", dur: "6.6s" },
  { x: "79%", y: "39%", size: 3, delay: "2.1s", dur: "7.0s" },
  { x: "83%", y: "72%", size: 4, delay: "3.6s", dur: "6.2s" },
  { x: "88%", y: "26%", size: 3, delay: "1.5s", dur: "7.8s" },
  { x: "92%", y: "54%", size: 5, delay: "2.7s", dur: "6.5s" },
  { x: "95%", y: "41%", size: 3, delay: "0.3s", dur: "7.1s" },
  { x: "64%", y: "67%", size: 4, delay: "3.3s", dur: "6.9s" },
  { x: "77%", y: "58%", size: 3, delay: "1.1s", dur: "7.5s" },
  { x: "51%", y: "53%", size: 3, delay: "4.0s", dur: "6.7s" },
  { x: "85%", y: "47%", size: 4, delay: "2.9s", dur: "7.3s" },
];

export function HeroAmbientBackdrop() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-[#072f42] rtl:-scale-x-100"
    >
      {/* 1. Soft 3D Classical Instruments Artwork with 2% Meditative Camera Drift */}
      <div className="animate-hero-drift absolute inset-0 will-change-transform">
        <Image
          src="/images/hero/hero-classical-3d-bg.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-95"
        />

        {/* 2. Translucent Breathing Golden Mandala Overlay (Center-Right) */}
        <div className="animate-mandala-breathe absolute left-[52%] top-[10%] size-[46vw] max-h-[540px] max-w-[540px] min-h-[280px] min-w-[280px] mix-blend-screen">
          <svg
            viewBox="0 0 400 400"
            className="animate-mandala-spin size-full text-[#e8ca82]"
            fill="none"
            stroke="currentColor"
          >
            <circle cx="200" cy="200" r="184" strokeWidth="0.8" strokeOpacity="0.45" strokeDasharray="4 6" />
            <circle cx="200" cy="200" r="146" strokeWidth="0.9" strokeOpacity="0.5" />
            <circle cx="200" cy="200" r="102" strokeWidth="0.7" strokeOpacity="0.4" strokeDasharray="3 5" />
            <g strokeWidth="0.9" strokeOpacity="0.55">
              {[0, 30, 60, 90, 120, 150].map((deg) => (
                <ellipse
                  key={deg}
                  cx="200"
                  cy="200"
                  rx="170"
                  ry="46"
                  transform={`rotate(${deg} 200 200)`}
                />
              ))}
            </g>
            <g strokeWidth="0.8" strokeOpacity="0.45">
              {[0, 45, 90, 135].map((deg) => (
                <rect
                  key={deg}
                  x="128"
                  y="128"
                  width="144"
                  height="144"
                  rx="18"
                  transform={`rotate(${deg} 200 200)`}
                />
              ))}
            </g>
          </svg>
        </div>

        {/* 3. Subtle 4-Beat Ripples Across Both Tabla Drum Skins */}
        <div
          className="absolute left-[63.5%] top-[56.5%] h-[11%] w-[9%] -translate-x-1/2 -translate-y-1/2"
          style={{ transform: "translate(-50%, -50%) rotate(-10deg)" }}
        >
          <span
            className="animate-tabla-ripple absolute inset-0 rounded-full border border-[#f2d68d]/75 shadow-[0_0_16px_rgba(197,160,89,0.55)]"
            style={{ animationDelay: "0s" }}
          />
          <span
            className="animate-tabla-ripple absolute inset-0 rounded-full border border-[#00A693]/65"
            style={{ animationDelay: "1.2s" }}
          />
        </div>

        <div
          className="absolute left-[72.2%] top-[61.5%] h-[14%] w-[12%] -translate-x-1/2 -translate-y-1/2"
          style={{ transform: "translate(-50%, -50%) rotate(-12deg)" }}
        >
          <span
            className="animate-tabla-ripple absolute inset-0 rounded-full border border-[#f2d68d]/80 shadow-[0_0_20px_rgba(197,160,89,0.6)]"
            style={{ animationDelay: "2.4s" }}
          />
          <span
            className="animate-tabla-ripple absolute inset-0 rounded-full border border-[#00A693]/60"
            style={{ animationDelay: "3.6s" }}
          />
        </div>

        {/* 4. Glowing Sitar String Resonance Waves Gliding Along the Neck */}
        <div
          className="absolute left-[74.5%] top-[39%] h-[42%] w-[7%] overflow-hidden mix-blend-screen"
          style={{ transform: "translate(-50%, -50%) rotate(-32deg)" }}
        >
          <div
            className="animate-sitar-wave absolute inset-x-0 top-1/2 h-24 rounded-full bg-gradient-to-b from-transparent via-[#f7df9d]/75 to-transparent blur-md"
            style={{ animationDelay: "0.4s" }}
          />
          <div
            className="animate-sitar-wave absolute inset-x-1 top-1/2 h-16 rounded-full bg-gradient-to-b from-transparent via-[#00A693]/60 to-transparent blur-sm"
            style={{ animationDelay: "2.8s" }}
          />
        </div>

        {/* 5. Delicate Glowing Sound-Wave Ribbons (Center-Right Only) */}
        <svg
          viewBox="0 0 1200 600"
          preserveAspectRatio="none"
          className="animate-ribbon-flow absolute inset-0 size-full mix-blend-screen"
          fill="none"
        >
          <defs>
            <linearGradient id="goldWave1" x1="42%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#C5A059" stopOpacity="0" />
              <stop offset="30%" stopColor="#F2D794" stopOpacity="0.6" />
              <stop offset="70%" stopColor="#00A693" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#C5A059" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="goldWave2" x1="45%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#C5A059" stopOpacity="0" />
              <stop offset="45%" stopColor="#C5A059" stopOpacity="0.55" />
              <stop offset="85%" stopColor="#F7E4B2" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#00A693" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M 480 395 C 610 345, 700 435, 830 375 C 950 320, 1060 360, 1200 315"
            stroke="url(#goldWave1)"
            strokeWidth="2.2"
          />
          <path
            d="M 510 412 C 640 368, 725 450, 860 392 C 980 338, 1080 376, 1200 334"
            stroke="url(#goldWave2)"
            strokeWidth="1.2"
          />
          <path
            d="M 540 270 C 670 235, 770 305, 900 250 C 1010 205, 1105 248, 1200 218"
            stroke="url(#goldWave2)"
            strokeWidth="1.1"
            strokeOpacity="0.65"
          />
        </svg>
      </div>

      {/* 6. Floating Golden Light Motes in Calm 4-Beat Rhythm (Right 55% Only) */}
      <div className="absolute inset-0">
        {LIGHT_MOTES.map((mote, idx) => (
          <span
            key={idx}
            className="animate-mote-float absolute rounded-full bg-[#f5dc9b] shadow-[0_0_10px_rgba(245,220,155,0.9)]"
            style={{
              left: mote.x,
              top: mote.y,
              width: `${mote.size}px`,
              height: `${mote.size}px`,
              animationDelay: mote.delay,
              animationDuration: mote.dur,
            }}
          />
        ))}
      </div>

      {/* 7. Calm, Clear Left-40% Gradient Shield for Effortless Text Readability */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(6,44,61,0.88) 0%, rgba(11,79,108,0.68) 38%, rgba(11,79,108,0.18) 62%, rgba(0,166,147,0.08) 100%)",
        }}
      />
      {/* Subtle warm golden glow accent on the right edge */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(45% 55% at 74% 55%, rgba(197,160,89,0.16) 0%, transparent 70%)",
        }}
      />
    </div>
  );
}
