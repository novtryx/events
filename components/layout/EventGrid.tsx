"use client";

import React, { useState, useMemo } from "react";
import { MdSearchOff, MdChevronLeft, MdChevronRight } from "react-icons/md";
import EventCard from "@/components/ui/EventCard";

//usage
// import EventGrid from "@/components/ui/EventGrid";

// const events = [
//   {
//     id: "1",
//     title: "Afrobeats Night Lagos",
//     imageUrl: "/events/afrobeats.jpg",
//     date: "Sat, Apr 12 2025",
//     time: "8:00 PM",
//     location: "Eko Hotel, VI Lagos",
//     price: 5000,
//   },
//   // ...more events
// ];

// {/* Normal */}
// <EventGrid events={events} />

// {/* Loading */}
// <EventGrid loading />

// {/* Empty */}
// <EventGrid events={[]} />

// {/* Custom empty message */}
// <EventGrid
//   events={[]}
//   emptyTitle="No results for your search"
//   emptyDescription="Try adjusting your filters or search term."
// />

// {/* Custom page size */}
// <EventGrid events={events} pageSize={6} />



// ─── Types ────────────────────────────────────────────────────────────────────

export interface Event {
  id: string | number;
  title: string;
  imageUrl: string;
  date: string;
  time: string;
  location: string;
  price?: number | "free";
  currency?: string;
  soldOut?: boolean;
  href?: string;
}

interface EventGridProps {
  events?: Event[];
  loading?: boolean;
  pageSize?: number;
  emptyTitle?: string;
  emptyDescription?: string;
  className?: string;
}

// ─── Skeleton Card ────────────────────────────────────────────────────────────

const SkeletonCard: React.FC = () => (
  <div
    className="rounded-2xl overflow-hidden bg-white animate-pulse"
    style={{ border: "1px solid #f0f4f4" }}
  >
    {/* Image */}
    <div className="w-full aspect-[16/9] bg-gray-100" />

    {/* Content */}
    <div className="px-4 pt-4 pb-5 flex flex-col gap-3">
      {/* Title */}
      <div className="flex flex-col gap-1.5">
        <div className="h-4 bg-gray-100 rounded-md w-4/5" />
        <div className="h-4 bg-gray-100 rounded-md w-3/5" />
      </div>

      {/* Meta */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-gray-100 shrink-0" />
          <div className="h-3 bg-gray-100 rounded w-2/5" />
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-gray-100 shrink-0" />
          <div className="h-3 bg-gray-100 rounded w-3/5" />
        </div>
      </div>

      <div className="border-t border-gray-100" />

      {/* Footer */}
      <div className="flex items-center justify-between">
        <div className="h-3 bg-gray-100 rounded w-1/3" />
        <div className="h-8 bg-gray-100 rounded-xl w-24" />
      </div>
    </div>
  </div>
);

// ─── Empty State ──────────────────────────────────────────────────────────────

const EmptyState: React.FC<{ title: string; description: string }> = ({
  title,
  description,
}) => (
  <div className="col-span-full flex flex-col items-center justify-center py-20 px-4 text-center">
    <span
      className="w-16 h-16 rounded-2xl flex items-center justify-center mb-5"
      style={{ background: "rgba(0,128,128,0.08)" }}
    >
      <MdSearchOff className="text-3xl text-[#008080]" />
    </span>
    <h3 className="text-base font-bold text-[#36454F] mb-1">{title}</h3>
    <p className="text-sm text-[#36454F]/50 max-w-xs leading-relaxed">
      {description}
    </p>
  </div>
);

// ─── Pagination ───────────────────────────────────────────────────────────────

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
}) => {
  if (totalPages <= 1) return null;

  // Build page number array with ellipsis
  const pages: (number | "...")[] = useMemo(() => {
    if (totalPages <= 7) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }
    if (currentPage <= 4) {
      return [1, 2, 3, 4, 5, "...", totalPages];
    }
    if (currentPage >= totalPages - 3) {
      return [
        1,
        "...",
        totalPages - 4,
        totalPages - 3,
        totalPages - 2,
        totalPages - 1,
        totalPages,
      ];
    }
    return [
      1,
      "...",
      currentPage - 1,
      currentPage,
      currentPage + 1,
      "...",
      totalPages,
    ];
  }, [currentPage, totalPages]);

  const btnBase =
    "w-9 h-9 flex items-center justify-center rounded-xl text-sm font-medium transition-all duration-150 focus:outline-none";

  return (
    <div className="col-span-full flex items-center justify-center gap-1.5 pt-4">
      {/* Prev */}
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className={[
          btnBase,
          currentPage === 1
            ? "text-gray-300 cursor-not-allowed"
            : "text-[#36454F]/60 hover:bg-[#008080]/8 hover:text-[#008080]",
        ].join(" ")}
        aria-label="Previous page"
      >
        <MdChevronLeft className="text-xl" />
      </button>

      {/* Page numbers */}
      {pages.map((page, idx) =>
        page === "..." ? (
          <span
            key={`ellipsis-${idx}`}
            className="w-9 h-9 flex items-center justify-center text-sm text-[#36454F]/30"
          >
            ···
          </span>
        ) : (
          <button
            key={page}
            onClick={() => onPageChange(page as number)}
            className={[
              btnBase,
              currentPage === page
                ? "text-white"
                : "text-[#36454F]/60 hover:text-[#008080] hover:bg-[#008080]/8",
            ].join(" ")}
            style={
              currentPage === page
                ? {
                    background: "linear-gradient(135deg, #008080, #36454F)",
                    boxShadow: "0 2px 8px rgba(0,128,128,0.3)",
                  }
                : {}
            }
            aria-label={`Page ${page}`}
            aria-current={currentPage === page ? "page" : undefined}
          >
            {page}
          </button>
        )
      )}

      {/* Next */}
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className={[
          btnBase,
          currentPage === totalPages
            ? "text-gray-300 cursor-not-allowed"
            : "text-[#36454F]/60 hover:bg-[#008080]/8 hover:text-[#008080]",
        ].join(" ")}
        aria-label="Next page"
      >
        <MdChevronRight className="text-xl" />
      </button>
    </div>
  );
};

// ─── EventGrid ────────────────────────────────────────────────────────────────

const SKELETON_COUNT = 6;

const EventGrid: React.FC<EventGridProps> = ({
  events = [],
  loading = false,
  pageSize = 9,
  emptyTitle = "No events found",
  emptyDescription = "There are no events available at the moment. Check back soon!",
  className = "",
}) => {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.max(1, Math.ceil(events.length / pageSize));

  // Reset to page 1 if events change
  const safeCurrentPage = Math.min(currentPage, totalPages);

  const paginatedEvents = useMemo(() => {
    const start = (safeCurrentPage - 1) * pageSize;
    return events.slice(start, start + pageSize);
  }, [events, safeCurrentPage, pageSize]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    // Scroll to top of grid smoothly
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div
      className={[
        "grid gap-5",
        "grid-cols-1 sm:grid-cols-2 lg:grid-cols-2",
        className,
      ].join(" ")}
    >
      {loading ? (
        // Skeleton state
        Array.from({ length: SKELETON_COUNT }).map((_, i) => (
          <SkeletonCard key={i} />
        ))
      ) : events.length === 0 ? (
        // Empty state
        <EmptyState title={emptyTitle} description={emptyDescription} />
      ) : (
        // Event cards
        <>
          {paginatedEvents.map((event) => (
            <EventCard key={event.id} {...event} />
          ))}

          {/* Pagination */}
          <Pagination
            currentPage={safeCurrentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </>
      )}
    </div>
  );
};

export default EventGrid;