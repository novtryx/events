"use client";

import React, { useState } from "react";
import { MdConfirmationNumber, MdRemove, MdAdd, MdLock } from "react-icons/md";
import Button from "@/components/ui/Button";

//usage
//  <TicketPurchaseCard
//   eventDate="Sat, Apr 12 2025"
//   tickets={[
//     {
//       id: "early-bird",
//       name: "Early Bird",
//       description: "Limited availability",
//       price: 3000,
//       available: 8,
//       maxPerOrder: 4,
//     },
//     {
//       id: "regular",
//       name: "Regular",
//       price: 5000,
//       available: 120,
//       maxPerOrder: 10,
//     },
//     {
//       id: "vip",
//       name: "VIP",
//       description: "Includes backstage access",
//       price: 15000,
//       available: 20,
//       maxPerOrder: 2,
//     },
//   ]}
//   onCheckout={(order) => console.log(order)}
// />

// {/* Fully sold out */}
// <TicketPurchaseCard tickets={[]} soldOut />




// ─── Types ────────────────────────────────────────────────────────────────────

interface TicketType {
  id: string | number;
  name: string;
  description?: string;
  price: number | "free";
  available: number;
  maxPerOrder?: number;
  currency?: string;
}

interface TicketPurchaseCardProps {
  tickets: TicketType[];
  onCheckout?: (order: { ticketId: string | number; quantity: number }[]) => void;
  soldOut?: boolean;
  eventDate?: string;
  className?: string;
}

// ─── Quantity Selector ────────────────────────────────────────────────────────

interface QuantitySelectorProps {
  value: number;
  min?: number;
  max: number;
  onChange: (val: number) => void;
  disabled?: boolean;
}

const QuantitySelector: React.FC<QuantitySelectorProps> = ({
  value,
  min = 0,
  max,
  onChange,
  disabled = false,
}) => {
  const btnClass = (active: boolean) =>
    [
      "w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-150",
      "focus:outline-none text-base",
      active && !disabled
        ? "text-[#008080] hover:bg-[#008080]/10 active:scale-90 cursor-pointer"
        : "text-gray-300 cursor-not-allowed",
    ].join(" ");

  return (
    <div
      className="flex items-center gap-1 rounded-xl px-1 py-1"
      style={{ border: "1.5px solid #e8f0f0", background: "#f7fbfb" }}
    >
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={disabled || value <= min}
        className={btnClass(!disabled && value > min)}
        aria-label="Decrease quantity"
      >
        <MdRemove />
      </button>

      <span
        className="w-8 text-center text-sm font-bold tabular-nums"
        style={{ color: value > 0 ? "#008080" : "#36454F" }}
      >
        {value}
      </span>

      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={disabled || value >= max}
        className={btnClass(!disabled && value < max)}
        aria-label="Increase quantity"
      >
        <MdAdd />
      </button>
    </div>
  );
};

// ─── TicketPurchaseCard ───────────────────────────────────────────────────────

const TicketPurchaseCard: React.FC<TicketPurchaseCardProps> = ({
  tickets,
  onCheckout,
  soldOut = false,
  eventDate,
  className = "",
}) => {
  const [quantities, setQuantities] = useState<Record<string | number, number>>(
    () => Object.fromEntries(tickets.map((t) => [t.id, 0]))
  );

  const updateQuantity = (id: string | number, val: number) => {
    setQuantities((prev) => ({ ...prev, [id]: val }));
  };

  const formatPrice = (price: number | "free", currency = "₦") =>
    price === "free" || price === 0
      ? "Free"
      : `${currency}${Number(price).toLocaleString()}`;

  const isFree = (price: number | "free") =>
    price === "free" || price === 0;

  const totalItems = Object.values(quantities).reduce((a, b) => a + b, 0);

  const totalPrice = tickets.reduce((sum, t) => {
    const qty = quantities[t.id] ?? 0;
    if (isFree(t.price)) return sum;
    return sum + Number(t.price) * qty;
  }, 0);

  const totalCurrency = tickets[0]?.currency ?? "₦";

  const hasSelection = totalItems > 0;

  const handleCheckout = () => {
    const order = tickets
      .map((t) => ({ ticketId: t.id, quantity: quantities[t.id] ?? 0 }))
      .filter((o) => o.quantity > 0);
    onCheckout?.(order);
  };

  return (
    <div
      className={[
        "w-full bg-white rounded-2xl flex flex-col overflow-hidden",
        className,
      ].join(" ")}
      style={{
        border: "1.5px solid #e8f0f0",
        boxShadow: "0 4px 24px rgba(0,128,128,0.08)",
      }}
    >
      {/* ── Header ── */}
      <div
        className="px-5 py-4 flex items-center gap-2.5"
        style={{
          background: "linear-gradient(135deg, #008080 0%, #36454F 100%)",
        }}
      >
        <MdConfirmationNumber className="text-white/80 text-xl shrink-0" />
        <h2 className="text-white font-bold text-sm tracking-wide">
          {soldOut ? "Tickets Unavailable" : "Select Tickets"}
        </h2>
        {eventDate && (
          <span className="ml-auto text-white/50 text-xs font-medium">
            {eventDate}
          </span>
        )}
      </div>

      {/* ── Ticket rows ── */}
      <div className="flex flex-col divide-y divide-gray-50">
        {tickets.map((ticket) => {
          const qty = quantities[ticket.id] ?? 0;
          const isTicketSoldOut = soldOut || ticket.available === 0;
          const maxQty = Math.min(
            ticket.available,
            ticket.maxPerOrder ?? ticket.available
          );
          const lowStock = !isTicketSoldOut && ticket.available <= 10;

          return (
            <div
              key={ticket.id}
              className={[
                "flex items-center justify-between gap-4 px-5 py-4",
                "transition-colors duration-150",
                !isTicketSoldOut && qty > 0 ? "bg-[#008080]/[0.03]" : "",
              ].join(" ")}
            >
              {/* Left — ticket info */}
              <div className="flex flex-col gap-0.5 flex-1 min-w-0">
                <span
                  className="text-sm font-semibold truncate"
                  style={{ color: isTicketSoldOut ? "#94a3b8" : "#36454F" }}
                >
                  {ticket.name}
                </span>

                {ticket.description && (
                  <span className="text-xs text-[#36454F]/40 truncate">
                    {ticket.description}
                  </span>
                )}

                <div className="flex items-center gap-2 mt-1 flex-wrap">
                  {/* Price */}
                  <span
                    className="text-sm font-bold"
                    style={{
                      color: isTicketSoldOut
                        ? "#94a3b8"
                        : isFree(ticket.price)
                        ? "#008080"
                        : "#36454F",
                    }}
                  >
                    {formatPrice(ticket.price, ticket.currency)}
                  </span>

                  {/* Availability */}
                  {isTicketSoldOut ? (
                    <span className="text-xs font-semibold text-red-400 bg-red-50 px-2 py-0.5 rounded-full">
                      Sold Out
                    </span>
                  ) : lowStock ? (
                    <span className="text-xs font-semibold text-amber-500 bg-amber-50 px-2 py-0.5 rounded-full">
                      Only {ticket.available} left
                    </span>
                  ) : (
                    <span className="text-xs text-[#36454F]/35">
                      {ticket.available} available
                    </span>
                  )}
                </div>
              </div>

              {/* Right — quantity selector */}
              <div className="shrink-0">
                {isTicketSoldOut ? (
                  <div
                    className="px-3 py-1.5 rounded-xl text-xs font-semibold text-gray-300"
                    style={{ border: "1.5px solid #f0f0f0", background: "#fafafa" }}
                  >
                    Unavailable
                  </div>
                ) : (
                  <QuantitySelector
                    value={qty}
                    min={0}
                    max={maxQty}
                    onChange={(val) => updateQuantity(ticket.id, val)}
                    disabled={isTicketSoldOut}
                  />
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* ── Order summary + CTA ── */}
      <div
        className="px-5 py-4 flex flex-col gap-4 mt-auto"
        style={{ borderTop: "1.5px solid #e8f0f0", background: "#fafcfc" }}
      >
        {/* Total row */}
        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-xs text-[#36454F]/40 font-medium">
              {hasSelection
                ? `${totalItems} ticket${totalItems > 1 ? "s" : ""} selected`
                : "No tickets selected"}
            </span>
            {hasSelection && (
              <span className="text-lg font-extrabold text-[#36454F] mt-0.5"
                style={{ letterSpacing: "-0.02em" }}
              >
                {totalPrice === 0
                  ? "Free"
                  : `${totalCurrency}${totalPrice.toLocaleString()}`}
              </span>
            )}
          </div>

          {/* Secure badge */}
          <div className="flex items-center gap-1.5 text-xs text-[#36454F]/30">
            <MdLock className="text-sm" />
            <span>Secure checkout</span>
          </div>
        </div>

        {/* CTA */}
        <Button
          variant={soldOut ? "secondary" : "primary"}
          fullWidth
          disabled={soldOut || !hasSelection}
          onClick={handleCheckout}
        >
          {soldOut
            ? "Sold Out"
            : !hasSelection
            ? "Select Tickets to Continue"
            : `Buy ${totalItems} Ticket${totalItems > 1 ? "s" : ""}`}
        </Button>
      </div>
    </div>
  );
};

export default TicketPurchaseCard;