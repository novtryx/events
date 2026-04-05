"use client";

import React, { useState } from "react";
import { MdConfirmationNumber, MdCheck } from "react-icons/md";
import Modal from "@/components/ui/Modal";
import TicketSelector, { TicketType } from "./TicketSelector";
import BuyerInfoForm, { BuyerInfo, Recipient } from "./BuyerInfoForm";

// ─── Types ────────────────────────────────────────────────────────────────────

interface TicketCheckoutFlowProps {
  isOpen: boolean;
  onClose: () => void;
  eventTitle: string;
  tickets: TicketType[];
  currency?: string;
  onConfirm?: (order: {
    selections: { ticketId: string; quantity: number }[];
    buyer: BuyerInfo;
    recipients: Recipient[];
    sendToOthers: boolean;
  }) => Promise<void> | void;
}

const newRecipient = (): Recipient => ({
  id: crypto.randomUUID(),
  name: "",
  email: "",
});

// ─── Step bar ─────────────────────────────────────────────────────────────────

const StepBar: React.FC<{ step: 1 | 2 }> = ({ step }) => (
  <div className="flex items-center gap-2 px-6 py-4 shrink-0" style={{ borderBottom: "1px solid #f0f6f6" }}>
    {[
      { n: 1, label: "Select Tickets" },
      { n: 2, label: "Your Details" },
    ].map(({ n, label }, i) => {
      const done = step > n;
      const active = step === n;
      return (
        <React.Fragment key={n}>
          <div className="flex items-center gap-2">
            <span
              className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300"
              style={{
                background: done || active ? "#008080" : "#f0f4f4",
                color: done || active ? "#fff" : "#36454F80",
              }}
            >
              {done ? <MdCheck className="text-xs" /> : n}
            </span>
            <span
              className="text-xs font-semibold"
              style={{ color: active ? "#008080" : done ? "#36454F" : "#36454F60" }}
            >
              {label}
            </span>
          </div>
          {i === 0 && (
            <div
              className="flex-1 h-[1.5px] rounded-full transition-all duration-500"
              style={{ background: step === 2 ? "#008080" : "#f0f4f4" }}
            />
          )}
        </React.Fragment>
      );
    })}
  </div>
);

// ─── TicketCheckoutFlow ───────────────────────────────────────────────────────

const TicketCheckoutFlow: React.FC<TicketCheckoutFlowProps> = ({
  isOpen,
  onClose,
  eventTitle,
  tickets,
  currency = "₦",
  onConfirm,
}) => {
  const [step, setStep] = useState<1 | 2>(1);
  const [selectedTicketId, setSelectedTicketId] = useState<string | null>(null);
  const [selectedQty, setSelectedQty] = useState(1);
  const [buyer, setBuyer] = useState<BuyerInfo>({ name: "", email: "", phone: "" });
  const [sendToOthers, setSendToOthers] = useState(false);
  const [recipients, setRecipients] = useState<Recipient[]>([newRecipient()]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const totalQty = selectedTicketId ? selectedQty : 0;

  const reset = () => {
    setStep(1);
    setSelectedTicketId(null);
    setSelectedQty(1);
    setBuyer({ name: "", email: "", phone: "" });
    setSendToOthers(false);
    setRecipients([newRecipient()]);
    setErrors({});
  };

  const handleClose = () => { reset(); onClose(); };

  const validateStep2 = (): Record<string, string> => {
    const e: Record<string, string> = {};
    if (!buyer.name.trim()) e.buyerName = "Full name is required";
    if (!buyer.email.trim()) e.buyerEmail = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(buyer.email))
      e.buyerEmail = "Enter a valid email";
    if (!buyer.phone.trim()) e.buyerPhone = "Phone number is required";
    if (sendToOthers) {
      recipients.forEach((r, i) => {
        if (!r.name.trim()) e[`recipient_name_${i}`] = "Name is required";
        if (!r.email.trim()) e[`recipient_email_${i}`] = "Email is required";
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(r.email))
          e[`recipient_email_${i}`] = "Enter a valid email";
      });
    }
    return e;
  };

  const handleSubmit = async () => {
    const errs = validateStep2();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setErrors({});
    setLoading(true);
    try {
      await onConfirm?.({
        selections: selectedTicketId
          ? [{ ticketId: selectedTicketId, quantity: selectedQty }]
          : [],
        buyer,
        recipients: sendToOthers ? recipients : [],
        sendToOthers,
      });
      reset();
      onClose();
    } catch (err: any) {
      setErrors({ general: err?.message ?? "Something went wrong. Please try again." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      size="md"
      closeOnOutsideClick={!loading}
      noPadding
    >
      <div className="flex flex-col flex-1 overflow-hidden" style={{ minHeight: 0 }}>
        {/* Header */}
        <div
          className="px-6 py-4 flex items-center gap-3 shrink-0"
          style={{ background: "#008080" }}
        >
          <span className="w-8 h-8 rounded-lg bg-white/15 flex items-center justify-center shrink-0">
            <MdConfirmationNumber className="text-white text-base" />
          </span>
          <div className="flex-1 min-w-0">
            <p className="text-white font-bold text-sm truncate">{eventTitle}</p>
            <p className="text-white/60 text-xs mt-0.5">Ticket Checkout</p>
          </div>
        </div>

        {/* Step bar */}
        <StepBar step={step} />

        {/* Step content */}
        {step === 1 ? (
          <TicketSelector
            tickets={tickets}
            currency={currency}
            onNext={(ticketId, qty) => {
              setSelectedTicketId(ticketId);
              setSelectedQty(qty);
              setStep(2);
            }}
          />
        ) : (
          <div className="flex flex-col flex-1 min-h-0">
            <BuyerInfoForm
              totalQty={totalQty}
              buyer={buyer}
              onBuyerChange={(field, val) => {
                setBuyer((p) => ({ ...p, [field]: val }));
                setErrors((p) => ({ ...p, [`buyer${field.charAt(0).toUpperCase() + field.slice(1)}`]: "" }));
              }}
              recipients={recipients}
              sendToOthers={sendToOthers}
              onToggleSendToOthers={() => {
                setSendToOthers((p) => !p);
                if (recipients.length === 0) setRecipients([newRecipient()]);
              }}
              onAddRecipient={() => setRecipients((p) => [...p, newRecipient()])}
              onRemoveRecipient={(id) =>
                setRecipients((p) => {
                  const next = p.filter((r) => r.id !== id);
                  return next.length === 0 ? [newRecipient()] : next;
                })
              }
              onRecipientChange={(id, field, val) =>
                setRecipients((p) =>
                  p.map((r) => (r.id === id ? { ...r, [field]: val } : r))
                )
              }
              onBack={() => { setStep(1); setErrors({}); }}
              onSubmit={handleSubmit}
              loading={loading}
              errors={errors}
            />
          </div>
        )}
      </div>
    </Modal>
  );
};

export default TicketCheckoutFlow;