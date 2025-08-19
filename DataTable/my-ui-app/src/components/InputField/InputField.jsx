import React, { useState } from "react";
import clsx from "clsx";

const sizes = {
  sm: "px-2 py-1 text-sm",
  md: "px-3 py-2 text-base",
  lg: "px-4 py-3 text-lg",
};

const variants = {
  filled: "bg-gray-100 border border-gray-300 focus:ring-2 focus:ring-blue-400",
  outlined:
    "border border-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-300",
  ghost: "bg-transparent border-b-2 border-gray-300 focus:border-blue-500",
};

function InputField({
  value,
  onChange,
  label,
  placeholder,
  helperText,
  errorMessage,
  disabled,
  invalid,
  variant = "outlined",
  size = "md",
  type = "text",
}) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="flex flex-col space-y-1 w-full">
      {label && (
        <label className="font-medium text-gray-700 dark:text-gray-300">
          {label}
        </label>
      )}
      <div className="relative">
        <input
          type={type === "password" && showPassword ? "text" : type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          className={clsx(
            "rounded-xl w-full outline-none transition-all duration-200",
            sizes[size],
            variants[variant],
            disabled && "opacity-50 cursor-not-allowed",
            invalid && "border-red-500 focus:ring-red-500"
          )}
        />
        {type === "password" && (
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
          >
            {showPassword ? "🙈" : "👁️"}
          </button>
        )}
      </div>
      {helperText && !invalid && (
        <p className="text-sm text-gray-500">{helperText}</p>
      )}
      {invalid && errorMessage && (
        <p className="text-sm text-red-500">{errorMessage}</p>
      )}
    </div>
  );
}

export default InputField;
