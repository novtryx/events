"use client";

import React, { useState } from "react";
import { MdArrowBack, MdCheck, MdClose } from "react-icons/md";

type Event = {
  id: number;
  title: string;
  date: string;
  attendees: Attendee[];
};

type Attendee = {
  id: number;
  name: string;
  email: string;
  ticket: string;
  status: "Checked In" | "Pending";
};

// Dummy data
const eventsData: Event[] = [
  {
    id: 1,
    title: "Summer Gala 2026",
    date: "2026-06-15",
    attendees: [
      { id: 1, name: "John Doe", email: "john@example.com", ticket: "VIP", status: "Checked In" },
      { id: 2, name: "Jane Smith", email: "jane@example.com", ticket: "General", status: "Pending" },
    ],
  },
  {
    id: 2,
    title: "Tech Conference 2026",
    date: "2026-07-20",
    attendees: [
      { id: 3, name: "Alice Johnson", email: "alice@example.com", ticket: "Early Bird", status: "Checked In" },
      { id: 4, name: "Bob Brown", email: "bob@example.com", ticket: "VIP", status: "Pending" },
    ],
  },
];

const AttendeesPage = () => {
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);

  const toggleCheckIn = (attendeeId: number) => {
    if (!selectedEvent) return;
    selectedEvent.attendees = selectedEvent.attendees.map((a) =>
      a.id === attendeeId
        ? { ...a, status: a.status === "Checked In" ? "Pending" : "Checked In" }
        : a
    );
    setSelectedEvent({ ...selectedEvent }); // trigger re-render
  };

  if (!selectedEvent) {
    // Show list of events
    return (
      <div className="p-4 sm:p-6 max-w-7xl mx-auto flex flex-col gap-6">
        <h1 className="text-2xl font-extrabold text-[#36454F]">Events</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {eventsData.map((event) => (
            <div
              key={event.id}
              className="p-4 bg-white rounded-2xl shadow hover:shadow-md cursor-pointer transition"
              onClick={() => setSelectedEvent(event)}
            >
              <h2 className="text-lg font-semibold text-[#36454F]">{event.title}</h2>
              <p className="text-gray-500 text-sm mt-1">Date: {event.date}</p>
              <p className="text-gray-500 text-sm mt-1">
                Attendees: {event.attendees.length}
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Show attendees for the selected event
  return (
    <div className="p-4 sm:p-6 max-w-7xl mx-auto flex flex-col gap-6">
      <div className="flex items-center gap-4">
        <button
          onClick={() => setSelectedEvent(null)}
          className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition"
        >
          <MdArrowBack size={20} />
        </button>
        <h1 className="text-2xl font-extrabold text-[#36454F]">{selectedEvent.title}</h1>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white rounded-2xl shadow divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">Name</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">Email</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">Ticket</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-3 text-right text-sm font-medium text-gray-500 uppercase tracking-wider">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {selectedEvent.attendees.map((attendee) => (
              <tr key={attendee.id}>
                <td className="px-6 py-4 whitespace-nowrap text-gray-700 font-medium">{attendee.name}</td>
                <td className="px-6 py-4 whitespace-nowrap text-gray-700">{attendee.email}</td>
                <td className="px-6 py-4 whitespace-nowrap text-gray-700">{attendee.ticket}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                      attendee.status === "Checked In"
                        ? "bg-[#e0f7f7] text-[#008080]"
                        : "bg-gray-100 text-gray-500"
                    }`}
                  >
                    {attendee.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right">
                  <button
                    onClick={() => toggleCheckIn(attendee.id)}
                    className={`inline-flex items-center gap-1 px-3 py-1 rounded-xl text-sm font-medium transition ${
                      attendee.status === "Checked In"
                        ? "bg-red-50 text-red-600 hover:bg-red-100"
                        : "bg-[#008080]/10 text-[#008080] hover:bg-[#008080]/20"
                    }`}
                  >
                    {attendee.status === "Checked In" ? <MdClose /> : <MdCheck />}
                    {attendee.status === "Checked In" ? "Undo" : "Check In"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {selectedEvent.attendees.length === 0 && (
          <p className="text-gray-500 text-center py-10">No attendees for this event yet.</p>
        )}
      </div>
    </div>
  );
};

export default AttendeesPage;
