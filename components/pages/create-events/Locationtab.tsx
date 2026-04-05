"use client";

import React from "react";
import { MdLocationOn, MdMap } from "react-icons/md";
import Input from "@/components/ui/Input";
import { EventFormData, EventFormErrors } from "@/types/Eventform.types";

interface LocationTabProps {
  form: EventFormData;
  errors: EventFormErrors;
  submitted: boolean;
  loading: boolean;
  onChange: (key: keyof EventFormData, value: any) => void;
}

const LocationTab: React.FC<LocationTabProps> = ({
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

      {/* Venue */}
      <div>
        <label className="text-sm font-semibold text-[#36454F] block mb-1.5">
          Venue Name <span className="text-red-400">*</span>
        </label>
        <Input
          placeholder="e.g. Eko Hotel & Suites"
          value={form.venueName}
          onChange={(e) => onChange("venueName", e.target.value)}
          iconLeft={<MdMap />}
          {...inputProps("venueName")}
        />
      </div>

      {/* Street address */}
      <div>
        <label className="text-sm font-semibold text-[#36454F] block mb-1.5">
          Street Address <span className="text-red-400">*</span>
        </label>
        <Input
          placeholder="e.g. Plot 1415 Adetokunbo Ademola St"
          value={form.address}
          onChange={(e) => onChange("address", e.target.value)}
          iconLeft={<MdLocationOn />}
          {...inputProps("address")}
        />
      </div>

      {/* City / State */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-sm font-semibold text-[#36454F] block mb-1.5">
            City <span className="text-red-400">*</span>
          </label>
          <Input
            placeholder="Lagos"
            value={form.city}
            onChange={(e) => onChange("city", e.target.value)}
            {...inputProps("city")}
          />
        </div>
        <div>
          <label className="text-sm font-semibold text-[#36454F] block mb-1.5">State</label>
          <Input
            placeholder="Lagos State"
            value={form.state}
            onChange={(e) => onChange("state", e.target.value)}
            disabled={loading}
            fullWidth
          />
        </div>
      </div>

      {/* Capacity */}
      <div>
        <label className="text-sm font-semibold text-[#36454F] block mb-1.5">
          Total Capacity{" "}
          <span className="text-[#36454F]/30 font-normal text-xs">(optional)</span>
        </label>
        <Input
          type="number"
          placeholder="500"
          min="1"
          value={form.capacity}
          onChange={(e) => onChange("capacity", e.target.value)}
          iconLeft={<MdLocationOn />}
          disabled={loading}
          fullWidth
        />
      </div>
    </div>
  );
};

export default LocationTab;