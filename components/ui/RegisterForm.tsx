"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MdPerson, MdEmail, MdLock, MdConfirmationNumber, MdCheckCircle } from "react-icons/md";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import GoogleLoginButton from "./GoogleLoginButton";



//usage
//  <RegisterForm
//   onSubmit={async ({ name, email, password }) => {
//     await createAccount({ name, email, password });
//     router.push("/dashboard");
//   }}
//   loginHref="/auth/login"
// />

// ─── Types ────────────────────────────────────────────────────────────────────

interface RegisterFormProps {
  onSubmit?: (data: {
    name: string;
    email: string;
    password: string;
  }) => Promise<void> | void;
  logoText?: string;
  logoHref?: string;
  loginHref?: string;
  className?: string;
}

interface FormFields {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
  general?: string;
}

// ─── Password strength ────────────────────────────────────────────────────────

const getPasswordStrength = (password: string): { score: number; label: string; color: string } => {
  if (!password) return { score: 0, label: "", color: "" };
  let score = 0;
  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  if (score <= 1) return { score, label: "Weak", color: "#ef4444" };
  if (score === 2) return { score, label: "Fair", color: "#f59e0b" };
  if (score === 3) return { score, label: "Good", color: "#008080" };
  return { score, label: "Strong", color: "#10b981" };
};

// ─── Validation ───────────────────────────────────────────────────────────────

const validate = (fields: FormFields): FormErrors => {
  const errors: FormErrors = {};

  if (!fields.name.trim()) {
    errors.name = "Full name is required";
  } else if (fields.name.trim().length < 2) {
    errors.name = "Name must be at least 2 characters";
  }

  if (!fields.email.trim()) {
    errors.email = "Email is required";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
    errors.email = "Enter a valid email address";
  }

  if (!fields.password) {
    errors.password = "Password is required";
  } else if (fields.password.length < 8) {
    errors.password = "Password must be at least 8 characters";
  }

  if (!fields.confirmPassword) {
    errors.confirmPassword = "Please confirm your password";
  } else if (fields.confirmPassword !== fields.password) {
    errors.confirmPassword = "Passwords do not match";
  }

  return errors;
};

const validateField = (field: keyof FormFields, fields: FormFields): string | undefined =>
  validate(fields)[field];

// ─── RegisterForm ─────────────────────────────────────────────────────────────

const RegisterForm: React.FC<RegisterFormProps> = ({
  onSubmit,
  logoText = "Novtryx",
  logoHref = "/",
  loginHref = "/login",
  className = "",
}) => {
  const [fields, setFields] = useState<FormFields>({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<keyof FormFields, boolean>>({
    name: false,
    email: false,
    password: false,
    confirmPassword: false,
  });
  const [loading, setLoading] = useState(false);

  const strength = getPasswordStrength(fields.password);

  const updateField = (key: keyof FormFields, value: string) => {
    const updated = { ...fields, [key]: value };
    setFields(updated);

    // Clear error on change if field was already touched
    if (touched[key] && errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }

    // Re-validate confirmPassword live when password changes
    if (key === "password" && touched.confirmPassword) {
      const confirmErr = validateField("confirmPassword", updated);
      setErrors((prev) => ({ ...prev, confirmPassword: confirmErr }));
    }
  };

  const handleBlur = (field: keyof FormFields) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const err = validateField(field, fields);
    setErrors((prev) => ({ ...prev, [field]: err }));
  };

  const getValidationState = (field: keyof FormFields) => {
    if (!touched[field] || !fields[field]) return "default";
    return errors[field] ? "error" : "success";
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ name: true, email: true, password: true, confirmPassword: true });

    const allErrors = validate(fields);
    if (Object.keys(allErrors).length > 0) {
      setErrors(allErrors);
      return;
    }

    setErrors({});
    setLoading(true);
    try {
      await onSubmit?.({ name: fields.name, email: fields.email, password: fields.password });
    } catch (err: any) {
      setErrors({ general: err?.message ?? "Something went wrong. Please try again." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className={["w-full max-w-md mx-auto bg-white rounded-2xl overflow-hidden", className].join(" ")}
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
        <Link href={logoHref} className="flex items-center gap-2 mb-3">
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
          Create your account
        </h1>
        <p className="text-sm text-[#36454F]/45">
          Join thousands discovering events near them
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
            <span className="mt-0.5 shrink-0">⚠</span>
            {errors.general}
          </div>
        )}

        {/* Full name */}
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-[#36454F]">Full name</label>
          <Input
            type="text"
            placeholder="Emmanuel Adebayo"
            value={fields.name}
            onChange={(e) => updateField("name", e.target.value)}
            onBlur={() => handleBlur("name")}
            iconLeft={<MdPerson />}
            validationState={getValidationState("name")}
            errorMessage={errors.name}
            fullWidth
            autoComplete="name"
            disabled={loading}
          />
        </div>

        {/* Email */}
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-[#36454F]">Email address</label>
          <Input
            type="email"
            placeholder="you@example.com"
            value={fields.email}
            onChange={(e) => updateField("email", e.target.value)}
            onBlur={() => handleBlur("email")}
            iconLeft={<MdEmail />}
            validationState={getValidationState("email")}
            errorMessage={errors.email}
            fullWidth
            autoComplete="email"
            disabled={loading}
          />
        </div>

        {/* Password */}
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-[#36454F]">Password</label>
          <Input
            type="password"
            placeholder="Min. 8 characters"
            value={fields.password}
            onChange={(e) => updateField("password", e.target.value)}
            onBlur={() => handleBlur("password")}
            iconLeft={<MdLock />}
            validationState={getValidationState("password")}
            errorMessage={errors.password}
            fullWidth
            autoComplete="new-password"
            disabled={loading}
          />

          {/* Password strength meter */}
          {fields.password.length > 0 && (
            <div className="flex flex-col gap-1.5 mt-0.5">
              <div className="flex gap-1">
                {[1, 2, 3, 4].map((step) => (
                  <div
                    key={step}
                    className="flex-1 h-1 rounded-full transition-all duration-300"
                    style={{
                      background:
                        strength.score >= step ? strength.color : "#e2e8f0",
                    }}
                  />
                ))}
              </div>
              <span className="text-xs font-medium" style={{ color: strength.color }}>
                {strength.label} password
              </span>
            </div>
          )}
        </div>

        {/* Confirm password */}
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-[#36454F]">Confirm password</label>
          <Input
            type="password"
            placeholder="Re-enter your password"
            value={fields.confirmPassword}
            onChange={(e) => updateField("confirmPassword", e.target.value)}
            onBlur={() => handleBlur("confirmPassword")}
            iconLeft={<MdLock />}
            validationState={getValidationState("confirmPassword")}
            errorMessage={errors.confirmPassword}
            fullWidth
            autoComplete="new-password"
            disabled={loading}
          />
        </div>

        {/* Terms note */}
        <p className="text-xs text-[#36454F]/40 leading-relaxed -mt-1">
          By creating an account you agree to our{" "}
          <Link href="/terms" className="text-[#008080] hover:underline font-medium">
            Terms of Service
          </Link>{" "}
          and{" "}
          <Link href="/privacy" className="text-[#008080] hover:underline font-medium">
            Privacy Policy
          </Link>.
        </p>

        {/* Submit */}
        <Button
          type="submit"
          variant="primary"
          fullWidth
          loading={loading}
          size="lg"
          iconRight={!loading ? <MdCheckCircle /> : undefined}
        >
          {loading ? "Creating account…" : "Create account"}
        </Button>

        {/* Divider */}
        <div className="flex items-center gap-3">
          <div className="flex-1 border-t border-gray-100" />
          <span className="text-xs text-[#36454F]/30 font-medium">or</span>
          <div className="flex-1 border-t border-gray-100" />
        </div>

        {/* Google Signup */}
        <GoogleLoginButton />

        {/* Login link */}
        <p className="text-center text-sm text-[#36454F]/50">
          Already have an account?{" "}
          <Link
            href={loginHref}
            className="font-semibold text-[#008080] hover:text-[#006666] transition-colors duration-150"
          >
            Sign in
          </Link>
        </p>

      </form>
    </div>
  );
};

export default RegisterForm;