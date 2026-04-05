"use client";

import Link from "next/link";
import { ReactNode, useState } from "react";
import {
    MdDashboard,
    MdEvent,
    MdConfirmationNumber,
    MdPeople,
    MdBarChart,
    MdPayments,
    MdSettings,
    MdAdd,
    MdMenu,
    MdClose,
} from "react-icons/md";
import { usePathname } from "next/navigation";

type Props = {
    children: ReactNode;
};

const navLinks = [
    { label: "Overview", href: "/dashboard", icon: <MdDashboard /> },
    { label: "Events", href: "/dashboard/events", icon: <MdEvent /> },
    { label: "Create Event", href: "/dashboard/events/create", icon: <MdAdd /> },
    { label: "Tickets", href: "/dashboard/tickets", icon: <MdConfirmationNumber /> },
    { label: "Attendees", href: "/dashboard/attendees", icon: <MdPeople /> },
    { label: "Analytics", href: "/dashboard/analytics", icon: <MdBarChart /> },
    { label: "Payouts", href: "/dashboard/payouts", icon: <MdPayments /> },
    { label: "Settings", href: "/dashboard/settings", icon: <MdSettings /> },
];

const OrganizerLayout = ({ children }: Props) => {
    const pathname = usePathname();
    const [open, setOpen] = useState(false);

    const NavItems = () => (
        <>
            {navLinks.map((link) => {
                const isActive =
                    link.href === "/dashboard"
                        ? pathname === "/dashboard"       // exact match only for Overview
                        : pathname === link.href || pathname.startsWith(link.href + "/");


                return (
                    <Link
                        key={link.label}
                        href={link.href}
                        onClick={() => setOpen(false)}
                        className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all
              ${isActive
                                ? "bg-[#008080]/10 text-[#008080]"
                                : "text-[#36454F] hover:bg-[#f0f6f6]"
                            }`}
                    >
                        <span className="text-lg">{link.icon}</span>
                        {link.label}
                    </Link>
                );
            })}
        </>
    );

    return (
        <div className="max-h-screen flex overflow-y-hidden bg-[#f7fbfb]">
            {/* ── Sidebar (Desktop) ── */}
            <aside className="hidden md:flex flex-col w-64 bg-white border-r border-[#e8f0f0]">
                {/* Logo */}
                <div className="h-16 flex items-center px-6 border-b border-[#f0f6f6]">
                    <span className="flex items-center gap-2 font-extrabold text-lg text-[#36454F]">
                        <span className="w-8 h-8 rounded-lg bg-[#008080] flex items-center justify-center text-white">
                            🎟
                        </span>
                        Tickr<span className="text-[#008080]">.</span>
                    </span>
                </div>

                {/* Nav */}
                <nav className="flex-1 px-4 py-6 flex flex-col gap-1">
                    <NavItems />
                </nav>
            </aside>

            {/* ── Mobile Sidebar ── */}
            {open && (
                <div className="fixed inset-0 z-50 flex md:hidden">
                    {/* Overlay */}
                    <div
                        className="absolute inset-0 bg-black/30"
                        onClick={() => setOpen(false)}
                    />

                    {/* Drawer */}
                    <div className="relative w-64 bg-white h-full shadow-xl p-4 flex flex-col">
                        <div className="flex items-center justify-between mb-6">
                            <span className="font-bold text-[#36454F]">Menu</span>
                            <button onClick={() => setOpen(false)}>
                                <MdClose size={22} />
                            </button>
                        </div>

                        <nav className="flex flex-col gap-1">
                            <NavItems />
                        </nav>
                    </div>
                </div>
            )}

            {/* ── Main ── */}
            <div className="flex-1 flex flex-col max-h-full  ">
                {/* Topbar */}
                <header className="h-fit py-4 bg-white border-b border-[#e8f0f0] flex items-center justify-between px-4 sm:px-6">
                    {/* Left */}
                    <div className="flex items-center gap-3">
                        <button
                            className="md:hidden"
                            onClick={() => setOpen(true)}
                        >
                            <MdMenu size={24} />
                        </button>

                        <h1 className="text-base sm:text-lg font-semibold text-[#36454F]">
                            Dashboard
                        </h1>
                    </div>

                    {/* Right */}
                    <div className="flex items-center gap-3">
                        {/* Quick action */}
                        <Link
                            href="/dashboard/events/create"
                            className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-white bg-[#008080] hover:bg-[#006666] transition"
                        >
                            <MdAdd />
                            New Event
                        </Link>

                        {/* Avatar */}
                        <div className="w-9 h-9 rounded-full bg-[#008080] text-white flex items-center justify-center text-sm font-bold">
                            E
                        </div>
                    </div>
                </header>

                {/* Content */}
                <main className="  p-4 sm:p-6 h-full overflow-y-auto  ">
                    <div className="max-w-7xl mx-auto h-fit ">{children}</div>
                </main>
            </div>
        </div>
    );
};

export default OrganizerLayout;
