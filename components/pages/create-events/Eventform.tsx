"use client";

import React, { useState } from "react";
import { MdConfirmationNumber, MdArrowForward, MdArrowBack, MdCheck, MdWarning } from "react-icons/md";
import Button from "@/components/ui/Button";
import BasicInfoTab from "./Basicinfotab";
import BannerTab from "./Bannertab";
import DateTimeTab from "./Datetimetab";
import LocationTab from "./Locationtab";
import TicketsTab from "./Ticketstab";
import OrganizerTab from "./Organizertab";
import {
  EventFormData,
  EventFormErrors,
  TABS,
  TabId,
  newTicket,
  validateEventForm,
} from "@/types/Eventform.types";

interface EventFormProps {
  onSubmit?: (data: EventFormData) => Promise<void> | void;
  loading?: boolean;
  className?: string;
}

const INITIAL_FORM: EventFormData = {
  title: "",
  description: "",
  category: "",
  banner: null,
  venueName: "",
  address: "",
  city: "",
  state: "",
  startDate: "",
  startTime: "",
  endDate: "",
  endTime: "",
  organizerName: "",
  organizerContact: "",
  websiteUrl: "",
  capacity: "",
  ageRestriction: "All Ages",
  dresscode: "",
  tickets: [newTicket()],
};


const ProgressBar: React.FC<{ current: number; total: number }> = ({ current, total }) => {
  const pct = Math.round(((current + 1) / total) * 100);
  return (
    <div className="px-6 pt-5 pb-3">
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-xs text-gray-500 font-medium">
          Step {current + 1} of {total}
        </span>
        <span className="text-xs font-bold text-[#008080]">{pct}%</span>
      </div>
      <div className="h-1 rounded-full bg-gray-100 overflow-hidden">
        <div className="h-full rounded-full transition-all duration-500" style={{ width: `${pct}%`, background: "#008080" }} />
      </div>
    </div>
  );
};

const EventForm: React.FC<EventFormProps> = ({ onSubmit, loading = false, className = "" }) => {
  const [form, setForm] = useState<EventFormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<EventFormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [activeTab, setActiveTab] = useState<TabId>("basics");

  const activeIndex = TABS.findIndex((t) => t.id === activeTab);
  const isLastTab = activeIndex === TABS.length - 1;

  const handleChange = (key: keyof EventFormData, value: any) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (submitted && errors[key as string]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const handleError = (key: string, msg: string | undefined) => setErrors((prev) => ({ ...prev, [key]: msg }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    const errs = validateEventForm(form);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      const firstErrorTab = TABS.find((t) => t.requiredFields.some((f) => errs[f as string]));
      if (firstErrorTab) setActiveTab(firstErrorTab.id);
      return;
    }
    setErrors({});
    try {
      await onSubmit?.(form);
    } catch (err: any) {
      setErrors({ general: err?.message ?? "Failed to create event. Please try again." });
    }
  };

  const tabProps = { form, errors, submitted, loading, onChange: handleChange };

  return (
    <div
      className={`w-full max-w-2xl mx-auto bg-white rounded-2xl shadow-lg overflow-hidden ${className}`}
    >
      {/* Header */}
      <div className="px-6 py-5 flex items-center gap-4 bg-white shadow-sm rounded-t-2xl border-b border-gray-200">
  <div className="w-12 h-12 rounded-xl bg-[#008080]/20 flex items-center justify-center">
    <MdConfirmationNumber className="text-[#008080] text-2xl" />
  </div>
  <div className="flex flex-col">
    <h1 className="text-[#36454F] font-extrabold text-lg tracking-tight">
      Create Event
    </h1>
    <p className="text-gray-500 text-sm mt-0.5">
      Complete all steps to publish your event
    </p>
  </div>
</div>
      {/* Tabs */}
      <div className="px-5 py-4 flex overflow-x-auto gap-2 bg-gray-50">
  {TABS.map((tab) => {
    const isActive = tab.id === activeTab;
    const hasError = submitted && tab.requiredFields.some((f) => errors[f as string]);

    return (
      <button
        key={tab.id}
        type="button"
        onClick={() => setActiveTab(tab.id)}
        className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 
          ${isActive ? "bg-[#008080] text-white shadow" : "bg-white text-gray-600 hover:bg-gray-100"}
          ${hasError && !isActive ? "ring-1 ring-red-400" : ""}`}
      >
        {tab.label}
      </button>
    );
  })}
</div>
      <form onSubmit={handleSubmit} noValidate className="flex flex-col">
        <ProgressBar current={activeIndex} total={TABS.length} />

        {/* General error */}
        {errors.general && (
          <div className="mx-6 mb-2 flex items-start gap-2.5 px-4 py-3 rounded-xl text-sm text-red-600 font-medium bg-red-50 border border-red-200">
            <MdWarning className="mt-0.5 shrink-0" />
            {errors.general}
          </div>
        )}

        {/* Active tab content */}
        <div className="px-6 pb-6 min-h-[300px]">
          {activeTab === "basics" && <BasicInfoTab {...tabProps} />}
          {activeTab === "media" && <BannerTab form={form} errors={errors} loading={loading} onChange={handleChange} onError={handleError} />}
          {activeTab === "datetime" && <DateTimeTab {...tabProps} />}
          {activeTab === "location" && <LocationTab {...tabProps} />}
          {activeTab === "tickets" && <TicketsTab form={form} errors={errors} loading={loading} onChange={handleChange} />}
          {activeTab === "organizer" && <OrganizerTab {...tabProps} />}
        </div>

        {/* Footer nav */}
        <div className="px-6 py-4 flex items-center justify-between gap-3 bg-gray-50 border-t border-gray-200 rounded-b-2xl">
          <Button
            type="button"
            variant="outline"
            iconLeft={<MdArrowBack />}
            disabled={activeIndex === 0}
            onClick={() => setActiveTab(TABS[activeIndex - 1].id)}
          >
            Previous
          </Button>

          <div className="flex items-center gap-2">
            {TABS.map((tab) => (
              <span
                key={tab.id}
                className={`rounded-full transition-all duration-200 ${activeTab === tab.id ? "w-5 h-2 bg-[#008080]" : "w-2 h-2 bg-gray-300"}`}
              />
            ))}
          </div>

          {isLastTab ? (
            <Button type="submit" variant="primary" iconRight={<MdCheck />} loading={loading}>
              {loading ? "Publishing…" : "Publish Event"}
            </Button>
          ) : (
            <Button
              type="button"
              variant="primary"
              iconRight={<MdArrowForward />}
              onClick={() => setActiveTab(TABS[activeIndex + 1].id)}
            >
              Next
            </Button>
          )}
        </div>
      </form>
    </div>
  );
};

export default EventForm;
