// ─── Types ────────────────────────────────────────────────────────────────────

export interface TicketTier {
  id: string;
  name: string;
  price: string;
  quantity: string;
  description: string;
}

export interface EventFormData {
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

export interface EventFormErrors {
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
  general?: string;
  [key: string]: string | undefined;
}

// ─── Constants ────────────────────────────────────────────────────────────────

export const EVENT_CATEGORIES = [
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

export const AGE_RESTRICTIONS = ["All Ages", "13+", "16+", "18+", "21+"];

export const newTicket = (): TicketTier => ({
  id: crypto.randomUUID(),
  name: "",
  price: "",
  quantity: "",
  description: "",
});

// ─── Validation ───────────────────────────────────────────────────────────────

export const validateEventForm = (form: EventFormData): EventFormErrors => {
  const e: EventFormErrors = {};

  if (!form.title.trim()) e.title = "Event title is required";
  if (!form.description.trim()) e.description = "Description is required";
  else if (form.description.trim().length < 20)
    e.description = "Description must be at least 20 characters";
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
  if (form.tickets.length === 0) {
    e.tickets = "Add at least one ticket tier";
  } else {
    form.tickets.forEach((t, i) => {
      if (!t.name.trim()) e[`ticket_name_${i}`] = "Ticket name required";
      if (t.price !== "" && isNaN(Number(t.price)))
        e[`ticket_price_${i}`] = "Invalid price";
      if (!t.quantity || isNaN(Number(t.quantity)) || Number(t.quantity) < 1)
        e[`ticket_qty_${i}`] = "Valid quantity required";
    });
  }

  return e;
};

// ─── Tab config ───────────────────────────────────────────────────────────────

export type TabId = "basics" | "media" | "datetime" | "location" | "tickets" | "organizer";

export interface TabConfig {
  id: TabId;
  label: string;
  requiredFields: (keyof EventFormErrors)[];
}

export const TABS: TabConfig[] = [
  { id: "basics",    label: "Basics",    requiredFields: ["title", "description", "category"] },
  { id: "media",     label: "Banner",    requiredFields: [] },
  { id: "datetime",  label: "Date & Time", requiredFields: ["startDate", "startTime", "endDate", "endTime"] },
  { id: "location",  label: "Location",  requiredFields: ["venueName", "address", "city"] },
  { id: "tickets",   label: "Tickets",   requiredFields: ["tickets"] },
  { id: "organizer", label: "Organizer", requiredFields: ["organizerName", "organizerContact"] },
];