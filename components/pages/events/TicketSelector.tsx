"use client";

import React, { useState } from "react";
import { MdConfirmationNumber, MdAdd, MdRemove, MdArrowForward, MdCheck } from "react-icons/md";
import Button from "@/components/ui/Button";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface TicketType {
  id: string;
  name: string;
  price: number | "free";
  available: number;
  description?: string;
  currency?: string;
}

interface TicketSelectorProps {
  tickets: TicketType[];
  currency?: string;
  onNext: (ticketId: string, quantity: number) => void;
}

const MAX_QTY = 5;

const fmt = (price: number | "free", currency = "₦") =>
  price === "free" || price === 0
    ? "Free"
    : `${currency}${Number(price).toLocaleString()}`;

// ─── TicketSelector ───────────────────────────────────────────────────────────

const TicketSelector: React.FC<TicketSelectorProps> = ({
  tickets,
  currency = "₦",
  onNext,
}) => {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [qty, setQty] = useState(1);

  const selected = tickets.find((t) => t.id === selectedId) ?? null;
  const max = selected ? Math.min(selected.available, MAX_QTY) : MAX_QTY;

  const handleSelect = (ticket: TicketType) => {
    if (ticket.available === 0) return;
    setSelectedId(ticket.id);
    setQty(1); // reset qty when switching
  };

  const totalPrice =
    selected && selected.price !== "free" && selected.price !== 0
      ? Number(selected.price) * qty
      : 0;

  return (
    <div className="flex flex-col flex-1 overflow-hidden" style={{ minHeight: 0 }}>

      {/* Ticket list */}
      <div className="flex flex-col divide-y divide-gray-50 px-6 py-2 overflow-y-auto flex-1">
        {tickets.map((ticket) => {
          const isSelected = ticket.id === selectedId;
          const soldOut = ticket.available === 0;
          const isFree = ticket.price === "free" || ticket.price === 0;
          const lowStock = !soldOut && ticket.available <= 10;

          return (
            <div key={ticket.id} className="flex flex-col py-3 gap-3">
              {/* Ticket row — click to select */}
              <button
                type="button"
                disabled={soldOut}
                onClick={() => handleSelect(ticket)}
                className="flex items-center justify-between gap-4 w-full text-left focus:outline-none group"
              >
                {/* Left — radio + info */}
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  {/* Radio circle */}
                  <span
                    className="w-5 h-5 rounded-full shrink-0 flex items-center justify-center transition-all duration-200 border-2"
                    style={{
                      borderColor: isSelected ? "#008080" : soldOut ? "#e2e8f0" : "#d1d5db",
                      background: isSelected ? "#008080" : "transparent",
                    }}
                  >
                    {isSelected && <MdCheck className="text-white text-xs" />}
                  </span>

                  {/* Info */}
                  <div className="flex flex-col gap-0.5 min-w-0">
                    <span
                      className="text-sm font-semibold truncate transition-colors duration-150"
                      style={{ color: soldOut ? "#94a3b8" : isSelected ? "#008080" : "#36454F" }}
                    >
                      {ticket.name}
                    </span>
                    {ticket.description && (
                      <span className="text-xs text-[#36454F]/45 truncate">
                        {ticket.description}
                      </span>
                    )}
                  </div>
                </div>

                {/* Right — price + badge */}
                <div className="flex flex-col items-end gap-1 shrink-0">
                  <span
                    className="text-sm font-bold"
                    style={{ color: soldOut ? "#94a3b8" : isFree ? "#008080" : "#36454F" }}
                  >
                    {fmt(ticket.price, ticket.currency ?? currency)}
                  </span>
                  {soldOut ? (
                    <span className="text-xs font-semibold text-red-400 bg-red-50 px-2 py-0.5 rounded-full">
                      Sold Out
                    </span>
                  ) : lowStock ? (
                    <span className="text-xs font-semibold text-amber-500 bg-amber-50 px-2 py-0.5 rounded-full">
                      {ticket.available} left
                    </span>
                  ) : null}
                </div>
              </button>

              {/* Quantity selector — only shows when this ticket is selected */}
              {isSelected && (
                <div
                  className="flex items-center justify-between px-4 py-3 rounded-xl ml-8"
                  style={{ background: "rgba(0,128,128,0.05)", border: "1.5px solid rgba(0,128,128,0.15)" }}
                >
                  <span className="text-xs font-semibold text-[#36454F]/60">
                    How many tickets?
                  </span>

                  <div
                    className="flex items-center gap-1 rounded-xl px-1 py-1"
                    style={{ border: "1.5px solid #e8f0f0", background: "#fff" }}
                  >
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      disabled={qty <= 1}
                      className="w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-150 focus:outline-none"
                      style={{ color: qty > 1 ? "#008080" : "#cbd5e1" }}
                    >
                      <MdRemove className="text-base" />
                    </button>
                    <span
                      className="w-7 text-center text-sm font-bold tabular-nums"
                      style={{ color: "#008080" }}
                    >
                      {qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.min(max, q + 1))}
                      disabled={qty >= max}
                      className="w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-150 focus:outline-none"
                      style={{ color: qty < max ? "#008080" : "#cbd5e1" }}
                    >
                      <MdAdd className="text-base" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Max note */}
      <p className="px-6 pb-2 text-xs text-[#36454F]/35 flex items-center gap-1.5">
        <MdConfirmationNumber className="text-sm" />
        Max {MAX_QTY} tickets per order
      </p>

      {/* Footer */}
      <div
        className="px-6 py-4 flex items-center justify-between gap-4"
        style={{ borderTop: "1.5px solid #f0f6f6", background: "#fafcfc" }}
      >
        <div className="flex flex-col">
          <span className="text-xs text-[#36454F]/40">
            {selected
              ? `${qty} × ${selected.name}`
              : "No ticket selected"}
          </span>
          {selected && (
            <span
              className="text-lg font-extrabold"
              style={{ color: "#36454F", letterSpacing: "-0.02em" }}
            >
              {totalPrice === 0 ? "Free" : fmt(totalPrice, currency)}
            </span>
          )}
        </div>

        <Button
          variant="primary"
          iconRight={<MdArrowForward />}
          disabled={!selectedId}
          onClick={() => selectedId && onNext(selectedId, qty)}
        >
          Next
        </Button>
      </div>
    </div>
  );
};

export default TicketSelector;