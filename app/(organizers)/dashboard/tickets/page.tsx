"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MdEdit, MdDelete, MdSearch } from "react-icons/md";

const ticketsData = [
  { id: 1, type: "General Admission", price: 50, quantity: 100, sold: 75, status: "Active" },
  { id: 2, type: "VIP", price: 120, quantity: 50, sold: 30, status: "Active" },
  { id: 3, type: "Early Bird", price: 30, quantity: 50, sold: 50, status: "Sold Out" },
  { id: 4, type: "Student", price: 25, quantity: 50, sold: 10, status: "Active" },
];

const TicketsPage = () => {
  const [search, setSearch] = useState("");

  const filteredTickets = ticketsData.filter((ticket) =>
    ticket.type.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-4 sm:p-6 max-w-7xl mx-auto flex flex-col gap-6">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <h1 className="text-2xl font-extrabold text-[#36454F]">Tickets</h1>
        <Link
          href="/dashboard/tickets/create"
          className="inline-flex items-center gap-2 px-4 py-2 bg-[#008080] hover:bg-[#006666] text-white rounded-xl text-sm font-medium transition"
        >
          + Add Ticket
        </Link>
      </div>

      {/* SEARCH / FILTER */}
      <div className="flex flex-col sm:flex-row gap-3 items-center">
        <div className="relative flex-1">
          <MdSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search tickets..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border border-gray-300 rounded-xl px-10 py-2 focus:ring-1 focus:ring-[#008080] focus:border-[#008080] transition"
          />
        </div>

        <select className="border border-gray-300 rounded-xl px-3 py-2 focus:ring-1 focus:ring-[#008080] focus:border-[#008080] transition">
          <option value="">All Status</option>
          <option value="Active">Active</option>
          <option value="Sold Out">Sold Out</option>
          <option value="Inactive">Inactive</option>
        </select>
      </div>

      {/* TICKETS TABLE */}
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white rounded-2xl shadow divide-y divide-gray-200">
          <thead className="bg-gray-50 rounded-t-2xl">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                Ticket Type
              </th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                Price ($)
              </th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                Quantity
              </th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                Sold
              </th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-right text-sm font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {filteredTickets.map((ticket) => (
              <tr key={ticket.id}>
                <td className="px-6 py-4 whitespace-nowrap text-gray-700 font-medium">{ticket.type}</td>
                <td className="px-6 py-4 whitespace-nowrap text-gray-700">{ticket.price}</td>
                <td className="px-6 py-4 whitespace-nowrap text-gray-700">{ticket.quantity}</td>
                <td className="px-6 py-4 whitespace-nowrap text-gray-700">{ticket.sold}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                      ticket.status === "Active"
                        ? "bg-[#e0f7f7] text-[#008080]"
                        : ticket.status === "Sold Out"
                        ? "bg-gray-100 text-gray-500"
                        : "bg-red-100 text-red-600"
                    }`}
                  >
                    {ticket.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right flex justify-end gap-3">
                  <Link
                    href={`/dashboard/tickets/${ticket.id}/edit`}
                    className="text-gray-600 hover:text-[#008080] flex items-center gap-1 text-sm"
                  >
                    <MdEdit /> Edit
                  </Link>
                  <button className="text-red-600 hover:text-red-700 flex items-center gap-1 text-sm">
                    <MdDelete /> Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredTickets.length === 0 && (
        <p className="text-gray-500 text-center py-10">No tickets found.</p>
      )}
    </div>
  );
};

export default TicketsPage;
