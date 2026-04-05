"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MdEvent, MdEdit, MdDelete } from "react-icons/md";

const eventsData = [
  { id: 1, title: "Summer Music Festival", date: "Apr 12, 2026", ticketsSold: 120, status: "Active" },
  { id: 2, title: "Tech Conference 2026", date: "May 05, 2026", ticketsSold: 200, status: "Active" },
  { id: 3, title: "Art Exhibition", date: "May 20, 2026", ticketsSold: 50, status: "Draft" },
  { id: 4, title: "Food Carnival", date: "Jun 10, 2026", ticketsSold: 80, status: "Cancelled" },
];

const Events = () => {
  const [search, setSearch] = useState("");

  const filteredEvents = eventsData.filter((event) =>
    event.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-4 sm:p-6 max-w-7xl mx-auto flex flex-col gap-6">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <h1 className="text-2xl font-extrabold text-[#36454F]">Your Events</h1>
        <Link
          href="/dashboard/events/create"
          className="inline-flex items-center gap-2 px-4 py-2 bg-[#008080] hover:bg-[#006666] text-white rounded-xl text-sm font-medium transition"
        >
          + Create Event
        </Link>
      </div>

      {/* SEARCH / FILTER */}
      <div className="flex flex-col sm:flex-row gap-3 items-center">
        <input
          type="text"
          placeholder="Search events..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 border border-gray-300 rounded-xl px-4 py-2 focus:ring-1 focus:ring-[#008080] focus:border-[#008080] transition"
        />

        <select className="border border-gray-300 rounded-xl px-3 py-2 focus:ring-1 focus:ring-[#008080] focus:border-[#008080] transition">
          <option value="">All Status</option>
          <option value="Active">Active</option>
          <option value="Draft">Draft</option>
          <option value="Cancelled">Cancelled</option>
        </select>
      </div>

      {/* EVENTS GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredEvents.map((event) => (
          <div
            key={event.id}
            className="bg-white p-4 rounded-2xl shadow hover:shadow-md transition flex flex-col justify-between"
          >
            <div>
              <h2 className="font-semibold text-[#36454F] text-lg">{event.title}</h2>
              <p className="text-gray-500 text-sm mt-1">{event.date}</p>
              <p className="text-gray-500 text-sm mt-1">{event.ticketsSold} Tickets Sold</p>
              <span
                className={`mt-2 inline-block px-2 py-1 rounded-full text-xs font-medium ${
                  event.status === "Active"
                    ? "bg-[#e0f7f7] text-[#008080]"
                    : event.status === "Draft"
                    ? "bg-gray-100 text-gray-500"
                    : "bg-red-100 text-red-600"
                }`}
              >
                {event.status}
              </span>
            </div>

            <div className="flex items-center gap-3 mt-4">
              <Link
                href={`/dashboard/events/${event.id}`}
                className="flex items-center gap-1 text-[#008080] text-sm font-medium hover:underline"
              >
                <MdEvent /> View
              </Link>
              <Link
                href={`/dashboard/events/${event.id}/edit`}
                className="flex items-center gap-1 text-gray-600 text-sm font-medium hover:text-[#008080]"
              >
                <MdEdit /> Edit
              </Link>
              <button
                className="flex items-center gap-1 text-red-600 text-sm font-medium hover:text-red-700"
              >
                <MdDelete /> Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredEvents.length === 0 && (
        <p className="text-gray-500 text-center py-10">No events found.</p>
      )}
    </div>
  );
};

export default Events;
