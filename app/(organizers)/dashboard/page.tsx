"use client";

import React from "react";
import Link from "next/link";
import { MdEvent, MdPeople, MdConfirmationNumber, MdAttachMoney } from "react-icons/md";

const overviewStats = [
  { label: "Events", value: 12, icon: <MdEvent className="text-3xl text-[#008080]" /> },
  { label: "Tickets Sold", value: 245, icon: <MdConfirmationNumber className="text-3xl text-[#008080]" /> },
  { label: "Revenue", value: "$5,230", icon: <MdAttachMoney className="text-3xl text-[#008080]" /> },
  { label: "Attendees", value: 198, icon: <MdPeople className="text-3xl text-[#008080]" /> },
];

const upcomingEvents = [
  { id: 1, title: "Summer Music Festival", date: "Apr 12, 2026", tickets: 120 },
  { id: 2, title: "Tech Conference 2026", date: "May 05, 2026", tickets: 200 },
  { id: 3, title: "Art Exhibition", date: "May 20, 2026", tickets: 50 },
];

const DashboardOverview = () => {
  return (
    <div className="p-4 sm:p-6 max-w-7xl mx-auto flex flex-col gap-6">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <h1 className="text-2xl font-extrabold text-[#36454F]">Overview</h1>
        <Link
          href="/dashboard/events/create"
          className="inline-flex items-center gap-2 px-4 py-2 bg-[#008080] hover:bg-[#006666] text-white rounded-xl text-sm font-medium transition"
        >
          + Create Event
        </Link>
      </div>

      {/* STATS CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {overviewStats.map((stat) => (
          <div
            key={stat.label}
            className="flex items-center gap-4 bg-white p-4 rounded-2xl shadow hover:shadow-md transition cursor-pointer"
          >
            <div className="p-3 bg-[#e0f7f7] rounded-xl flex items-center justify-center">
              {stat.icon}
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-bold text-[#36454F]">{stat.value}</span>
              <span className="text-gray-500 text-sm">{stat.label}</span>
            </div>
          </div>
        ))}
      </div>

      {/* UPCOMING EVENTS */}
      <div className="flex flex-col gap-4">
        <h2 className="text-lg font-semibold text-[#36454F]">Upcoming Events</h2>
        <div className="flex flex-col gap-3">
          {upcomingEvents.map((event) => (
            <div
              key={event.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between bg-white p-4 rounded-2xl shadow hover:shadow-md transition"
            >
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <span className="text-[#36454F] font-semibold">{event.title}</span>
                <span className="text-gray-500 text-sm">{event.date}</span>
              </div>
              <div className="flex items-center gap-2 mt-2 sm:mt-0">
                <span className="text-sm text-gray-600">{event.tickets} Tickets Sold</span>
                <Link
                  href={`/dashboard/events/${event.id}`}
                  className="text-[#008080] font-medium text-sm hover:underline"
                >
                  View
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* PLACEHOLDER FOR ANALYTICS */}
      <div className="bg-white p-6 rounded-2xl shadow">
        <h2 className="text-lg font-semibold text-[#36454F] mb-3">Recent Activity / Analytics</h2>
        <p className="text-gray-500 text-sm">
          Charts or activity feed can go here. You can show revenue trends, ticket sales, or attendee stats.
        </p>
      </div>
    </div>
  );
};

export default DashboardOverview;
