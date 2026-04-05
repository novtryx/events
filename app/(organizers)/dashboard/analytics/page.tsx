"use client";

import React from "react";
import {
  MdEvent,
  MdConfirmationNumber,
  MdAttachMoney,
} from "react-icons/md";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

const analyticsData = [
  { date: "Jan", revenue: 1200, tickets: 300 },
  { date: "Feb", revenue: 2100, tickets: 450 },
  { date: "Mar", revenue: 1800, tickets: 390 },
  { date: "Apr", revenue: 2500, tickets: 520 },
  { date: "May", revenue: 3000, tickets: 600 },
];

const AnalyticsPage = () => {
  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 flex flex-col gap-6">
      <h1 className="text-2xl font-extrabold text-[#36454F]">Analytics</h1>

      {/* Summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl shadow p-5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-[#008080]/20 flex items-center justify-center">
            <MdEvent className="text-[#008080] text-2xl" />
          </div>
          <div>
            <p className="text-gray-500 text-sm">Total Events</p>
            <h2 className="text-xl font-bold text-[#36454F]">12</h2>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow p-5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-[#008080]/20 flex items-center justify-center">
            <MdConfirmationNumber className="text-[#008080] text-2xl" />
          </div>
          <div>
            <p className="text-gray-500 text-sm">Tickets Sold</p>
            <h2 className="text-xl font-bold text-[#36454F]">1,250</h2>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow p-5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-[#008080]/20 flex items-center justify-center">
            <MdAttachMoney className="text-[#008080] text-2xl" />
          </div>
          <div>
            <p className="text-gray-500 text-sm">Revenue</p>
            <h2 className="text-xl font-bold text-[#36454F]">$18,750</h2>
          </div>
        </div>
      </div>

      {/* Revenue Chart */}
      <div className="bg-white rounded-2xl shadow p-6">
        <h2 className="text-lg font-bold text-[#008080] mb-4">Revenue Trend</h2>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={analyticsData}>
            <CartesianGrid stroke="#f0f0f0" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="revenue" stroke="#008080" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Top Events Table */}
      <div className="bg-white rounded-2xl shadow p-6">
        <h2 className="text-lg font-bold text-[#008080] mb-4">Top Events</h2>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="py-2 px-3 text-sm text-gray-500">Event Name</th>
              <th className="py-2 px-3 text-sm text-gray-500">Tickets Sold</th>
              <th className="py-2 px-3 text-sm text-gray-500">Revenue</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-gray-100 hover:bg-gray-50 transition">
              <td className="py-2 px-3 text-gray-700">Spring Gala</td>
              <td className="py-2 px-3 text-gray-700">250</td>
              <td className="py-2 px-3 text-gray-700">$3,750</td>
            </tr>
            <tr className="border-b border-gray-100 hover:bg-gray-50 transition">
              <td className="py-2 px-3 text-gray-700">Music Fest</td>
              <td className="py-2 px-3 text-gray-700">400</td>
              <td className="py-2 px-3 text-gray-700">$6,000</td>
            </tr>
            <tr className="border-b border-gray-100 hover:bg-gray-50 transition">
              <td className="py-2 px-3 text-gray-700">Tech Conference</td>
              <td className="py-2 px-3 text-gray-700">300</td>
              <td className="py-2 px-3 text-gray-700">$4,500</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AnalyticsPage;
