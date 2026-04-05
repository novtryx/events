"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MdEmail, MdLock, MdConfirmationNumber } from "react-icons/md";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import GoogleLoginButton from "./GoogleLoginButton";



//usage
//  <LoginForm onSubmit={async ({ email, password }) => {
//   await signIn(email, password);
// }} />

// // With Next.js router redirect
// <LoginForm
//   onSubmit={async ({ email, password }) => {
//     await signIn("credentials", { email, password });
//     router.push("/dashboard");
//   }}
//   registerHref="/auth/register"
//   forgotPasswordHref="/auth/forgot-password"
// />

// ─── Types ────────────────────────────────────────────────────────────────────

interface LoginFormProps {
  onSubmit?: (data: { email: string; password: string }) => Promise<void> | void;
  logoText?: string;
  logoHref?: string;
  registerHref?: string;
  forgotPasswordHref?: string;
  className?: string;
}

interface FormErrors {
  email?: string;
  password?: string;
  general?: string;
}

// ─── Validation ───────────────────────────────────────────────────────────────

const validate = (email: string, password: string): FormErrors => {
  const errors: FormErrors = {};

  if (!email.trim()) {
    errors.email = "Email is required";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Enter a valid email address";
  }

  if (!password) {
    errors.password = "Password is required";
  } else if (password.length < 6) {
    errors.password = "Password must be at least 6 characters";
  }

  return errors;
};

// ─── LoginForm ────────────────────────────────────────────────────────────────

const LoginForm: React.FC<LoginFormProps> = ({
  onSubmit,
  logoText = "Novtryx",
  logoHref = "/",
  registerHref = "/register",
  forgotPasswordHref = "/forgot-password",
  className = "",
}) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState(false);
  const [touched, setTouched] = useState({ email: false, password: false });

  // Clear field error as soon as user starts typing
  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
    if (touched.email && errors.email) {
      setErrors((prev) => ({ ...prev, email: undefined }));
    }
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value);
    if (touched.password && errors.password) {
      setErrors((prev) => ({ ...prev, password: undefined }));
    }
  };

  const handleBlur = (field: "email" | "password") => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const fieldErrors = validate(email, password);
    setErrors((prev) => ({ ...prev, [field]: fieldErrors[field] }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ email: true, password: true });

    const fieldErrors = validate(email, password);
    if (Object.keys(fieldErrors).length > 0) {
      setErrors(fieldErrors);
      return;
    }

    setErrors({});
    setLoading(true);
    try {
      await onSubmit?.({ email, password });
    } catch (err: any) {
      setErrors({
        general: err?.message ?? "Invalid email or password. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className={[
        "w-full max-w-md mx-auto bg-white rounded-2xl overflow-hidden",
        className,
      ].join(" ")}
      style={{
        border: "1.5px solid #e8f0f0",
        boxShadow: "0 8px 40px rgba(0,128,128,0.09)",
      }}
    >
      {/* ── Header ── */}
      <div
        className="px-8 py-7 flex flex-col items-center gap-1 text-center"
        style={{
          borderBottom: "1.5px solid #f0f6f6",
          background: "linear-gradient(160deg, #f7fbfb 0%, #ffffff 100%)",
        }}
      >
        {/* Logo */}
        <Link
          href={logoHref}
          className="flex items-center gap-2 mb-3 group"
        >
          <span
            className="w-9 h-9 rounded-xl flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, #008080, #36454F)" }}
          >
            <MdConfirmationNumber className="text-white text-lg" />
          </span>
          <span
            className="text-xl font-extrabold tracking-tight"
            style={{ color: "#36454F", letterSpacing: "-0.03em" }}
          >
            {logoText}
            <span style={{ color: "#008080" }}>.</span>
          </span>
        </Link>

        <h1
          className="text-lg font-bold text-[#36454F]"
          style={{ letterSpacing: "-0.02em" }}
        >
          Welcome back
        </h1>
        <p className="text-sm text-[#36454F]/45">
          Sign in to access your tickets and events
        </p>
      </div>

      {/* ── Form body ── */}
      <form onSubmit={handleSubmit} noValidate className="px-8 py-7 flex flex-col gap-5">

        {/* General error */}
        {errors.general && (
          <div
            className="flex items-start gap-2.5 px-4 py-3 rounded-xl text-sm text-red-600 font-medium"
            style={{
              background: "rgba(239,68,68,0.06)",
              border: "1px solid rgba(239,68,68,0.2)",
            }}
          >
            <span className="mt-0.5 shrink-0 text-red-400">⚠</span>
            {errors.general}
          </div>
        )}

        {/* Email */}
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-[#36454F]">
            Email address
          </label>
          <Input
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={handleEmailChange}
            onBlur={() => handleBlur("email")}
            iconLeft={<MdEmail />}
            validationState={errors.email ? "error" : touched.email && email && !errors.email ? "success" : "default"}
            errorMessage={errors.email}
            fullWidth
            autoComplete="email"
            disabled={loading}
          />
        </div>

        {/* Password */}
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <label className="text-sm font-semibold text-[#36454F]">
              Password
            </label>
            <Link
              href={forgotPasswordHref}
              className="text-xs font-medium text-[#008080] hover:text-[#006666] transition-colors duration-150"
            >
              Forgot password?
            </Link>
          </div>
          <Input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={handlePasswordChange}
            onBlur={() => handleBlur("password")}
            iconLeft={<MdLock />}
            validationState={errors.password ? "error" : touched.password && password && !errors.password ? "success" : "default"}
            errorMessage={errors.password}
            fullWidth
            autoComplete="current-password"
            disabled={loading}
          />
        </div>

        {/* Submit */}
        <Button
  type="submit"
  variant="primary"
  fullWidth
  loading={loading}
  size="lg"
>
  {loading ? "Signing in…" : "Sign in"}
</Button>

{/* Divider */}
<div className="flex items-center gap-3">
  <div className="flex-1 border-t border-gray-100" />
  <span className="text-xs text-[#36454F]/30 font-medium">or</span>
  <div className="flex-1 border-t border-gray-100" />
</div>

{/* Google Login */}
<GoogleLoginButton />

{/* Register link */}
<p className="text-center text-sm text-[#36454F]/50">
  Don&apos;t have an account?{" "}
  <Link
    href={registerHref}
    className="font-semibold text-[#008080] hover:text-[#006666] transition-colors duration-150"
  >
    Create one
  </Link>
</p>
      </form>
    

    </div>
  );
};

export default LoginForm;