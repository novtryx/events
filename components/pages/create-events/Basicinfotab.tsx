"use client";

import React from "react";
import { MdTitle, MdCategory } from "react-icons/md";
import Input from "@/components/ui/Input";
import { EventFormData, EventFormErrors, EVENT_CATEGORIES } from "@/types/Eventform.types";

interface BasicInfoTabProps {
  form: EventFormData;
  errors: EventFormErrors;
  submitted: boolean;
  loading: boolean;
  onChange: (key: keyof EventFormData, value: any) => void;
}

const BasicInfoTab: React.FC<BasicInfoTabProps> = ({
  form,
  errors,
  submitted,
  loading,
  onChange,
}) => {
  return (
    <div className="flex flex-col gap-5">

      {/* Title */}
      <div>
        <label className="text-sm font-semibold text-[#36454F] block mb-1.5">
          Event Title <span className="text-red-400">*</span>
        </label>
        <Input
          placeholder="e.g. Afrobeats Night Lagos 2025"
          value={form.title}
          onChange={(e) => onChange("title", e.target.value)}
          iconLeft={<MdTitle />}
          validationState={errors.title ? "error" : submitted && form.title ? "success" : "default"}
          errorMessage={errors.title}
          disabled={loading}
          fullWidth
        />
      </div>

      {/* Category */}
      <div>
        <label className="text-sm font-semibold text-[#36454F] block mb-1.5">
          Category <span className="text-red-400">*</span>
        </label>
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#36454F]/40 text-base pointer-events-none z-10">
            <MdCategory />
          </span>
          <select
            value={form.category}
            onChange={(e) => onChange("category", e.target.value)}
            disabled={loading}
            className="w-full h-10 pl-9 pr-4 text-sm rounded-lg bg-white appearance-none outline-none"
            style={{
              border: `1.5px solid ${
                errors.category ? "#ef4444" : submitted && form.category ? "#10b981" : "#d1d5db"
              }`,
              color: form.category ? "#1e293b" : "#94a3b8",
            }}
          >
            <option value="" disabled>Select a category</option>
            {EVENT_CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
        {errors.category && (
          <p className="text-xs text-red-500 mt-1.5">{errors.category}</p>
        )}
      </div>

      {/* Description */}
      <div>
        <label className="text-sm font-semibold text-[#36454F] block mb-1.5">
          Description <span className="text-red-400">*</span>
        </label>
        <textarea
          value={form.description}
          onChange={(e) => onChange("description", e.target.value)}
          disabled={loading}
          rows={5}
          placeholder="Tell attendees what to expect — performers, schedule, vibe, dress code hints..."
          className="w-full px-3 py-2.5 text-sm rounded-lg resize-none outline-none placeholder:text-gray-300"
          style={{
            border: `1.5px solid ${
              errors.description ? "#ef4444" : submitted && form.description ? "#10b981" : "#d1d5db"
            }`,
            color: "#1e293b",
          }}
        />
        <div className="flex items-center justify-between mt-1">
          {errors.description ? (
            <p className="text-xs text-red-500">{errors.description}</p>
          ) : (
            <span />
          )}
          <span
            className="text-xs ml-auto"
            style={{ color: form.description.length >= 20 ? "#008080" : "#94a3b8" }}
          >
            {form.description.length} / 20 min
          </span>
        </div>
      </div>

      {/* Dress code */}
      <div>
        <label className="text-sm font-semibold text-[#36454F] block mb-1.5">
          Dress Code{" "}
          <span className="text-[#36454F]/30 font-normal text-xs">(optional)</span>
        </label>
        <Input
          placeholder="e.g. Smart casual, All white, African attire..."
          value={form.dresscode}
          onChange={(e) => onChange("dresscode", e.target.value)}
          disabled={loading}
          fullWidth
        />
      </div>
    </div>
  );
};

export default BasicInfoTab;