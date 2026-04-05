"use client";

import React from "react";
import {
  MdPerson,
  MdEmail,
  MdPhone,
  MdPersonAdd,
  MdDelete,
  MdArrowBack,
  MdArrowForward,
  MdSend,
} from "react-icons/md";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

export interface BuyerInfo {
  name: string;
  email: string;
  phone: string;
}

export interface Recipient {
  id: string;
  name: string;
  email: string;
}

interface BuyerInfoFormProps {
  totalQty: number;
  buyer: BuyerInfo;
  onBuyerChange: (field: keyof BuyerInfo, val: string) => void;
  recipients: Recipient[];
  sendToOthers: boolean;
  onToggleSendToOthers: () => void;
  onAddRecipient: () => void;
  onRemoveRecipient: (id: string) => void;
  onRecipientChange: (id: string, field: keyof Omit<Recipient, "id">, val: string) => void;
  onBack: () => void;
  onSubmit: () => void;
  loading?: boolean;
  errors: Record<string, string>;
}

const BuyerInfoForm: React.FC<BuyerInfoFormProps> = ({
  totalQty,
  buyer,
  onBuyerChange,
  recipients,
  sendToOthers,
  onToggleSendToOthers,
  onAddRecipient,
  onRemoveRecipient,
  onRecipientChange,
  onBack,
  onSubmit,
  loading,
  errors,
}) => {
  const canAddMore = recipients.length < totalQty - 1;

  return (
    <div className="flex flex-col flex-1 min-h-0">

      {/* ── Scrollable body ── */}
      <div className="flex-1 overflow-y-auto px-6 py-5 flex flex-col gap-5 min-h-0">

        {/* Buyer info */}
        <div className="flex flex-col gap-3">
          <p className="text-xs font-bold uppercase tracking-widest text-[#36454F]/40">
            Your Information
          </p>
          <Input
            label="Full Name"
            placeholder="Emmanuel Adebayo"
            value={buyer.name}
            onChange={(e) => onBuyerChange("name", e.target.value)}
            iconLeft={<MdPerson />}
            validationState={errors.buyerName ? "error" : buyer.name ? "success" : "default"}
            errorMessage={errors.buyerName}
            fullWidth
          />
          <Input
            label="Email Address"
            type="email"
            placeholder="you@example.com"
            value={buyer.email}
            onChange={(e) => onBuyerChange("email", e.target.value)}
            iconLeft={<MdEmail />}
            validationState={errors.buyerEmail ? "error" : buyer.email ? "success" : "default"}
            errorMessage={errors.buyerEmail}
            helperText="Your ticket confirmation will be sent here"
            fullWidth
          />
          <Input
            label="Phone Number"
            type="tel"
            placeholder="+234 800 000 0000"
            value={buyer.phone}
            onChange={(e) => onBuyerChange("phone", e.target.value)}
            iconLeft={<MdPhone />}
            validationState={errors.buyerPhone ? "error" : buyer.phone ? "success" : "default"}
            errorMessage={errors.buyerPhone}
            fullWidth
          />
        </div>

        {/* Send to others */}
        {totalQty > 1 && (
          <div className="rounded-xl h-full" style={{ border: "1.5px solid #e8f0f0" }}>
            <button
              type="button"
              onClick={onToggleSendToOthers}
              className="w-full flex items-center justify-between px-4 py-3.5 transition-colors duration-150 hover:bg-[#008080]/[0.03] focus:outline-none"
            >
              <div className="flex items-center gap-3">
                <span
                  className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                  style={{ background: "rgba(0,128,128,0.1)" }}
                >
                  <MdSend className="text-[#008080] text-base" />
                </span>
                <div className="text-left">
                  <p className="text-sm font-semibold text-[#36454F]">Send tickets to others</p>
                  <p className="text-xs text-[#36454F]/40 mt-0.5">
                    Deliver tickets to other recipients&apos; emails
                  </p>
                </div>
              </div>
              <div
                className="relative w-11 h-6 rounded-full shrink-0 transition-all duration-300"
                style={{ background: sendToOthers ? "#008080" : "#e2e8f0" }}
              >
                <span
                  className="absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-sm transition-all duration-300"
                  style={{ left: sendToOthers ? "calc(100% - 22px)" : "2px" }}
                />
              </div>
            </button>

            {sendToOthers && (
              <div
                className="flex flex-col gap-3 px-4 pb-4 pt-2 h-full "
                style={{ borderTop: "1px solid #f0f6f6", background: "#fafcfc" }}
              >
                {recipients.map((r, idx) => (
                  <div
                    key={r.id}
                    className="flex flex-col gap-2.5 p-3.5 rounded-xl"
                    style={{ background: "#fff", border: "1.5px solid #e8f0f0" }}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className="text-xs font-bold uppercase tracking-widest px-2 py-0.5 rounded-lg"
                        style={{ background: "rgba(0,128,128,0.08)", color: "#008080" }}
                      >
                        Recipient {idx + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() => onRemoveRecipient(r.id)}
                        className="p-1 rounded-lg text-red-400 hover:bg-red-50 transition-colors focus:outline-none"
                      >
                        <MdDelete className="text-base" />
                      </button>
                    </div>
                    <Input
                      placeholder="Full name"
                      value={r.name}
                      onChange={(e) => onRecipientChange(r.id, "name", e.target.value)}
                      iconLeft={<MdPerson />}
                      validationState={errors[`recipient_name_${idx}`] ? "error" : r.name ? "success" : "default"}
                      errorMessage={errors[`recipient_name_${idx}`]}
                      fullWidth
                    />
                    <Input
                      type="email"
                      placeholder="Email address"
                      value={r.email}
                      onChange={(e) => onRecipientChange(r.id, "email", e.target.value)}
                      iconLeft={<MdEmail />}
                      validationState={errors[`recipient_email_${idx}`] ? "error" : r.email ? "success" : "default"}
                      errorMessage={errors[`recipient_email_${idx}`]}
                      fullWidth
                    />
                  </div>
                ))}

                {canAddMore ? (
                  <button
                    type="button"
                    onClick={onAddRecipient}
                    className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-sm font-semibold transition-all duration-150 focus:outline-none"
                    style={{ border: "1.5px dashed #008080", color: "#008080" }}
                  >
                    <MdPersonAdd className="text-base" />
                    Add Recipient
                  </button>
                ) : (
                  <p className="text-xs text-center text-[#36454F]/35">
                    Maximum recipients reached for this order
                  </p>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* ── Pinned footer ── */}
      <div
        className="shrink-0 px-6 py-4 flex items-center justify-between gap-3"
        style={{ borderTop: "1.5px solid #f0f6f6", background: "#fafcfc" }}
      >
        <Button variant="outline" iconLeft={<MdArrowBack />} onClick={onBack}>
          Back
        </Button>
        <Button
          variant="primary"
          iconRight={<MdArrowForward />}
          loading={loading}
          onClick={onSubmit}
        >
          {loading ? "Processing…" : "Confirm Order"}
        </Button>
      </div>
    </div>
  );
};

export default BuyerInfoForm;