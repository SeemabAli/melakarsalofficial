"use client";

import { useState } from "react";
import {
  CheckCircle2,
  Clock,
  Landmark,
  MapPin,
  Mic2,
  ParkingCircle,
  Trophy,
  Users,
  Utensils,
  type LucideIcon,
} from "lucide-react";
import { Urdu } from "@/components/Urdu";
import { useLanguage } from "@/context/LanguageContext";
import { groundPins, type GroundPin, type GroundPinIcon } from "@/data/groundPins";

const pinIcons: Record<GroundPinIcon, LucideIcon> = {
  darbar: Landmark,
  langar: Utensils,
  pandal: Mic2,
  arena: Trophy,
  family: Users,
  parking: ParkingCircle,
};

export function InteractiveGroundMap() {
  const { locale, t, pick, isUrdu } = useLanguage();
  const [selectedId, setSelectedId] = useState<string>(groundPins[0].id);

  const activePin: GroundPin = groundPins.find((p) => p.id === selectedId) ?? groundPins[0];
  const ActiveIcon = pinIcons[activePin.icon];

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      {/* Interactive SVG Venue Canvas */}
      <div className="card overflow-hidden p-3 sm:p-4 lg:col-span-8">
        <div
          dir="ltr"
          className="relative aspect-[1000/640] w-full overflow-hidden rounded-xl border border-accent/40 bg-[#f4efe4]"
        >
          <svg
            viewBox="0 0 1000 640"
            className="size-full select-none"
            role="img"
            aria-label="Illustrated map of the Mela Karsal festival grounds"
          >
            <defs>
              <linearGradient id="groundLawn" x1="0" y1="0" x2="1000" y2="640" gradientUnits="userSpaceOnUse">
                <stop offset="0" stop-color="#f6f1e6" />
                <stop offset="1" stop-color="#ebe3d2" />
              </linearGradient>
              <pattern id="subtleGrid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#c5a059" strokeWidth="0.6" strokeOpacity="0.22" />
              </pattern>
            </defs>

            <rect width="1000" height="640" fill="url(#groundLawn)" />
            <rect width="1000" height="640" fill="url(#subtleGrid)" />

            {/* Soft green landscape pockets */}
            <ellipse cx="145" cy="145" rx="110" ry="75" fill="#00A693" fillOpacity="0.1" />
            <ellipse cx="875" cy="140" rx="105" ry="75" fill="#00A693" fillOpacity="0.1" />
            <ellipse cx="140" cy="515" rx="100" ry="65" fill="#00A693" fillOpacity="0.09" />
            <ellipse cx="860" cy="545" rx="115" ry="70" fill="#00A693" fillOpacity="0.09" />

            {/* Main approach road from M-2 Balkassar / Chakwal */}
            <path
              d="M 430 640 L 430 505 C 430 470 430 465 360 445 L 290 420 L 290 250"
              fill="none"
              stroke="#d9ccb4"
              strokeWidth="36"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M 430 640 L 430 505 C 430 470 430 465 360 445 L 290 420 L 290 250"
              fill="none"
              stroke="#fffdf8"
              strokeWidth="2.5"
              strokeDasharray="10 10"
            />
            {/* Connecting pedestrian walkways across grounds */}
            <path
              d="M 290 240 L 560 240 L 750 325 M 290 350 L 470 390 L 560 250 M 430 510 L 650 510 L 760 410"
              fill="none"
              stroke="#dfd4be"
              strokeWidth="18"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* 1. Darbar Pir Wilayat Shah Courtyard & Dome */}
            <g>
              <rect x="205" y="120" width="170" height="145" rx="22" fill="#0B4F6C" fillOpacity="0.14" stroke="#0B4F6C" strokeWidth="2.5" />
              <rect x="230" y="142" width="120" height="98" rx="14" fill="#ffffff" stroke="#C5A059" strokeWidth="2.5" />
              <circle cx="290" cy="191" r="30" fill="#0B4F6C" fillOpacity="0.18" stroke="#0B4F6C" strokeWidth="2" />
              <circle cx="290" cy="191" r="10" fill="#C5A059" />
              <text x="290" y="108" textAnchor="middle" fill="#0B4F6C" fontSize="14" fontWeight="700">
                DARBAR SHRINE
              </text>
            </g>

            {/* 2. Langar Khana Pavilion */}
            <g>
              <rect x="115" y="295" width="160" height="108" rx="18" fill="#00A693" fillOpacity="0.16" stroke="#00A693" strokeWidth="2.5" />
              <line x1="140" y1="332" x2="250" y2="332" stroke="#00A693" strokeWidth="2" strokeDasharray="6 6" />
              <line x1="140" y1="364" x2="250" y2="364" stroke="#00A693" strokeWidth="2" strokeDasharray="6 6" />
              <text x="195" y="285" textAnchor="middle" fill="#007D6E" fontSize="13" fontWeight="700">
                LANGAR KHANA
              </text>
            </g>

            {/* 3. Mehfil-e-Mausiqi Main Pandal */}
            <g>
              <rect x="465" y="145" width="190" height="150" rx="26" fill="#C5A059" fillOpacity="0.18" stroke="#C5A059" strokeWidth="2.5" />
              <rect x="495" y="165" width="130" height="36" rx="8" fill="#0B4F6C" />
              <text x="560" y="188" textAnchor="middle" fill="#C5A059" fontSize="12" fontWeight="700" letterSpacing="2">
                MAIN STAGE
              </text>
              <text x="560" y="133" textAnchor="middle" fill="#8C6A28" fontSize="14" fontWeight="700">
                MEHFIL PANDAL
              </text>
            </g>

            {/* 4. Kabaddi & Neza Bazi Sports Arena */}
            <g>
              <ellipse cx="780" cy="355" rx="145" ry="118" fill="#D97706" fillOpacity="0.14" stroke="#D97706" strokeWidth="2.5" />
              <ellipse cx="780" cy="355" rx="108" ry="82" fill="#f7e8d0" stroke="#D97706" strokeWidth="1.8" strokeDasharray="8 6" />
              <circle cx="780" cy="355" r="38" fill="#D97706" fillOpacity="0.14" stroke="#D97706" strokeWidth="1.8" />
              <text x="780" y="226" textAnchor="middle" fill="#B45309" fontSize="14" fontWeight="700">
                KABADDI &amp; NEZA BAZI ARENA
              </text>
            </g>

            {/* 5. Dedicated Family Seating Zone */}
            <g>
              <rect x="390" y="362" width="160" height="92" rx="18" fill="#7C3AED" fillOpacity="0.14" stroke="#7C3AED" strokeWidth="2.5" />
              <text x="470" y="350" textAnchor="middle" fill="#6D28D9" fontSize="13" fontWeight="700">
                FAMILY ZONE
              </text>
            </g>

            {/* 6. Main Parking & Entry Gate */}
            <g>
              <rect x="315" y="518" width="230" height="88" rx="16" fill="#2563EB" fillOpacity="0.13" stroke="#2563EB" strokeWidth="2.5" />
              <text x="430" y="625" textAnchor="middle" fill="#1D4ED8" fontSize="13" fontWeight="700">
                M-2 BALKASSAR / CHAKWAL APPROACH · ENTRY GATE
              </text>
            </g>

            {/* Compass Rose */}
            <g transform="translate(930 74)">
              <circle r="30" fill="#ffffff" fillOpacity="0.88" stroke="#C5A059" strokeWidth="1.8" />
              <polygon points="0,-20 6,0 0,6 -6,0" fill="#0B4F6C" />
              <polygon points="0,20 6,0 0,-6 -6,0" fill="#C5A059" fillOpacity="0.6" />
              <text x="0" y="-23" textAnchor="middle" fill="#0B4F6C" fontSize="10" fontWeight="800">
                N
              </text>
            </g>
          </svg>

          {/* Interactive HTML button pins positioned over the SVG */}
          {groundPins.map((pin) => {
            const selected = pin.id === activePin.id;
            return (
              <button
                key={pin.id}
                type="button"
                onClick={() => setSelectedId(pin.id)}
                aria-pressed={selected}
                aria-label={`${pin.number}. ${pick(pin.name)}`}
                style={{
                  left: `${(pin.x / 1000) * 100}%`,
                  top: `${(pin.y / 640) * 100}%`,
                  backgroundColor: pin.color,
                }}
                className={`group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full border-2 border-white text-white shadow-lift transition duration-200 focus-visible:outline-offset-4 ${
                  selected ? "z-20 scale-125 ring-4 ring-accent/75" : "z-10 hover:scale-110"
                }`}
              >
                {selected && (
                  <span
                    aria-hidden
                    style={{ backgroundColor: pin.color }}
                    className="absolute inset-0 -z-10 animate-ping rounded-full opacity-55"
                  />
                )}
                <span className="font-ui grid size-8 place-items-center text-xs font-extrabold sm:size-9 sm:text-sm">
                  {pin.number}
                </span>
              </button>
            );
          })}
        </div>

        {/* Clickable legend strip under map */}
        <div className="mt-4">
          <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-muted">
            {t.visit.groundMapLegend} — {t.visit.tapPinHint}
          </p>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {groundPins.map((pin) => {
              const selected = pin.id === activePin.id;
              return (
                <button
                  key={pin.id}
                  type="button"
                  onClick={() => setSelectedId(pin.id)}
                  className={`flex cursor-pointer items-center gap-2 rounded-xl border px-3 py-2 text-start text-xs font-semibold transition ${
                    selected
                      ? "border-accent bg-secondary text-white shadow-sm"
                      : "border-accent/35 bg-bg text-secondary hover:bg-primary/10"
                  }`}
                >
                  <span
                    style={{ backgroundColor: pin.color }}
                    className="font-ui grid size-5 shrink-0 place-items-center rounded-full text-[0.7rem] font-bold text-white"
                  >
                    {pin.number}
                  </span>
                  <span className="truncate">{pick(pin.shortLabel)}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Live Zone Detail Card */}
      <aside className="card flex flex-col justify-between overflow-hidden border-2 border-accent p-6 lg:col-span-4">
        <div>
          <div className="flex items-center gap-3">
            <span
              style={{ backgroundColor: activePin.color }}
              className="grid size-12 shrink-0 place-items-center rounded-2xl text-white shadow-card"
            >
              <ActiveIcon className="size-6" aria-hidden />
            </span>
            <div>
              <p className="font-ui text-xs font-bold uppercase tracking-wider text-primary">
                Zone 0{activePin.number}
              </p>
              <h3 className="text-lg font-bold text-secondary">{pick(activePin.name)}</h3>
            </div>
          </div>

          {!isUrdu && (
            <Urdu as="p" tight className="mt-2 text-xl text-primary">
              {activePin.name.ur}
            </Urdu>
          )}

          <p className="mt-4 text-sm leading-relaxed text-muted">{pick(activePin.description)}</p>

          <div className="mt-5 rounded-xl border border-accent/40 bg-bg p-3.5">
            <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
              <Clock className="size-3.5" aria-hidden />
              {t.visit.zoneTimings}
            </p>
            <p className="mt-1 text-sm font-semibold text-secondary">{pick(activePin.timings)}</p>
          </div>

          <div className="mt-5">
            <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
              <MapPin className="size-3.5" aria-hidden />
              {t.visit.zoneFacilities}
            </p>
            <ul className="mt-3 space-y-2">
              {activePin.facilities[locale].map((fac) => (
                <li key={fac} className="flex items-start gap-2 text-sm text-text">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                  <span>{fac}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </aside>
    </div>
  );
}
