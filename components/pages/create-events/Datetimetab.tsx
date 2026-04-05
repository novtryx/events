"use client";

import React from "react";
import { MdCalendarToday, MdAccessTime } from "react-icons/md";
import Input from "@/components/ui/Input";
import { EventFormData, EventFormErrors } from "@/types/Eventform.types";

interface DateTimeTabProps {
  form: EventFormData;
  errors: EventFormErrors;
  submitted: boolean;
  loading: boolean;
  onChange: (key: keyof EventFormData, value: any) => void;
}

const DateTimeTab: React.FC<DateTimeTabProps> = ({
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
    <div className="flex flex-col gap-6">

      {/* Start */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <span
            className="w-1.5 h-4 rounded-full"
            style={{ background: "#008080" }}
          />
          <p className="text-xs font-bold uppercase tracking-widest text-[#36454F]/50">
            Start
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs font-semibold text-[#36454F]/60 block mb-1.5">Date</label>
            <Input
              type="date"
              value={form.startDate}
              onChange={(e) => onChange("startDate", e.target.value)}
              iconLeft={<MdCalendarToday />}
              {...inputProps("startDate")}
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-[#36454F]/60 block mb-1.5">Time</label>
            <Input
              type="time"
              value={form.startTime}
              onChange={(e) => onChange("startTime", e.target.value)}
              iconLeft={<MdAccessTime />}
              {...inputProps("startTime")}
            />
          </div>
        </div>
        {(errors.startDate || errors.startTime) && (
          <p className="text-xs text-red-500">{errors.startDate ?? errors.startTime}</p>
        )}
      </div>

      {/* Connector line */}
      <div className="flex items-center gap-3 pl-1">
        <div
          className="w-0.5 h-8 rounded-full ml-[2px]"
          style={{ background: "rgba(0,128,128,0.2)" }}
        />
        <span className="text-xs text-[#36454F]/30 font-medium">to</span>
      </div>

      {/* End */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <span
            className="w-1.5 h-4 rounded-full"
            style={{ background: "#36454F" }}
          />
          <p className="text-xs font-bold uppercase tracking-widest text-[#36454F]/50">
            End
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs font-semibold text-[#36454F]/60 block mb-1.5">Date</label>
            <Input
              type="date"
              value={form.endDate}
              onChange={(e) => onChange("endDate", e.target.value)}
              iconLeft={<MdCalendarToday />}
              {...inputProps("endDate")}
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-[#36454F]/60 block mb-1.5">Time</label>
            <Input
              type="time"
              value={form.endTime}
              onChange={(e) => onChange("endTime", e.target.value)}
              iconLeft={<MdAccessTime />}
              {...inputProps("endTime")}
            />
          </div>
        </div>
        {(errors.endDate || errors.endTime) && (
          <p className="text-xs text-red-500">{errors.endDate ?? errors.endTime}</p>
        )}
      </div>
    </div>
  );
};

export default DateTimeTab;