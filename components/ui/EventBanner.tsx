import React from "react";
import Image from "next/image";
import { MdCalendarToday, MdLocationOn } from "react-icons/md";

interface EventBannerProps {
  title: string;
  imageUrl: string;
  date: string;
  time: string;
  location: string;
  category: string;
  className?: string;
}

const EventBanner: React.FC<EventBannerProps> = ({
  title,
  imageUrl,
  date,
  time,
  location,
  category,
  className = "",
}) => {
  return (
    <div
      className={[
        "relative w-full overflow-hidden rounded-2xl",
        "grid grid-cols-1 lg:grid-cols-2",
        "min-h-[420px] lg:min-h-[480px]",
        className,
      ].join(" ")}
      style={{ background: "#0d1f24" }}
    >
      {/* ── Decorative teal glow behind everything ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 30% 50%, rgba(0,128,128,0.18) 0%, transparent 65%)",
        }}
      />

      {/* ══════════════════════════════════════════
          LEFT — Text content
      ══════════════════════════════════════════ */}
      <div className="relative z-10 flex flex-col justify-between px-7 py-8 sm:px-10 sm:py-10 lg:py-12">

        {/* Category badge */}
        <div>
          <span
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest"
            style={{
              background: "rgba(0,128,128,0.2)",
              border: "1px solid rgba(0,128,128,0.45)",
              color: "#5ecece",
              letterSpacing: "0.1em",
            }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{ background: "#008080" }}
            />
            {category}
          </span>
        </div>

        {/* Title block */}
        <div className="flex flex-col gap-6 mt-8 lg:mt-0">
          <h1
            className="text-white font-extrabold leading-[1.1] max-w-lg"
            style={{
              fontSize: "clamp(1.6rem, 3.8vw, 2.6rem)",
              letterSpacing: "-0.03em",
            }}
          >
            {title}
          </h1>

          {/* Teal rule */}
          <div className="flex items-center gap-3">
            <span
              className="h-[2px] w-10 rounded-full"
              style={{ background: "#008080" }}
            />
            <span
              className="h-[2px] w-4 rounded-full"
              style={{ background: "rgba(0,128,128,0.35)" }}
            />
          </div>

          {/* Meta pills */}
          <div className="flex flex-col gap-3">
            {/* Date */}
            <div className="flex items-center gap-3">
              <span
                className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                style={{
                  background: "rgba(0,128,128,0.15)",
                  border: "1px solid rgba(0,128,128,0.3)",
                }}
              >
                <MdCalendarToday className="text-[#5ecece] text-base" />
              </span>
              <div className="flex flex-col leading-tight">
                <span className="text-white text-sm font-semibold">{date}</span>
                <span className="text-white/40 text-xs mt-0.5">{time}</span>
              </div>
            </div>

            {/* Location */}
            <div className="flex items-center gap-3">
              <span
                className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                style={{
                  background: "rgba(0,128,128,0.15)",
                  border: "1px solid rgba(0,128,128,0.3)",
                }}
              >
                <MdLocationOn className="text-[#5ecece] text-base" />
              </span>
              <span className="text-white text-sm font-semibold leading-snug max-w-[240px]">
                {location}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════════
          RIGHT — Image panel
      ══════════════════════════════════════════ */}
      <div className="relative w-full min-h-[260px] lg:min-h-0">

        {/* Subtle inner border / frame */}
        <div
          className="absolute inset-3 rounded-xl z-10 pointer-events-none"
          style={{
            border: "1px solid rgba(0,128,128,0.2)",
            boxShadow: "inset 0 0 40px rgba(0,0,0,0.25)",
          }}
        />

        {/* Corner accent top-left */}
        <span
          className="absolute top-3 left-3 w-5 h-5 z-20 pointer-events-none"
          style={{
            borderTop: "2px solid #008080",
            borderLeft: "2px solid #008080",
            borderRadius: "4px 0 0 0",
          }}
        />
        {/* Corner accent bottom-right */}
        <span
          className="absolute bottom-3 right-3 w-5 h-5 z-20 pointer-events-none"
          style={{
            borderBottom: "2px solid #008080",
            borderRight: "2px solid #008080",
            borderRadius: "0 0 4px 0",
          }}
        />

        {/* Next Image — object-contain */}
        <Image
          src={imageUrl}
          alt={title}
          fill
          className="object-contain p-5"
          sizes="(max-width: 1024px) 100vw, 50vw"
          priority
        />

        {/* Left fade — blends image into dark bg on desktop */}
        <div
          className="absolute inset-y-0 left-0 w-16 z-10 hidden lg:block pointer-events-none"
          style={{
            background: "linear-gradient(to right, #0d1f24, transparent)",
          }}
        />
      </div>
    </div>
  );
};

export default EventBanner;