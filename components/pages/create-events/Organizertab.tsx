"use client";

import React from "react";
import { MdPeople, MdEmail, MdPhone, MdLanguage } from "react-icons/md";
import Input from "@/components/ui/Input";
import { EventFormData, EventFormErrors } from "@/types/Eventform.types";

interface OrganizerTabProps {
  form: EventFormData;
  errors: EventFormErrors;
  submitted: boolean;
  loading: boolean;
  onChange: (key: keyof EventFormData, value: any) => void;
}

const OrganizerTab: React.FC<OrganizerTabProps> = ({
  form,
  errors,
  submitted,
  loading,
  onChange,
}) => {
  const inputProps = (key: keyof EventFormData) => ({
    validationState: (errors[key as string]
      ? "error"
      : submitted && form[key]
      ? "success"
      : "default") as any,
    errorMessage: errors[key as string],
    disabled: loading,
    fullWidth: true as const,
  });

  return (
    <div className="flex flex-col gap-4">

      {/* Organiser card */}
      <div
        className="flex items-center gap-3 p-4 rounded-xl"
        style={{ background: "rgba(0,128,128,0.04)", border: "1.5px solid rgba(0,128,128,0.12)" }}
      >
        <span
          className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
          style={{ background: "rgba(0,128,128,0.1)" }}
        >
          <MdPeople className="text-[#008080] text-xl" />
        </span>
        <div>
          <p className="text-sm font-semibold text-[#36454F]">Organizer Details</p>
          <p className="text-xs text-[#36454F]/45 mt-0.5">
            This info will be shown to attendees on the event page
          </p>
        </div>
      </div>

      {/* Name */}
      <div>
        <label className="text-sm font-semibold text-[#36454F] block mb-1.5">
          Organizer / Brand Name <span className="text-red-400">*</span>
        </label>
        <Input
          placeholder="e.g. Afropulse Events"
          value={form.organizerName}
          onChange={(e) => onChange("organizerName", e.target.value)}
          iconLeft={<MdPeople />}
          {...inputProps("organizerName")}
        />
      </div>

      {/* Contact */}
      <div>
        <label className="text-sm font-semibold text-[#36454F] block mb-1.5">
          Contact Email / Phone <span className="text-red-400">*</span>
        </label>
        <Input
          placeholder="info@afropulse.com or +234 800 000 0000"
          value={form.organizerContact}
          onChange={(e) => onChange("organizerContact", e.target.value)}
          iconLeft={<MdEmail />}
          {...inputProps("organizerContact")}
        />
      </div>

      {/* Website */}
      <div>
        <label className="text-sm font-semibold text-[#36454F] block mb-1.5">
          Website / Social Link{" "}
          <span className="text-[#36454F]/30 font-normal text-xs">(optional)</span>
        </label>
        <Input
          type="url"
          placeholder="https://afropulse.com"
          value={form.websiteUrl}
          onChange={(e) => onChange("websiteUrl", e.target.value)}
          iconLeft={<MdLanguage />}
          disabled={loading}
          fullWidth
        />
      </div>
    </div>
  );
};

export default OrganizerTab;