import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

export default function AuthInput({ label, name, type = "text", value, onChange, placeholder, icon: Icon, error, required = true, ...props }) {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === "password";
  const inputType = isPassword && showPassword ? "text" : type;

  return (
    <div className="min-w-0">
      <label htmlFor={name} className="mb-2 block text-sm font-medium text-[#292624]">
        {label}
      </label>

      <div className={`flex items-center gap-3 rounded-xl border bg-white/60 px-4 transition-all focus-within:border-[#b68f86] focus-within:ring-2 focus-within:ring-[#b68f86]/10 ${error ? "border-red-400" : "border-[#ded7d0]"}`}>
        {Icon && <Icon size={18} strokeWidth={1.7} className="shrink-0 text-[#b68f86]" />}

        <input {...props} id={name} name={name} type={inputType} value={value} onChange={onChange} placeholder={placeholder} required={required} aria-invalid={Boolean(error)} aria-describedby={error ? `${name}-error` : undefined} className="min-w-0 flex-1 bg-transparent py-3.5 text-sm text-[#292624] outline-none placeholder:text-[#a49b94] disabled:opacity-60" />

        {isPassword && (
          <button type="button" onClick={() => setShowPassword(previous => !previous)} className="shrink-0 text-[#77716b] transition-colors hover:text-[#b68f86]" aria-label={showPassword ? "Hide password" : "Show password"}>
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>

      {error && (
        <p id={`${name}-error`} role="alert" className="mt-1.5 text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}