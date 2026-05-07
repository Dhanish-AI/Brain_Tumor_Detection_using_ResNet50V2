"use client";

import { InputHTMLAttributes, forwardRef } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, icon, className = "", ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            {label}
          </label>
        )}
        <div className="relative">
          {icon && (
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500 [&>svg]:w-[18px] [&>svg]:h-[18px]">
              {icon}
            </div>
          )}
          <input
            ref={ref}
            className={`
              w-full rounded-xl border bg-white dark:bg-slate-800 box-border
              h-12 text-[15px] leading-none text-slate-900 dark:text-white
              placeholder-slate-400 dark:placeholder-slate-500
              placeholder:text-[15px]
              px-4
              transition-colors duration-200
              focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500
              disabled:opacity-50 disabled:cursor-not-allowed
              ${icon ? "!pl-11" : ""}
              ${
                error
                  ? "border-red-400 dark:border-red-500 focus:ring-red-500/40"
                  : "border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600"
              }
              ${className}
            `}
            {...props}
          />
        </div>
        {error && (
          <p className="mt-1.5 text-xs text-red-500">{error}</p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";

export default Input;
