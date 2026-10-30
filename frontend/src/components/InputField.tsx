"use client";

import { ReactNode } from "react";

interface InputFieldProps {
  label: string;
  icon: ReactNode;
  id: string;
  type?: string;
  placeholder?: string;
  value: string;
  onChange: (val: string) => void;
  required?: boolean;
  isTextArea?: boolean;
  rows?: number;
  options?: string[];
  error?: string;
}

export function InputField({
  label,
  icon,
  id,
  type = "text",
  placeholder,
  value,
  onChange,
  required = false,
  isTextArea = false,
  rows = 3,
  options,
  error,
}: InputFieldProps) {
  return (
    <div className="space-y-1.5 text-left">
      <label
        htmlFor={id}
        className="block text-xs font-semibold text-[#1e1927]"
      >
        {label}
      </label>

      <div className="relative flex items-center">
        {/* Left Icon */}
        <div className="pointer-events-none absolute left-3.5 flex items-center justify-center text-[#8c839c]">
          {icon}
        </div>

        {options ? (
          <select
            id={id}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            required={required}
            className="clay-input w-full rounded-2xl py-3 pl-10 pr-10 text-xs text-[#1e1927] transition-all appearance-none cursor-pointer"
          >
            {options.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        ) : isTextArea ? (
          <textarea
            id={id}
            rows={rows}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            required={required}
            className="clay-input w-full rounded-2xl py-3 pl-10 pr-4 text-xs text-[#1e1927] placeholder:text-[#8c839c]/70 transition-all resize-none"
          />
        ) : (
          <input
            id={id}
            type={type}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            required={required}
            className="clay-input w-full rounded-2xl py-3 pl-10 pr-4 text-xs text-[#1e1927] placeholder:text-[#8c839c]/70 transition-all"
          />
        )}
      </div>

      {error && <p className="mt-1 text-[11px] text-red-500">{error}</p>}
    </div>
  );
}

