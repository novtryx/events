"use client";

import React, { useState, useRef } from "react";
import {
  MdTitle,
  MdDescription,
  MdLocationOn,
  MdCalendarToday,
  MdAccessTime,
  MdConfirmationNumber,
  MdAttachMoney,
  MdCloudUpload,
  MdClose,
  MdAdd,
  MdDelete,
  MdPeople,
  MdCategory,
  MdLink,
  MdImage,
} from "react-icons/md";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";


//usage
{/* <EventForm
  onSubmit={async (data) => {
    const formData = new FormData();
    Object.entries(data).forEach(([k, v]) => {
      if (k === "banner" && v) formData.append("banner", v);
      else if (k === "tickets") formData.append("tickets", JSON.stringify(v));
      else formData.append(k, String(v ?? ""));
    });
    await axios.post("/api/events", formData);
    router.push("/dashboard");
  }}
/> */}

// ─── Types ────────────────────────────────────────────────────────────────────

interface TicketTier {
  id: string;
  name: string;
  price: string;
  quantity: string;
  description: string;
}

interface EventFormData {
  title: string;
  description: string;
  category: string;
  banner: File | null;
  venueName: string;
  address: string;
  city: string;
  state: string;
  startDate: string;
  startTime: string;
  endDate: string;
  endTime: string;
  organizerName: string;
  organizerContact: string;
  websiteUrl: string;
  capacity: string;
  ageRestriction: string;
  dresscode: string;
  tickets: TicketTier[];
}

interface EventFormErrors {
  title?: string;
  description?: string;
  category?: string;
  banner?: string;
  venueName?: string;
  address?: string;
  city?: string;
  startDate?: string;
  startTime?: string;
  endDate?: string;
  endTime?: string;
  organizerName?: string;
  organizerContact?: string;
  tickets?: string;
  [key: string]: string | undefined;
}

interface EventFormProps {
  onSubmit?: (data: EventFormData) => Promise<void> | void;
  loading?: boolean;
  className?: string;
}

const EVENT_CATEGORIES = [
  "Music & Nightlife",
  "Arts & Culture",
  "Food & Drink",
  "Sports & Fitness",
  "Technology",
  "Business & Networking",
  "Fashion & Beauty",
  "Comedy & Entertainment",
  "Education & Workshop",
  "Community & Charity",
  "Film & Media",
  "Religion & Spirituality",
];

const AGE_RESTRICTIONS = ["All Ages", "13+", "16+", "18+", "21+"];

// ─── Section wrapper ──────────────────────────────────────────────────────────

const Section: React.FC<{
  title: string;
  subtitle?: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}> = ({ title, subtitle, icon, children }) => (
  <div className="flex flex-col gap-4">
    <div className="flex items-center gap-3">
      <span
        className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
        style={{ background: "rgba(0,128,128,0.1)" }}
      >
        <span className="text-[#008080] text-base">{icon}</span>
      </span>
      <div>
        <h3 className="text-sm font-bold text-[#36454F]">{title}</h3>
        {subtitle && (
          <p className="text-xs text-[#36454F]/45 mt-0.5">{subtitle}</p>
        )}
      </div>
    </div>
    <div className="pl-11">{children}</div>
  </div>
);

// ─── Divider ──────────────────────────────────────────────────────────────────

const Divider = () => <div className="border-t border-dashed border-gray-100" />;

// ─── EventForm ────────────────────────────────────────────────────────────────

const newTicket = (): TicketTier => ({
  id: crypto.randomUUID(),
  name: "",
  price: "",
  quantity: "",
  description: "",
});

const EventForm: React.FC<EventFormProps> = ({
  onSubmit,
  loading = false,
  className = "",
}) => {
  const bannerInputRef = useRef<HTMLInputElement>(null);
  const [bannerPreview, setBannerPreview] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const [errors, setErrors] = useState<EventFormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState<EventFormData>({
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
  });

  // ── Field updater ──
  const set = (key: keyof EventFormData, value: any) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (submitted && errors[key as string]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  // ── Banner handling ──
  const handleBannerFile = (file: File) => {
    if (!file.type.startsWith("image/")) {
      setErrors((prev) => ({ ...prev, banner: "Please upload a valid image file" }));
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setErrors((prev) => ({ ...prev, banner: "Image must be less than 5MB" }));
      return;
    }
    setErrors((prev) => ({ ...prev, banner: undefined }));
    set("banner", file);
    const reader = new FileReader();
    reader.onload = (e) => setBannerPreview(e.target?.result as string);
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) handleBannerFile(file);
  };

  const removeBanner = () => {
    set("banner", null);
    setBannerPreview(null);
    if (bannerInputRef.current) bannerInputRef.current.value = "";
  };

  // ── Ticket tier handlers ──
  const updateTicket = (id: string, key: keyof TicketTier, value: string) => {
    setForm((prev) => ({
      ...prev,
      tickets: prev.tickets.map((t) =>
        t.id === id ? { ...t, [key]: value } : t
      ),
    }));
  };

  const addTicket = () => {
    setForm((prev) => ({ ...prev, tickets: [...prev.tickets, newTicket()] }));
  };

  const removeTicket = (id: string) => {
    setForm((prev) => ({
      ...prev,
      tickets: prev.tickets.filter((t) => t.id !== id),
    }));
  };

  // ── Validation ──
  const validate = (): EventFormErrors => {
    const e: EventFormErrors = {};
    if (!form.title.trim()) e.title = "Event title is required";
    if (!form.description.trim()) e.description = "Description is required";
    else if (form.description.trim().length < 20) e.description = "Description must be at least 20 characters";
    if (!form.category) e.category = "Please select a category";
    if (!form.venueName.trim()) e.venueName = "Venue name is required";
    if (!form.address.trim()) e.address = "Address is required";
    if (!form.city.trim()) e.city = "City is required";
    if (!form.startDate) e.startDate = "Start date is required";
    if (!form.startTime) e.startTime = "Start time is required";
    if (!form.endDate) e.endDate = "End date is required";
    if (!form.endTime) e.endTime = "End time is required";
    if (!form.organizerName.trim()) e.organizerName = "Organizer name is required";
    if (!form.organizerContact.trim()) e.organizerContact = "Contact email/phone is required";
    if (form.tickets.length === 0) e.tickets = "Add at least one ticket tier";
    else {
      form.tickets.forEach((t, i) => {
        if (!t.name.trim()) e[`ticket_name_${i}`] = "Ticket name required";
        if (t.price !== "" && isNaN(Number(t.price))) e[`ticket_price_${i}`] = "Invalid price";
        if (!t.quantity || isNaN(Number(t.quantity)) || Number(t.quantity) < 1)
          e[`ticket_qty_${i}`] = "Valid quantity required";
      });
    }
    return e;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      // Scroll to first error
      const firstErr = document.querySelector("[data-error='true']");
      firstErr?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    setErrors({});
    try {
      await onSubmit?.(form);
    } catch (err: any) {
      setErrors({ general: err?.message ?? "Failed to create event. Please try again." });
    }
  };

  const inputProps = (key: keyof EventFormData) => ({
    validationState: (errors[key as string] ? "error" : submitted && form[key] ? "success" : "default") as any,
    errorMessage: errors[key as string],
    disabled: loading,
    fullWidth: true as const,
  });

  return (
    <div
      className={["w-full max-w-2xl mx-auto bg-white rounded-2xl overflow-hidden", className].join(" ")}
      style={{
        border: "1.5px solid #e8f0f0",
        boxShadow: "0 8px 40px rgba(0,128,128,0.08)",
      }}
    >
      {/* ── Header ── */}
      <div
        className="px-7 py-6"
        style={{
          background: "linear-gradient(135deg, #008080 0%, #36454F 100%)",
        }}
      >
        <div className="flex items-center gap-3">
          <span className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
            <MdConfirmationNumber className="text-white text-xl" />
          </span>
          <div>
            <h1 className="text-white font-extrabold text-lg" style={{ letterSpacing: "-0.02em" }}>
              Create Event
            </h1>
            <p className="text-white/50 text-xs mt-0.5">Fill in the details below to publish your event</p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} noValidate className="px-7 py-7 flex flex-col gap-7">

        {/* General error */}
        {errors.general && (
          <div
            className="flex items-start gap-2.5 px-4 py-3 rounded-xl text-sm text-red-600 font-medium"
            style={{ background: "rgba(239,68,68,0.06)", border: "1px solid rgba(239,68,68,0.2)" }}
          >
            <span className="mt-0.5 shrink-0">⚠</span>
            {errors.general}
          </div>
        )}

        {/* ── 1. Basic Info ── */}
        <Section title="Basic Information" subtitle="Core details about your event" icon={<MdTitle />}>
          <div className="flex flex-col gap-4">
            {/* Title */}
            <div data-error={!!errors.title}>
              <label className="text-sm font-semibold text-[#36454F] block mb-1.5">Event Title</label>
              <Input
                placeholder="e.g. Afrobeats Night Lagos 2025"
                value={form.title}
                onChange={(e) => set("title", e.target.value)}
                iconLeft={<MdTitle />}
                {...inputProps("title")}
              />
            </div>

            {/* Category */}
            <div data-error={!!errors.category}>
              <label className="text-sm font-semibold text-[#36454F] block mb-1.5">Category</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#36454F]/40 text-base pointer-events-none z-10">
                  <MdCategory />
                </span>
                <select
                  value={form.category}
                  onChange={(e) => set("category", e.target.value)}
                  disabled={loading}
                  className="w-full h-10 pl-9 pr-4 text-sm rounded-lg bg-white appearance-none outline-none transition-all duration-200 focus:ring-2"
                  style={{
                    border: `1.5px solid ${errors.category ? "#ef4444" : form.category && submitted ? "#10b981" : "#d1d5db"}`,
                    color: form.category ? "#1e293b" : "#94a3b8",
                    boxShadow: "none",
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
            <div data-error={!!errors.description}>
              <label className="text-sm font-semibold text-[#36454F] block mb-1.5">Description</label>
              <textarea
                value={form.description}
                onChange={(e) => set("description", e.target.value)}
                disabled={loading}
                rows={4}
                placeholder="Tell attendees what to expect — performers, schedule, vibe, dress code hints..."
                className="w-full px-3 py-2.5 text-sm rounded-lg resize-none outline-none transition-all duration-200 focus:ring-2 placeholder:text-gray-300"
                style={{
                  border: `1.5px solid ${errors.description ? "#ef4444" : form.description && submitted ? "#10b981" : "#d1d5db"}`,
                  color: "#1e293b",
                //   focusRing: "#008080",
                }}
              />
              <div className="flex items-center justify-between mt-1">
                {errors.description ? (
                  <p className="text-xs text-red-500">{errors.description}</p>
                ) : (
                  <span />
                )}
                <span className="text-xs text-[#36454F]/30 ml-auto">
                  {form.description.length} chars
                </span>
              </div>
            </div>
          </div>
        </Section>

        <Divider />

        {/* ── 2. Banner ── */}
        <Section title="Event Banner" subtitle="Recommended: 1920×1080px, max 5MB" icon={<MdImage />}>
          {bannerPreview ? (
            <div className="relative rounded-xl overflow-hidden aspect-video bg-gray-50">
              <img src={bannerPreview} alt="Banner preview" className="w-full h-full object-contain" />
              <button
                type="button"
                onClick={removeBanner}
                className="absolute top-2 right-2 w-8 h-8 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/70 transition-colors"
              >
                <MdClose className="text-base" />
              </button>
            </div>
          ) : (
            <div
              className="relative rounded-xl border-2 border-dashed transition-all duration-200 cursor-pointer"
              style={{
                borderColor: dragOver ? "#008080" : errors.banner ? "#ef4444" : "#d1e8e8",
                background: dragOver ? "rgba(0,128,128,0.04)" : "#fafcfc",
              }}
              onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              onDrop={handleDrop}
              onClick={() => bannerInputRef.current?.click()}
            >
              <input
                ref={bannerInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => { const f = e.target.files?.[0]; if (f) handleBannerFile(f); }}
              />
              <div className="flex flex-col items-center gap-2.5 py-10 px-4 text-center">
                <span
                  className="w-12 h-12 rounded-2xl flex items-center justify-center"
                  style={{ background: "rgba(0,128,128,0.1)" }}
                >
                  <MdCloudUpload className="text-2xl text-[#008080]" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-[#36454F]">
                    Drop your banner here or{" "}
                    <span className="text-[#008080]">browse</span>
                  </p>
                  <p className="text-xs text-[#36454F]/40 mt-1">PNG, JPG, WEBP up to 5MB</p>
                </div>
              </div>
            </div>
          )}
          {errors.banner && (
            <p className="text-xs text-red-500 mt-1.5">{errors.banner}</p>
          )}
        </Section>

        <Divider />

        {/* ── 3. Date & Time ── */}
        <Section title="Date & Time" subtitle="Set when your event starts and ends" icon={<MdCalendarToday />}>
          <div className="flex flex-col gap-4">
            {/* Start */}
            <div>
              <label className="text-xs font-bold text-[#36454F]/50 uppercase tracking-wider block mb-2">
                Start
              </label>
              <div className="grid grid-cols-2 gap-3">
                <div data-error={!!errors.startDate}>
                  <Input
                    type="date"
                    value={form.startDate}
                    onChange={(e) => set("startDate", e.target.value)}
                    iconLeft={<MdCalendarToday />}
                    {...inputProps("startDate")}
                  />
                </div>
                <div data-error={!!errors.startTime}>
                  <Input
                    type="time"
                    value={form.startTime}
                    onChange={(e) => set("startTime", e.target.value)}
                    iconLeft={<MdAccessTime />}
                    {...inputProps("startTime")}
                  />
                </div>
              </div>
              {(errors.startDate || errors.startTime) && (
                <p className="text-xs text-red-500 mt-1.5">
                  {errors.startDate ?? errors.startTime}
                </p>
              )}
            </div>

            {/* End */}
            <div>
              <label className="text-xs font-bold text-[#36454F]/50 uppercase tracking-wider block mb-2">
                End
              </label>
              <div className="grid grid-cols-2 gap-3">
                <div data-error={!!errors.endDate}>
                  <Input
                    type="date"
                    value={form.endDate}
                    onChange={(e) => set("endDate", e.target.value)}
                    iconLeft={<MdCalendarToday />}
                    {...inputProps("endDate")}
                  />
                </div>
                <div data-error={!!errors.endTime}>
                  <Input
                    type="time"
                    value={form.endTime}
                    onChange={(e) => set("endTime", e.target.value)}
                    iconLeft={<MdAccessTime />}
                    {...inputProps("endTime")}
                  />
                </div>
              </div>
              {(errors.endDate || errors.endTime) && (
                <p className="text-xs text-red-500 mt-1.5">
                  {errors.endDate ?? errors.endTime}
                </p>
              )}
            </div>
          </div>
        </Section>

        <Divider />

        {/* ── 4. Location ── */}
        <Section title="Location" subtitle="Where is the event taking place?" icon={<MdLocationOn />}>
          <div className="flex flex-col gap-3">
            <div data-error={!!errors.venueName}>
              <label className="text-sm font-semibold text-[#36454F] block mb-1.5">Venue Name</label>
              <Input
                placeholder="e.g. Eko Hotel & Suites"
                value={form.venueName}
                onChange={(e) => set("venueName", e.target.value)}
                iconLeft={<MdLocationOn />}
                {...inputProps("venueName")}
              />
            </div>
            <div data-error={!!errors.address}>
              <label className="text-sm font-semibold text-[#36454F] block mb-1.5">Street Address</label>
              <Input
                placeholder="e.g. Plot 1415 Adetokunbo Ademola St"
                value={form.address}
                onChange={(e) => set("address", e.target.value)}
                iconLeft={<MdLocationOn />}
                {...inputProps("address")}
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div data-error={!!errors.city}>
                <label className="text-sm font-semibold text-[#36454F] block mb-1.5">City</label>
                <Input
                  placeholder="Lagos"
                  value={form.city}
                  onChange={(e) => set("city", e.target.value)}
                  {...inputProps("city")}
                />
              </div>
              <div>
                <label className="text-sm font-semibold text-[#36454F] block mb-1.5">State</label>
                <Input
                  placeholder="Lagos State"
                  value={form.state}
                  onChange={(e) => set("state", e.target.value)}
                  disabled={loading}
                  fullWidth
                />
              </div>
            </div>
          </div>
        </Section>

        <Divider />

        {/* ── 5. Tickets ── */}
        <Section title="Ticket Tiers" subtitle="Add one or more ticket types for your event" icon={<MdConfirmationNumber />}>
          <div className="flex flex-col gap-4">
            {errors.tickets && (
              <p className="text-xs text-red-500">{errors.tickets}</p>
            )}

            {form.tickets.map((ticket, idx) => (
              <div
                key={ticket.id}
                className="flex flex-col gap-3 p-4 rounded-xl"
                style={{ background: "#f7fbfb", border: "1.5px solid #e8f0f0" }}
              >
                {/* Tier header */}
                <div className="flex items-center justify-between">
                  <span
                    className="text-xs font-bold uppercase tracking-widest px-2 py-1 rounded-lg"
                    style={{ background: "rgba(0,128,128,0.1)", color: "#008080" }}
                  >
                    Tier {idx + 1}
                  </span>
                  {form.tickets.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeTicket(ticket.id)}
                      className="p-1.5 rounded-lg text-red-400 hover:bg-red-50 transition-colors"
                      disabled={loading}
                    >
                      <MdDelete className="text-base" />
                    </button>
                  )}
                </div>

                {/* Name */}
                <div>
                  <label className="text-xs font-semibold text-[#36454F]/60 block mb-1.5">Ticket Name</label>
                  <Input
                    placeholder="e.g. Early Bird, VIP, General"
                    value={ticket.name}
                    onChange={(e) => updateTicket(ticket.id, "name", e.target.value)}
                    iconLeft={<MdConfirmationNumber />}
                    validationState={errors[`ticket_name_${idx}`] ? "error" : "default"}
                    errorMessage={errors[`ticket_name_${idx}`]}
                    disabled={loading}
                    fullWidth
                  />
                </div>

                {/* Price & Quantity */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-semibold text-[#36454F]/60 block mb-1.5">
                      Price (₦) — leave blank for free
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

                {/* Tier description */}
                <div>
                  <label className="text-xs font-semibold text-[#36454F]/60 block mb-1.5">
                    Tier Description <span className="text-[#36454F]/30 font-normal">(optional)</span>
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

            {/* Add ticket tier */}
            <button
              type="button"
              onClick={addTicket}
              disabled={loading}
              className="flex items-center justify-center gap-2 w-full py-3 rounded-xl text-sm font-semibold text-[#008080] transition-all duration-150 hover:bg-[#008080]/8 disabled:opacity-40"
              style={{ border: "1.5px dashed #008080" }}
            >
              <MdAdd className="text-lg" />
              Add Ticket Tier
            </button>
          </div>
        </Section>

        <Divider />

        {/* ── 6. Organizer ── */}
        <Section title="Organizer Details" subtitle="Who is hosting this event?" icon={<MdPeople />}>
          <div className="flex flex-col gap-3">
            <div data-error={!!errors.organizerName}>
              <label className="text-sm font-semibold text-[#36454F] block mb-1.5">Organizer / Brand Name</label>
              <Input
                placeholder="e.g. Afropulse Events"
                value={form.organizerName}
                onChange={(e) => set("organizerName", e.target.value)}
                iconLeft={<MdPeople />}
                {...inputProps("organizerName")}
              />
            </div>
            <div data-error={!!errors.organizerContact}>
              <label className="text-sm font-semibold text-[#36454F] block mb-1.5">Contact Email / Phone</label>
              <Input
                placeholder="info@afropulse.com or +234 800 000 0000"
                value={form.organizerContact}
                onChange={(e) => set("organizerContact", e.target.value)}
                iconLeft={<MdLink />}
                {...inputProps("organizerContact")}
              />
            </div>
            <div>
              <label className="text-sm font-semibold text-[#36454F] block mb-1.5">
                Website / Social Link <span className="text-[#36454F]/30 font-normal">(optional)</span>
              </label>
              <Input
                type="url"
                placeholder="https://afropulse.com"
                value={form.websiteUrl}
                onChange={(e) => set("websiteUrl", e.target.value)}
                iconLeft={<MdLink />}
                disabled={loading}
                fullWidth
              />
            </div>
          </div>
        </Section>

        <Divider />

        {/* ── 7. Additional Details ── */}
        <Section title="Additional Details" subtitle="Optional but helps attendees plan ahead" icon={<MdDescription />}>
          <div className="flex flex-col gap-3">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-sm font-semibold text-[#36454F] block mb-1.5">Total Capacity</label>
                <Input
                  type="number"
                  placeholder="500"
                  min="1"
                  value={form.capacity}
                  onChange={(e) => set("capacity", e.target.value)}
                  iconLeft={<MdPeople />}
                  disabled={loading}
                  fullWidth
                />
              </div>
              <div>
                <label className="text-sm font-semibold text-[#36454F] block mb-1.5">Age Restriction</label>
                <div className="relative">
                  <select
                    value={form.ageRestriction}
                    onChange={(e) => set("ageRestriction", e.target.value)}
                    disabled={loading}
                    className="w-full h-10 px-3 text-sm rounded-lg bg-white appearance-none outline-none"
                    style={{ border: "1.5px solid #d1d5db", color: "#1e293b" }}
                  >
                    {AGE_RESTRICTIONS.map((a) => (
                      <option key={a} value={a}>{a}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
            <div>
              <label className="text-sm font-semibold text-[#36454F] block mb-1.5">
                Dress Code <span className="text-[#36454F]/30 font-normal">(optional)</span>
              </label>
              <Input
                placeholder="e.g. Smart casual, All white, African attire..."
                value={form.dresscode}
                onChange={(e) => set("dresscode", e.target.value)}
                disabled={loading}
                fullWidth
              />
            </div>
          </div>
        </Section>

        {/* ── Submit ── */}
        <div className="flex flex-col gap-3 pt-2">
          <Button
            type="submit"
            variant="primary"
            fullWidth
            size="lg"
            loading={loading}
          >
            {loading ? "Publishing event…" : "Publish Event"}
          </Button>
          <p className="text-center text-xs text-[#36454F]/35">
            You can edit your event details after publishing
          </p>
        </div>
      </form>
    </div>
  );
};

export default EventForm;