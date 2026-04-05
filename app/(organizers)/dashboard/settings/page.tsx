"use client";

import React, { useState } from "react";
import Button from "@/components/ui/Button";

const SettingsPage = () => {
  const [profile, setProfile] = useState({
    name: "Event Organizer",
    email: "organizer@example.com",
    website: "https://example.com",
  });

  const [passwords, setPasswords] = useState({
    current: "",
    new: "",
    confirm: "",
  });

  const handleProfileChange = (key: string, value: string) => {
    setProfile((prev) => ({ ...prev, [key]: value }));
  };

  const handlePasswordChange = (key: string, value: string) => {
    setPasswords((prev) => ({ ...prev, [key]: value }));
  };

  const handleProfileSave = () => {
    // call API to save profile info
    alert("Profile saved!");
  };

  const handlePasswordSave = () => {
    // call API to update password
    alert("Password updated!");
  };

  return (
    <div className="max-w-5xl mx-auto p-4 sm:p-6 flex flex-col gap-6">
      <h1 className="text-2xl font-extrabold text-[#36454F]">Settings</h1>

      {/* Profile Section */}
      <div className="bg-white rounded-2xl shadow p-6 flex flex-col gap-4">
        <h2 className="text-lg font-bold text-[#008080]">Profile Information</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            type="text"
            value={profile.name}
            onChange={(e) => handleProfileChange("name", e.target.value)}
            placeholder="Full Name"
            className="p-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-1 focus:ring-[#008080]"
          />
          <input
            type="email"
            value={profile.email}
            onChange={(e) => handleProfileChange("email", e.target.value)}
            placeholder="Email"
            className="p-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-1 focus:ring-[#008080]"
          />
          <input
            type="url"
            value={profile.website}
            onChange={(e) => handleProfileChange("website", e.target.value)}
            placeholder="Website"
            className="p-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-1 focus:ring-[#008080]"
          />
        </div>
        <Button variant="primary" onClick={handleProfileSave} className="self-start mt-2">
          Save Profile
        </Button>
      </div>

      {/* Account Section */}
      <div className="bg-white rounded-2xl shadow p-6 flex flex-col gap-4">
        <h2 className="text-lg font-bold text-[#008080]">Account Settings</h2>
        <p className="text-sm text-gray-500">
          Update your password to keep your account secure.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <input
            type="password"
            value={passwords.current}
            onChange={(e) => handlePasswordChange("current", e.target.value)}
            placeholder="Current Password"
            className="p-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-1 focus:ring-[#008080]"
          />
          <input
            type="password"
            value={passwords.new}
            onChange={(e) => handlePasswordChange("new", e.target.value)}
            placeholder="New Password"
            className="p-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-1 focus:ring-[#008080]"
          />
          <input
            type="password"
            value={passwords.confirm}
            onChange={(e) => handlePasswordChange("confirm", e.target.value)}
            placeholder="Confirm Password"
            className="p-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-1 focus:ring-[#008080]"
          />
        </div>
        <Button variant="primary" onClick={handlePasswordSave} className="self-start mt-2">
          Update Password
        </Button>
      </div>
    </div>
  );
};

export default SettingsPage;
