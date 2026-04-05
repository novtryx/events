"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  MdMenu,
  MdClose,
  MdConfirmationNumber,
  MdKeyboardArrowDown,
  MdPerson,
  MdBookmarks,
  MdSettings,
  MdLogout,
  MdLogin,
} from "react-icons/md";
import Image from "next/image";
import logo from "@/public/logo.png"


//usage

// const links = [
//   { label: "Events", href: "/events", active: true },
//   { label: "My Tickets", href: "/tickets" },
//   { label: "Organizers", href: "/organizers" },
// ];

// Logged out
{/* <Navbar links={links} user={null} onLogin={() => router.push("/login")} />

// Logged in
<Navbar
  links={links}
  user={{
    name: "Emmanuel Adebayo",
    email: "emmanuel@example.com",
    avatarUrl: "/avatar.jpg", // optional
  }}
  onLogout={() => signOut()}
/> */}


// ─── Types ────────────────────────────────────────────────────────────────────

interface NavLink {
  label: string;
  href: string;
  active?: boolean;
}

interface User {
  name: string;
  email: string;
  avatarUrl?: string;
}

interface NavbarProps {
  links?: NavLink[];
  user?: User | null;
  onLogin?: () => void;
  onLogout?: () => void;
  logoText?: string;
  logoHref?: string;
}

// ─── Avatar ───────────────────────────────────────────────────────────────────

const Avatar: React.FC<{ user: User; size?: "sm" | "md" }> = ({
  user,
  size = "md",
}) => {
  const dim = size === "sm" ? "w-7 h-7 text-xs" : "w-9 h-9 text-sm";
  const initials = user.name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  if (user.avatarUrl) {
    return (
      <img
        src={user.avatarUrl}
        alt={user.name}
        className={`${dim} rounded-full object-cover ring-2 ring-[#008080]/20`}
      />
    );
  }

  return (
    <span
      className={`${dim} rounded-full flex items-center justify-center font-semibold text-white`}
      style={{ background: "linear-gradient(135deg, #008080, #36454F)" }}
    >
      {initials}
    </span>
  );
};

// ─── Navbar ───────────────────────────────────────────────────────────────────

const defaultLinks: NavLink[] = [
  { label: "Events", href: "/events" },
  { label: "My Tickets", href: "/tickets" },
  { label: "Organizers", href: "/organizers" },
];

const Navbar: React.FC<NavbarProps> = ({
  links = defaultLinks,
  user = null,
  onLogin,
  onLogout,
  logoText = "NovEvent",
  logoHref = "/",
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // Close mobile menu on escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setDropdownOpen(false);
      }
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, []);

  // Lock scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-40 bg-white"
        style={{
          borderBottom: "1px solid #f0f4f4",
          boxShadow: "0 1px 16px rgba(0,128,128,0.06)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-6">

          {/* ── Logo ── */}
          <Link
            href={logoHref}
            className="relative w-34.5 h-10 "
          >
           {/* <div className=""> */}
              <Image src={logo} alt="novtryx" fill className="object-contain" />
           {/* </div> */}
           
          </Link>

          {/* ── Desktop Nav Links ── */}
          <ul className="hidden md:flex items-center gap-1 flex-1">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={[
                    "relative px-3 py-1.5 text-sm font-medium rounded-lg transition-colors duration-150",
                    link.active
                      ? "text-[#008080]"
                      : "text-[#36454F]/70 hover:text-[#36454F] hover:bg-[#008080]/5",
                  ].join(" ")}
                >
                  {link.label}
                  {link.active && (
                    <span
                      className="absolute bottom-0 left-3 right-3 h-[2px] rounded-full"
                      style={{ background: "#008080" }}
                    />
                  )}
                </Link>
              </li>
            ))}
          </ul>

          {/* ── Desktop Right ── */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              // Avatar dropdown
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setDropdownOpen((p) => !p)}
                  className="flex items-center gap-2 px-2 py-1.5 rounded-xl hover:bg-[#008080]/5 transition-colors duration-150 focus:outline-none"
                >
                  <Avatar user={user} />
                  <div className="text-left leading-tight">
                    <p className="text-xs font-semibold text-[#36454F] max-w-[100px] truncate">
                      {user.name}
                    </p>
                  </div>
                  <MdKeyboardArrowDown
                    className="text-[#36454F]/40 text-base transition-transform duration-200"
                    style={{
                      transform: dropdownOpen ? "rotate(180deg)" : "rotate(0)",
                    }}
                  />
                </button>

                {/* Dropdown */}
                {dropdownOpen && (
                  <div
                    className="absolute right-0 mt-2 w-56 bg-white rounded-2xl py-2 z-50"
                    style={{
                      border: "1px solid #f0f4f4",
                      boxShadow:
                        "0 8px 32px rgba(0,128,128,0.1), 0 2px 8px rgba(0,0,0,0.06)",
                    }}
                  >
                    {/* User info */}
                    <div className="px-4 py-3 border-b border-gray-50">
                      <p className="text-sm font-semibold text-[#36454F] truncate">
                        {user.name}
                      </p>
                      <p className="text-xs text-[#36454F]/50 truncate mt-0.5">
                        {user.email}
                      </p>
                    </div>

                    {/* Menu items */}
                    <div className="py-1">
                      {[
                        { icon: MdPerson, label: "Profile", href: "/profile" },
                        { icon: MdBookmarks, label: "My Tickets", href: "/tickets" },
                        { icon: MdSettings, label: "Settings", href: "/settings" },
                      ].map(({ icon: Icon, label, href }) => (
                        <Link
                          key={href}
                          href={href}
                          onClick={() => setDropdownOpen(false)}
                          className="flex items-center gap-3 px-4 py-2.5 text-sm text-[#36454F]/70 hover:text-[#36454F] hover:bg-[#008080]/5 transition-colors duration-150"
                        >
                          <Icon className="text-base text-[#008080]/70" />
                          {label}
                        </Link>
                      ))}
                    </div>

                    <div className="border-t border-gray-50 pt-1">
                      <button
                        onClick={() => {
                          setDropdownOpen(false);
                          onLogout?.();
                        }}
                        className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition-colors duration-150"
                      >
                        <MdLogout className="text-base" />
                        Sign out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              // Logged out
              <div className="flex items-center gap-2">
                <button
                  onClick={onLogin}
                  className="flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-[#36454F]/70 hover:text-[#36454F] rounded-lg hover:bg-gray-50 transition-colors duration-150"
                >
                  <MdLogin className="text-base" />
                  Log in
                </button>
                <Link
                  href="/register"
                  className="px-4 py-2 text-sm font-semibold text-white rounded-xl transition-all duration-150 hover:opacity-90 active:scale-95"
                  style={{
                    background: "#008080",
                    boxShadow: "0 2px 8px rgba(0,128,128,0.3)",
                  }}
                >
                  Get Started
                </Link>
              </div>
            )}
          </div>

          {/* ── Mobile Hamburger ── */}
          <button
            onClick={() => setMobileOpen((p) => !p)}
            className="md:hidden p-2 rounded-lg text-[#36454F]/60 hover:text-[#36454F] hover:bg-gray-100 transition-colors duration-150 focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <MdClose className="text-2xl" />
            ) : (
              <MdMenu className="text-2xl" />
            )}
          </button>
        </div>
      </nav>

      {/* ── Mobile Menu Overlay ── */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-30 md:hidden"
          style={{ backgroundColor: "rgba(54,69,79,0.4)", backdropFilter: "blur(2px)" }}
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* ── Mobile Menu Panel ── */}
      <div
        ref={mobileMenuRef}
        className={[
          "fixed top-16 left-0 right-0 z-30 md:hidden bg-white",
          "transition-all duration-300 ease-in-out overflow-hidden",
          mobileOpen ? "max-h-[80vh] opacity-100" : "max-h-0 opacity-0 pointer-events-none",
        ].join(" ")}
        style={{ borderBottom: "1px solid #f0f4f4", boxShadow: "0 8px 24px rgba(0,128,128,0.08)" }}
      >
        <div className="px-4 py-4 flex flex-col gap-1">
          {/* Nav links */}
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className={[
                "flex items-center px-4 py-3 rounded-xl text-sm font-medium transition-colors duration-150",
                link.active
                  ? "bg-[#008080]/10 text-[#008080]"
                  : "text-[#36454F]/70 hover:bg-gray-50 hover:text-[#36454F]",
              ].join(" ")}
            >
              {link.label}
            </Link>
          ))}

          <div className="my-2 border-t border-gray-100" />

          {/* Auth section */}
          {user ? (
            <>
              {/* User info */}
              <div className="flex items-center gap-3 px-4 py-3 bg-[#008080]/5 rounded-xl mb-1">
                <Avatar user={user} size="sm" />
                <div className="leading-tight">
                  <p className="text-sm font-semibold text-[#36454F]">{user.name}</p>
                  <p className="text-xs text-[#36454F]/50">{user.email}</p>
                </div>
              </div>

              {[
                { icon: MdPerson, label: "Profile", href: "/profile" },
                { icon: MdBookmarks, label: "My Tickets", href: "/tickets" },
                { icon: MdSettings, label: "Settings", href: "/settings" },
              ].map(({ icon: Icon, label, href }) => (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-[#36454F]/70 hover:bg-gray-50 hover:text-[#36454F] transition-colors duration-150"
                >
                  <Icon className="text-base text-[#008080]/70" />
                  {label}
                </Link>
              ))}

              <button
                onClick={() => {
                  setMobileOpen(false);
                  onLogout?.();
                }}
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-red-500 hover:bg-red-50 transition-colors duration-150 mt-1"
              >
                <MdLogout className="text-base" />
                Sign out
              </button>
            </>
          ) : (
            <div className="flex flex-col gap-2 pt-1">
              <button
                onClick={() => {
                  setMobileOpen(false);
                  onLogin?.();
                }}
                className="flex items-center justify-center gap-2 w-full px-4 py-3 text-sm font-medium text-[#36454F] border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors duration-150"
              >
                <MdLogin className="text-base" />
                Log in
              </button>
              <Link
                href="/register"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center w-full px-4 py-3 text-sm font-semibold text-white rounded-xl transition-all duration-150 hover:opacity-90"
                style={{
                  background: "linear-gradient(135deg, #008080, #36454F)",
                  boxShadow: "0 2px 8px rgba(0,128,128,0.25)",
                }}
              >
                Get Started
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Spacer so page content clears the fixed navbar */}
      <div className="h-16" />
    </>
  );
};

export default Navbar;