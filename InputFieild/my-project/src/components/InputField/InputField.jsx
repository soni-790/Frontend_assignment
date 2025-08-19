import React, { useState } from "react";
import clsx from "clsx";

const sizeClasses = {
  sm: "px-2 py-1 text-sm rounded-md",
  md: "px-3 py-2 text-base rounded-lg",
  lg: "px-4 py-3 text-lg rounded-xl",
};

const variantClasses = {
  filled: "bg-gray-100 dark:bg-gray-700 focus:bg-white",
  outlined: "border border-gray-300 dark:border-gray-600 bg-transparent",
  ghost: "bg-transparent focus:bg-gray-50 dark:focus:bg-gray-800",
};

export default function InputField({
  value,
  onChange,
  label,
  placeholder,
  helperText,
  errorMessage,
  disabled = false,
  invalid = false,
  variant = "outlined",
  size = "md",
  type = "text",
  showClearButton = false,
  showPasswordToggle = false,
  loading = false,
}) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="flex flex-col w-full">
      {/* Label */}
      {label && (
        <label className="mb-1 text-sm font-medium text-gray-700 dark:text-gray-300">
          {label}
        </label>
      )}

      <div className="relative flex items-center">
        {/* Input */}
        <input
          type={showPassword ? "text" : type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled || loading}
          className={clsx(
            "w-full focus:outline-none focus:ring-2 transition",
            sizeClasses[size],
            variantClasses[variant],
            {
              "border-red-500 focus:ring-red-300": invalid,
              "text-gray-400 bg-gray-100 cursor-not-allowed":
                disabled || loading,
            }
          )}
        />

        {/* Clear Button */}
        {showClearButton && value && !disabled && (
          <button
            type="button"
            onClick={() => onChange?.({ target: { value: "" } })}
            className="absolute right-2 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
          >
            ✕
          </button>
        )}

        {/* Password Toggle */}
        {showPasswordToggle && type === "password" && (
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            className="absolute right-2 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
          >
            {showPassword ? "🙈" : "👁️"}
          </button>
        )}

        {/* Loading Spinner */}
        {loading && (
          <div className="absolute right-2 animate-spin border-2 border-gray-400 border-t-transparent rounded-full w-4 h-4"></div>
        )}
      </div>

      {/* Helper / Error Text */}
      {invalid && errorMessage ? (
        <span className="mt-1 text-sm text-red-500">{errorMessage}</span>
      ) : (
        helperText && (
          <span className="mt-1 text-sm text-gray-500">{helperText}</span>
        )
      )}
    </div>
  );
}
