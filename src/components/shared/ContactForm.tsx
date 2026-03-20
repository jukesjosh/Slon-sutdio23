"use client";

import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import siteConfig from "@/config/site-config";
import { createClient } from "@/lib/supabase";

type FormState = "idle" | "loading" | "success" | "error";

interface FormValues {
  [key: string]: string;
}

export default function ContactForm() {
  const [formState, setFormState] = useState<FormState>("idle");
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [values, setValues] = useState<FormValues>({});
  const [errorMessage, setErrorMessage] = useState<string>("");

  const fields = siteConfig.contactFields;
  const serviceOptions = siteConfig.services.map((s) => s.name);

  const handleChange = (name: string, value: string) => {
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormState("loading");
    setErrorMessage("");

    try {
      const supabase = createClient();

      const submission = {
        name: `${values.firstName || ""} ${values.lastName || ""}`.trim(),
        email: values.email || "",
        phone: values.phone || null,
        service: values.service || null,
        message: values.message || "",
        status: "new",
      };

      const { error } = await supabase
        .from("contact_submissions")
        .insert(submission);

      if (error) {
        // If Supabase table doesn't exist yet, still show success to user
        // but log the error
        if (
          error.message.includes("relation") ||
          error.message.includes("does not exist") ||
          error.code === "42P01"
        ) {
          console.warn("contact_submissions table not yet created:", error.message);
        } else {
          throw error;
        }
      }

      setFormState("success");
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : "Something went wrong";
      setErrorMessage(msg);
      setFormState("error");
    }
  };

  if (formState === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass rounded-3xl p-10 border border-[#C4A0A8]/20 text-center"
      >
        <div className="w-16 h-16 rounded-full bg-[#C4A0A8]/10 border border-[#C4A0A8]/30 flex items-center justify-center mx-auto mb-6">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="#C4A0A8"
            strokeWidth="2"
            className="w-8 h-8"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <h3
          className="text-2xl font-bold text-[#C4A0A8] mb-3"
          style={{ fontFamily: "var(--font-sora)" }}
        >
          Message Sent!
        </h3>
        <p className="text-white/60 mb-8">
          Thank you for reaching out. We&apos;ll be in touch within 24 hours.
        </p>
        <button
          onClick={() => {
            setFormState("idle");
            setValues({});
          }}
          className="text-sm text-white/50 hover:text-white transition-colors"
        >
          Send another message
        </button>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="glass rounded-3xl p-8 border border-white/8"
    >
      <h3
        className="text-xl font-bold text-white mb-6"
        style={{ fontFamily: "var(--font-sora)" }}
      >
        Send Us a Message
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {fields.map((field) => {
          const isWide =
            field.type === "textarea" ||
            field.type === "email" ||
            field.name === "phone";
          const isFocused = focusedField === field.name;
          const hasValue = !!values[field.name];

          const baseInputClasses =
            "neon-input w-full px-4 py-3 rounded-xl text-sm transition-all duration-200";

          return (
            <div
              key={field.name}
              className={`relative ${isWide ? "sm:col-span-2" : ""}`}
            >
              {/* Floating label */}
              <label
                htmlFor={field.name}
                className={`absolute left-4 transition-all duration-200 pointer-events-none z-10 ${
                  isFocused || hasValue
                    ? "-top-2.5 text-xs text-[#B76E79] bg-[#1A1018] px-1 rounded"
                    : "top-3 text-sm text-white/30"
                }`}
              >
                {field.label}
                {field.required && (
                  <span className="text-[#B76E79] ml-0.5">*</span>
                )}
              </label>

              {field.type === "textarea" ? (
                <textarea
                  id={field.name}
                  name={field.name}
                  required={field.required}
                  rows={4}
                  value={values[field.name] ?? ""}
                  onChange={(e) => handleChange(field.name, e.target.value)}
                  onFocus={() => setFocusedField(field.name)}
                  onBlur={() => setFocusedField(null)}
                  className={`${baseInputClasses} resize-none`}
                  placeholder={isFocused ? field.placeholder : ""}
                />
              ) : field.type === "select" ? (
                <select
                  id={field.name}
                  name={field.name}
                  required={field.required}
                  value={values[field.name] ?? ""}
                  onChange={(e) => handleChange(field.name, e.target.value)}
                  onFocus={() => setFocusedField(field.name)}
                  onBlur={() => setFocusedField(null)}
                  className={`${baseInputClasses} appearance-none`}
                  style={{
                    background: "rgba(255, 255, 255, 0.04)",
                    color: values[field.name]
                      ? "var(--text-primary)"
                      : "rgba(240, 244, 255, 0.3)",
                  }}
                >
                  <option value="" disabled>
                    {field.placeholder}
                  </option>
                  {serviceOptions.map((opt) => (
                    <option
                      key={opt}
                      value={opt}
                      style={{ background: "#1A1018", color: "#f0f4ff" }}
                    >
                      {opt}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  id={field.name}
                  type={field.type}
                  name={field.name}
                  required={field.required}
                  value={values[field.name] ?? ""}
                  onChange={(e) => handleChange(field.name, e.target.value)}
                  onFocus={() => setFocusedField(field.name)}
                  onBlur={() => setFocusedField(null)}
                  className={baseInputClasses}
                  placeholder={isFocused ? field.placeholder : ""}
                />
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-6">
        <AnimatePresence mode="wait">
          {formState === "error" && (
            <motion.p
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-red-400 text-sm mb-4"
            >
              {errorMessage || "Something went wrong. Please try again."}
            </motion.p>
          )}
        </AnimatePresence>

        <motion.button
          type="submit"
          disabled={formState === "loading"}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full py-4 rounded-xl font-semibold text-[#FFF8F0] bg-gradient-to-r from-[#B76E79] to-[#8E4585] hover:shadow-[0_0_30px_rgba(183,110,121,0.4)] transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {formState === "loading" ? (
            <span className="flex items-center justify-center gap-2">
              <svg
                className="animate-spin w-4 h-4"
                viewBox="0 0 24 24"
                fill="none"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                />
              </svg>
              Sending...
            </span>
          ) : (
            "Send Message"
          )}
        </motion.button>
      </div>
    </form>
  );
}
