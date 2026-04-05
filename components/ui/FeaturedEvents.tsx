"use client";

import React, { useEffect, useState, useCallback, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  MdCalendarToday,
  MdLocationOn,
  MdChevronLeft,
  MdChevronRight,
} from "react-icons/md";
import Button from "./Button";

interface Event {
  id: string | number;
  title: string;
  imageUrl: string;
  date: string;
  time: string;
  location: string;
  price: number | "free";
  category?: string;
  href?: string;
}

interface Props {
  events: Event[];
  interval?: number;
}

const FeaturedBanner: React.FC<Props> = ({ events, interval = 4000 }) => {
  const [index, setIndex] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const total = events.length;

  const next = useCallback(() => {
    setIndex((prev) => (prev + 1) % total);
  }, [total]);

  const prev = () => {
    setIndex((prev) => (prev - 1 + total) % total);
  };

  useEffect(() => {
    timerRef.current = setInterval(next, interval);
    return () => clearInterval(timerRef.current!);
  }, [next, interval]);

  if (!events.length) return null;

  return (
    <div className="relative w-full overflow-hidden rounded-xl">
      {/* SLIDER TRACK */}
      <div
        className="flex transition-transform duration-500 ease-out"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {events.map((event) => (
          <div
            key={event.id}
            className="relative min-w-full h-[300px] sm:h-[380px] md:h-[420px]"
          >
            {/* Image */}
            <Image
              src={event.imageUrl}
              alt={event.title}
              fill
              className="object-cover"
              priority
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/50" />

            {/* Content */}
            <div className="absolute inset-0 flex items-end md:items-center">
              <div className="w-full p-4 sm:p-6 md:p-10 text-white max-w-2xl">
                {/* Category */}
                {event.category && (
                  <span className="text-xs uppercase tracking-wide text-white/70">
                    {event.category}
                  </span>
                )}

                {/* Title */}
                <h2 className="mt-1 text-lg sm:text-2xl md:text-3xl font-semibold leading-tight">
                  {event.title}
                </h2>

                {/* Meta */}
                <div className="mt-2 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-sm text-white/80">
                  <div className="flex items-center gap-1">
                    <MdCalendarToday />
                    {event.date} • {event.time}
                  </div>

                  <div className="flex items-center gap-1">
                    <MdLocationOn />
                    {event.location}
                  </div>
                </div>

                {/* CTA */}
                <div className="mt-4">
                  <Link href={event.href ?? `/events/${event.id}`}>
                    <Button size="sm">View Event</Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* NAV BUTTONS */}
      <button
        onClick={prev}
        className="absolute left-2 top-1/2 -translate-y-1/2 text-white/70 hover:text-white"
      >
        <MdChevronLeft size={24} />
      </button>

      <button
        onClick={next}
        className="absolute right-2 top-1/2 -translate-y-1/2 text-white/70 hover:text-white"
      >
        <MdChevronRight size={24} />
      </button>

      {/* DOTS */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
        {events.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`h-1.5 rounded-full transition-all ${
              i === index ? "w-6 bg-white" : "w-2 bg-white/40"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default FeaturedBanner;
