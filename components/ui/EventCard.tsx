import React from "react";
import Link from "next/link";
import { MdCalendarToday, MdLocationOn } from "react-icons/md";

interface EventCardProps {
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

const EventCard: React.FC<EventCardProps> = ({
  id,
  title,
  imageUrl,
  date,
  time,
  location,
  price,
  currency = "₦",
  soldOut = false,
  href,
}) => {
  const eventHref = href ?? `/events/${id}`;

  const priceLabel =
    price === undefined
      ? null
      : price === "free" || price === 0
      ? "Free"
      : `${currency}${Number(price).toLocaleString()}`;

  return (
    <Link href={soldOut ? "#" : eventHref} className="block group">
      <article className="flex flex-col-reverse shadow-lg p-2 md:flex-row border-b border-gray-200 py-4 gap-4">
        
        {/* TEXT SIDE */}
        <div className="flex-1 space-y-2">
          {/* Title */}
          <h3 className="text-base sm:text-lg font-bold text-gray-900 leading-snug group-hover:underline">
            {title}
          </h3>

          {/* Meta */}
          <div className="text-sm text-gray-500 space-y-1">
            <div className="flex items-center gap-2">
              <MdCalendarToday />
              <span>
                {date} • {time}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <MdLocationOn />
              <span className="truncate">{location}</span>
            </div>
          </div>

          {/* Bottom row */}
          <div className="flex items-center justify-between pt-2">
            {/* Price */}
            {priceLabel && (
              <span className="text-sm font-medium text-gray-900">
                {soldOut ? (
                  <span className="line-through text-gray-400">
                    {priceLabel}
                  </span>
                ) : (
                  priceLabel
                )}
              </span>
            )}

            {/* Status */}
            <span
              className={`text-xs font-medium ${
                soldOut ? "text-gray-400" : "text-gray-600"
              }`}
            >
              {soldOut ? "Sold Out" : "Available"}
            </span>
          </div>
        </div>

        {/* IMAGE SIDE */}
        <div className="w-full md:w-[140px] h-[100px] shrink-0 overflow-hidden rounded-md bg-gray-100">
          <img
            src={imageUrl}
            alt={title}
            className="w-full h-full object-cover"
          />
        </div>
      </article>
    </Link>
  );
};

export default EventCard;
