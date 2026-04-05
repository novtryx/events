"use client";

import { ReactNode } from "react";
import { MdConfirmationNumber } from "react-icons/md";

type AuthWrapperProps = {
  children: ReactNode;
};

const AuthWrapper = ({ children }: AuthWrapperProps) => {
  return (
    <div
      className="min-h-screen w-full flex"
      style={{ background: "#f7fbfb" }}
    >
      {/* ── Left panel — decorative ── */}
      <div
        className="hidden lg:flex flex-col justify-between w-[45%] shrink-0 p-12 relative overflow-hidden"
        style={{ background: "#008080" }}
      >
        {/* Background pattern */}
        <div className="absolute inset-0 pointer-events-none">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path
                  d="M 40 0 L 0 0 0 40"
                  fill="none"
                  stroke="rgba(255,255,255,0.06)"
                  strokeWidth="1"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>

          {/* Decorative circles */}
          <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-white/5" />
          <div className="absolute -bottom-32 -left-16 w-80 h-80 rounded-full bg-white/5" />
        </div>

        {/* Logo */}
        <div className="relative flex items-center gap-2.5 z-10">
          <span className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center">
            <MdConfirmationNumber className="text-white text-lg" />
          </span>
          <span className="text-2xl font-extrabold text-white tracking-tight">
            Novtryx<span className="text-white/50">.</span>
          </span>
        </div>

        {/* Middle content */}
        <div className="relative z-10 flex flex-col gap-8">
          <div className="flex flex-col gap-4">
            <h2 className="text-white font-extrabold leading-tight text-3xl lg:text-4xl tracking-tight">
              Your next great
              <br />
              event starts here.
            </h2>
            <p className="text-white/60 text-sm leading-relaxed max-w-xs">
              Discover events, buy tickets instantly, and get them delivered straight to your inbox.
            </p>
          </div>

          {/* Feature pills */}
          <div className="flex flex-col gap-2.5">
            {[
              "Instant ticket delivery",
              "Secure payment processing",
              "Send tickets to friends",
              "All your events in one place",
            ].map((f) => (
              <div key={f} className="flex items-center gap-3">
                <span className="w-5 h-5 rounded-full flex items-center justify-center bg-white/15">
                  <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                    <path
                      d="M1 4L3.5 6.5L9 1"
                      stroke="white"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span className="text-sm text-white/75 font-medium">{f}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom quote */}
        <div className="relative z-10 p-5 rounded-2xl bg-white/10 border border-white/10">
          <p className="text-white/80 text-sm italic">
            &ldquo;I bought tickets for three events last weekend. Everything was seamless — from checkout to the door.&rdquo;
          </p>
          <div className="flex items-center gap-2.5 mt-3">
            <span className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white bg-white/20">
              TA
            </span>
            <div>
              <p className="text-white text-xs font-semibold">Tolu Adeyemi</p>
              <p className="text-white/45 text-xs">Lagos, Nigeria</p>
            </div>
          </div>
        </div>
      </div>

      {/* ── Right panel — form ── */}
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-12 sm:px-8">
        {/* Mobile logo */}
        {/* <div className="flex lg:hidden items-center gap-2 mb-8">
          <span className="w-8 h-8 rounded-xl flex items-center justify-center bg-teal-600">
            <MdConfirmationNumber className="text-white text-base" />
          </span>
          <span className="text-xl font-extrabold text-slate-700 tracking-tight">
            Tickr<span className="text-teal-600">.</span>
          </span>
        </div> */}

        {/* Form content */}
        <div className="w-full max-w-md">
          {children}
        </div>
      </div>
    </div>
  );
};

export default AuthWrapper;
