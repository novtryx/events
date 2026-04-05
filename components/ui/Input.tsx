"use client";

import React, { useState, useId } from "react";
import { MdVisibility, MdVisibilityOff, MdError, MdCheckCircle } from "react-icons/md";


//usage
  {/* Basic */}
// {/* <Input label="Email" placeholder="you@example.com" />

// {/* With icons */}
// <Input label="Search" iconLeft={<MdSearch />} placeholder="Search events..." />

// {/* Password */}
// <Input label="Password" type="password" placeholder="••••••••" />

// {/* Error */}
// <Input label="Email" errorMessage="Invalid email address" value="bademail" />

// {/* Success */}
// <Input label="Username" validationState="success" helperText="Username is available" />

// {/* Helper text */}
// <Input label="Ticket Ref" helperText="Found on your booking confirmation" />

// {/* Disabled */}
// <Input label="Read only" disabled value="Not editable" />

// {/* Full width */}
// <Input label="Full Name" fullWidth placeholder="Emmanuel" /> */}





type ValidationState = "default" | "error" | "success";

interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  label?: string;
  helperText?: string;
  errorMessage?: string;
  validationState?: ValidationState;
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
  fullWidth?: boolean;
}

const validationStyles: Record<ValidationState, string> = {
  default:
    "border-gray-300 focus-within:border-[#008080] focus-within:ring-[#008080]/20",
  error:
    "border-red-400 focus-within:border-red-500 focus-within:ring-red-500/20",
  success:
    "border-emerald-400 focus-within:border-emerald-500 focus-within:ring-emerald-500/20",
};

const validationTextStyles: Record<ValidationState, string> = {
  default: "text-[#36454F]/60",
  error: "text-red-500",
  success: "text-emerald-600",
};

const Input: React.FC<InputProps> = ({
  label,
  helperText,
  errorMessage,
  validationState = "default",
  iconLeft,
  iconRight,
  fullWidth = false,
  type = "text",
  disabled = false,
  className = "",
  id,
  ...props
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const generatedId = useId();
  const inputId = id ?? generatedId;

  const isPassword = type === "password";
  const resolvedType = isPassword ? (showPassword ? "text" : "password") : type;

  // error overrides validationState
  const state: ValidationState = errorMessage ? "error" : validationState;

  const hasRightSlot = iconRight || isPassword || state === "error" || state === "success";

  return (
    <div className={`flex flex-col gap-1.5 ${fullWidth ? "w-full" : "w-auto"}`}>

      {/* Label */}
      {label && (
        <label
          htmlFor={inputId}
          className={`text-sm font-medium ${
            disabled ? "text-gray-400" : "text-[#36454F]"
          }`}
        >
          {label}
        </label>
      )}

      {/* Input wrapper */}
      <div
        className={[
          "flex items-center gap-2 px-3 h-10 rounded-lg border bg-white",
          "transition-all duration-200",
          "focus-within:ring-2",
          validationStyles[state],
          disabled
            ? "bg-gray-50 border-gray-200 cursor-not-allowed opacity-60"
            : "",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
      >
        {/* Left icon */}
        {iconLeft && (
          <span className="shrink-0 text-[#36454F]/50 text-base leading-none">
            {iconLeft}
          </span>
        )}

        {/* Input */}
        <input
          id={inputId}
          type={resolvedType}
          disabled={disabled}
          className={[
            "flex-1 min-w-0 bg-transparent text-sm text-[#36454F]",
            "placeholder:text-gray-400 outline-none",
            "disabled:cursor-not-allowed",
          ].join(" ")}
          {...props}
        />

        {/* Right slot: custom icon OR password toggle OR validation icon */}
        {hasRightSlot && (
          <span className="shrink-0 flex items-center gap-1.5 text-base leading-none">
            {/* Validation icon (error/success) — only when not password */}
            {!isPassword && state === "error" && (
              <MdError className="text-red-500" />
            )}
            {!isPassword && state === "success" && (
              <MdCheckCircle className="text-emerald-500" />
            )}

            {/* Custom right icon */}
            {iconRight && !isPassword && (
              <span className="text-[#36454F]/50">{iconRight}</span>
            )}

            {/* Password toggle */}
            {isPassword && (
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="text-[#36454F]/50 hover:text-[#008080] transition-colors duration-150 focus:outline-none"
                tabIndex={-1}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <MdVisibilityOff /> : <MdVisibility />}
              </button>
            )}
          </span>
        )}
      </div>

      {/* Bottom text: error takes priority over helper */}
      {(errorMessage || helperText) && (
        <p className={`text-xs ${validationTextStyles[state]}`}>
          {errorMessage ?? helperText}
        </p>
      )}
    </div>
  );
};

export default Input;