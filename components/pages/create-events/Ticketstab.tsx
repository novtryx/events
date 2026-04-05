"use client";

import React from "react";
import { MdConfirmationNumber, MdAttachMoney, MdPeople, MdDelete, MdAdd } from "react-icons/md";
import Input from "@/components/ui/Input";
import { EventFormData, EventFormErrors, TicketTier, newTicket, AGE_RESTRICTIONS } from "@/types/Eventform.types";

interface TicketsTabProps {
  form: EventFormData;
  errors: EventFormErrors;
  loading: boolean;
  onChange: (key: keyof EventFormData, value: any) => void;
}

const TicketsTab: React.FC<TicketsTabProps> = ({
  form,
  errors,
  loading,
  onChange,
}) => {
  const updateTicket = (id: string, key: keyof TicketTier, value: string) => {
    onChange(
      "tickets",
      form.tickets.map((t) => (t.id === id ? { ...t, [key]: value } : t))
    );
  };

  const addTicket = () => {
    onChange("tickets", [...form.tickets, newTicket()]);
  };

  const removeTicket = (id: string) => {
    onChange(
      "tickets",
      form.tickets.filter((t) => t.id !== id)
    );
  };

  return (
    <div className="flex flex-col gap-5">

      {errors.tickets && (
        <div
          className="px-4 py-3 rounded-xl text-sm text-red-600"
          style={{ background: "rgba(239,68,68,0.06)", border: "1px solid rgba(239,68,68,0.15)" }}
        >
          {errors.tickets}
        </div>
      )}

      {/* Age restriction */}
      <div>
        <label className="text-sm font-semibold text-[#36454F] block mb-1.5">Age Restriction</label>
        <div className="flex flex-wrap gap-2">
          {AGE_RESTRICTIONS.map((age) => (
            <button
              key={age}
              type="button"
              onClick={() => onChange("ageRestriction", age)}
              disabled={loading}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-150"
              style={{
                background: form.ageRestriction === age ? "#008080" : "rgba(0,128,128,0.08)",
                color: form.ageRestriction === age ? "#fff" : "#008080",
                border: `1.5px solid ${form.ageRestriction === age ? "#008080" : "rgba(0,128,128,0.2)"}`,
              }}
            >
              {age}
            </button>
          ))}
        </div>
      </div>

      <div className="border-t border-dashed border-gray-100" />

      {/* Ticket tiers */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <p className="text-sm font-bold text-[#36454F]">Ticket Tiers</p>
          <span className="text-xs text-[#36454F]/40">{form.tickets.length} tier{form.tickets.length !== 1 ? "s" : ""}</span>
        </div>

        {form.tickets.map((ticket, idx) => (
          <div
            key={ticket.id}
            className="flex flex-col gap-3 p-4 rounded-xl"
            style={{ background: "#f7fbfb", border: "1.5px solid #e8f0f0" }}
          >
            {/* Tier header */}
            <div className="flex items-center justify-between">
              <span
                className="text-xs font-bold uppercase tracking-widest px-2.5 py-1 rounded-lg"
                style={{ background: "rgba(0,128,128,0.1)", color: "#008080" }}
              >
                Tier {idx + 1}
              </span>
              {form.tickets.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeTicket(ticket.id)}
                  disabled={loading}
                  className="p-1.5 rounded-lg text-red-400 hover:bg-red-50 transition-colors"
                >
                  <MdDelete className="text-base" />
                </button>
              )}
            </div>

            {/* Name */}
            <div>
              <label className="text-xs font-semibold text-[#36454F]/60 block mb-1.5">Ticket Name</label>
              <Input
                placeholder="e.g. Early Bird, VIP, Regular"
                value={ticket.name}
                onChange={(e) => updateTicket(ticket.id, "name", e.target.value)}
                iconLeft={<MdConfirmationNumber />}
                validationState={errors[`ticket_name_${idx}`] ? "error" : "default"}
                errorMessage={errors[`ticket_name_${idx}`]}
                disabled={loading}
                fullWidth
              />
            </div>

            {/* Price + Qty */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-[#36454F]/60 block mb-1.5">
                  Price (₦) — blank = free
                </label>
                <Input
                  type="number"
                  placeholder="0"
                  min="0"
                  value={ticket.price}
                  onChange={(e) => updateTicket(ticket.id, "price", e.target.value)}
                  iconLeft={<MdAttachMoney />}
                  validationState={errors[`ticket_price_${idx}`] ? "error" : "default"}
                  errorMessage={errors[`ticket_price_${idx}`]}
                  disabled={loading}
                  fullWidth
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-[#36454F]/60 block mb-1.5">Quantity</label>
                <Input
                  type="number"
                  placeholder="100"
                  min="1"
                  value={ticket.quantity}
                  onChange={(e) => updateTicket(ticket.id, "quantity", e.target.value)}
                  iconLeft={<MdPeople />}
                  validationState={errors[`ticket_qty_${idx}`] ? "error" : "default"}
                  errorMessage={errors[`ticket_qty_${idx}`]}
                  disabled={loading}
                  fullWidth
                />
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="text-xs font-semibold text-[#36454F]/60 block mb-1.5">
                Description{" "}
                <span className="text-[#36454F]/30 font-normal">(optional)</span>
              </label>
              <Input
                placeholder="e.g. Includes backstage access and meet & greet"
                value={ticket.description}
                onChange={(e) => updateTicket(ticket.id, "description", e.target.value)}
                disabled={loading}
                fullWidth
              />
            </div>
          </div>
        ))}

        {/* Add tier */}
        <button
          type="button"
          onClick={addTicket}
          disabled={loading}
          className="flex items-center justify-center gap-2 w-full py-3 rounded-xl text-sm font-semibold transition-all duration-150 hover:bg-[#008080]/8 disabled:opacity-40"
          style={{ border: "1.5px dashed #008080", color: "#008080" }}
        >
          <MdAdd className="text-lg" />
          Add Ticket Tier
        </button>
      </div>
    </div>
  );
};

export default TicketsTab;