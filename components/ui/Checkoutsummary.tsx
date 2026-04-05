"use client";

import React, { useMemo } from "react";
import {
  MdConfirmationNumber,
  MdLock,
  MdLocalOffer,
  MdReceipt,
  MdArrowForward,
} from "react-icons/md";
import Button from "@/components/ui/Button";



//usage

// {/* <CheckoutSummary
//   tickets={[
//     { id: "early-bird", name: "Early Bird", price: 3000, quantity: 2 },
//     { id: "vip", name: "VIP Access", price: 15000, quantity: 1 },
//   ]}
//   serviceFeePercent={5}
//   discount={{ code: "LAGOS25", amount: 1000 }}
//   onConfirm={({ total }) =>console.log(total)}
//   loading={open}
// />

// {/* Free event */}
// <CheckoutSummary
//   tickets={[{ id: "free", name: "General Admission", price: "free", quantity: 2 }]}
//   onConfirm={() => console.log("lll")}
// />
// // ─── Types ──────────────────────────────────────────────────────────────────── */}

export interface CheckoutTicketItem {
  id: string | number;
  name: string;
  price: number | "free";
  quantity: number;
  currency?: string;
}

interface CheckoutSummaryProps {
  tickets: CheckoutTicketItem[];
  serviceFeePercent?: number;
  discount?: {
    code: string;
    amount: number;
  };
  currency?: string;
  onConfirm?: (summary: {
    subtotal: number;
    serviceFee: number;
    discount: number;
    total: number;
  }) => void;
  loading?: boolean;
  className?: string;
}

// ─── Divider ──────────────────────────────────────────────────────────────────

const Divider = () => (
  <div className="w-full border-t border-dashed border-gray-100" />
);

// ─── Row ──────────────────────────────────────────────────────────────────────

const Row: React.FC<{
  label: React.ReactNode;
  value: React.ReactNode;
  muted?: boolean;
  bold?: boolean;
  accent?: boolean;
}> = ({ label, value, muted, bold, accent }) => (
  <div className="flex items-center justify-between gap-4">
    <span
      className={[
        "text-sm",
        muted ? "text-[#36454F]/40" : "text-[#36454F]/70",
        bold ? "font-semibold" : "font-normal",
      ].join(" ")}
    >
      {label}
    </span>
    <span
      className={[
        "text-sm tabular-nums",
        accent ? "text-[#008080] font-semibold" : "",
        bold ? "font-bold text-[#36454F]" : "text-[#36454F]/70",
      ].join(" ")}
    >
      {value}
    </span>
  </div>
);

// ─── CheckoutSummary ──────────────────────────────────────────────────────────

const CheckoutSummary: React.FC<CheckoutSummaryProps> = ({
  tickets,
  serviceFeePercent = 5,
  discount,
  currency = "₦",
  onConfirm,
  loading = false,
  className = "",
}) => {
  const fmt = (amount: number) =>
    amount === 0 ? "Free" : `${currency}${amount.toLocaleString()}`;

  const lineItems = tickets.filter((t) => t.quantity > 0);

  const subtotal = useMemo(
    () =>
      lineItems.reduce((sum, t) => {
        if (t.price === "free" || t.price === 0) return sum;
        return sum + Number(t.price) * t.quantity;
      }, 0),
    [lineItems]
  );

  const serviceFee = useMemo(
    () => Math.round(subtotal * (serviceFeePercent / 100)),
    [subtotal, serviceFeePercent]
  );

  const discountAmount = discount?.amount ?? 0;

  const total = useMemo(
    () => Math.max(0, subtotal + serviceFee - discountAmount),
    [subtotal, serviceFee, discountAmount]
  );

  const totalItems = lineItems.reduce((sum, t) => sum + t.quantity, 0);
  const isAllFree = subtotal === 0;

  return (
    <div
      className={["w-full bg-white rounded-2xl overflow-hidden flex flex-col", className].join(" ")}
      style={{
        border: "1.5px solid #e8f0f0",
        boxShadow: "0 4px 24px rgba(0,128,128,0.07)",
      }}
    >
      {/* ── Header ── */}
      <div
        className="px-5 py-4 flex items-center gap-2.5"
        style={{
          background: "linear-gradient(135deg, #008080 0%, #36454F 100%)",
        }}
      >
        <MdReceipt className="text-white/80 text-xl shrink-0" />
        <h2 className="text-white font-bold text-sm tracking-wide">
          Order Summary
        </h2>
        {totalItems > 0 && (
          <span
            className="ml-auto text-xs font-bold px-2 py-0.5 rounded-full"
            style={{ background: "rgba(255,255,255,0.15)", color: "white" }}
          >
            {totalItems} ticket{totalItems > 1 ? "s" : ""}
          </span>
        )}
      </div>

      <div className="flex flex-col gap-4 px-5 py-5">
        {/* ── Ticket line items ── */}
        {lineItems.length === 0 ? (
          <div className="flex flex-col items-center gap-2 py-6 text-center">
            <MdConfirmationNumber className="text-2xl text-gray-200" />
            <p className="text-sm text-[#36454F]/30 font-medium">
              No tickets selected
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-2.5">
            {lineItems.map((ticket) => {
              const lineTotal =
                ticket.price === "free" || ticket.price === 0
                  ? 0
                  : Number(ticket.price) * ticket.quantity;

              return (
                <div
                  key={ticket.id}
                  className="flex items-start justify-between gap-3"
                >
                  {/* Left */}
                  <div className="flex items-start gap-2 flex-1 min-w-0">
                    <span
                      className="mt-0.5 w-5 h-5 rounded-md flex items-center justify-center shrink-0 text-xs font-bold"
                      style={{
                        background: "rgba(0,128,128,0.1)",
                        color: "#008080",
                      }}
                    >
                      {ticket.quantity}
                    </span>
                    <span className="text-sm text-[#36454F]/80 font-medium leading-snug truncate">
                      {ticket.name}
                    </span>
                  </div>

                  {/* Right */}
                  <span className="text-sm font-semibold text-[#36454F] tabular-nums shrink-0">
                    {lineTotal === 0 ? "Free" : fmt(lineTotal)}
                  </span>
                </div>
              );
            })}
          </div>
        )}

        {lineItems.length > 0 && (
          <>
            <Divider />

            {/* ── Price breakdown ── */}
            <div className="flex flex-col gap-2.5">
              <Row
                label="Subtotal"
                value={isAllFree ? "Free" : fmt(subtotal)}
              />

              <Row
                label={
                  <span className="flex items-center gap-1.5">
                    Service fee
                    <span
                      className="text-xs px-1.5 py-0.5 rounded-md font-medium"
                      style={{
                        background: "rgba(0,128,128,0.08)",
                        color: "#008080",
                      }}
                    >
                      {serviceFeePercent}%
                    </span>
                  </span>
                }
                value={isAllFree ? "—" : fmt(serviceFee)}
                muted
              />

              {discount && (
                <Row
                  label={
                    <span className="flex items-center gap-1.5">
                      <MdLocalOffer className="text-sm text-emerald-500" />
                      <span className="text-emerald-600 font-semibold">
                        {discount.code}
                      </span>
                    </span>
                  }
                  value={`− ${fmt(discountAmount)}`}
                  accent
                />
              )}
            </div>

            <Divider />

            {/* ── Total ── */}
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-[#36454F]">Total</span>
              <div className="flex flex-col items-end">
                <span
                  className="text-xl font-extrabold"
                  style={{
                    color: "#008080",
                    letterSpacing: "-0.02em",
                  }}
                >
                  {total === 0 ? "Free" : fmt(total)}
                </span>
                {!isAllFree && (
                  <span className="text-xs text-[#36454F]/30 mt-0.5">
                    incl. all fees
                  </span>
                )}
              </div>
            </div>

            {/* ── Confirm CTA ── */}
            <Button
              variant="primary"
              fullWidth
              loading={loading}
              disabled={lineItems.length === 0}
              iconRight={!loading ? <MdArrowForward /> : undefined}
              onClick={() =>
                onConfirm?.({ subtotal, serviceFee, discount: discountAmount, total })
              }
            >
              {total === 0 ? "Confirm Free Tickets" : `Pay ${fmt(total)}`}
            </Button>

            {/* ── Secure note ── */}
            <div className="flex items-center justify-center gap-1.5 text-xs text-[#36454F]/30 -mt-1">
              <MdLock className="text-sm" />
              <span>Secured by SSL encryption</span>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default CheckoutSummary;