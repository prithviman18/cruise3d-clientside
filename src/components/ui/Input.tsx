import React, { forwardRef } from 'react';
import { clsx } from 'clsx';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  icon?: string;
  iconPosition?: 'left' | 'right';
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      label,
      error,
      helperText,
      icon,
      iconPosition = 'left',
      type = 'text',
      id,
      disabled,
      ...props
    },
    ref
  ) => {
    const inputId = id || React.useId();
    const helperId = `${inputId}-helper`;
    const errorId = `${inputId}-error`;

    return (
      <div className="flex flex-col gap-1.5 w-full">
        {label && (
          <label
            htmlFor={inputId}
            className={clsx(
              'text-sm font-medium transition-colors duration-200 select-none cursor-pointer',
              disabled ? 'text-gray-400' : 'text-gray-700'
            )}
          >
            {label}
          </label>
        )}

        <div className="relative flex items-center w-full">
          {icon && iconPosition === 'left' && (
            <span
              className={clsx(
                'material-symbols-outlined absolute left-3 select-none text-[1.25rem] pointer-events-none',
                error ? 'text-red-400' : disabled ? 'text-gray-300' : 'text-gray-400'
              )}
            >
              {icon}
            </span>
          )}

          <input
            id={inputId}
            ref={ref}
            type={type}
            disabled={disabled}
            aria-describedby={clsx(helperText && helperId, error && errorId) || undefined}
            className={clsx(
              'w-full px-3.5 py-2 text-sm bg-white border rounded-lg shadow-xs outline-none transition-all duration-200 focus-visible:ring-2 focus-visible:ring-offset-0 disabled:bg-gray-50 disabled:text-gray-400 disabled:border-gray-200 disabled:shadow-none placeholder-gray-400',
              icon && iconPosition === 'left' && 'pl-10',
              icon && iconPosition === 'right' && 'pr-10',
              error
                ? 'border-red-300 text-red-900 focus-visible:border-red-500 focus-visible:ring-red-500/20 focus-visible:ring-2'
                : 'border-gray-300 text-gray-900 hover:border-gray-400 focus-visible:border-blue-500 focus-visible:ring-blue-500/20 focus-visible:ring-2',
              className
            )}
            {...props}
          />

          {icon && iconPosition === 'right' && (
            <span
              className={clsx(
                'material-symbols-outlined absolute right-3 select-none text-[1.25rem] pointer-events-none',
                error ? 'text-red-400' : disabled ? 'text-gray-300' : 'text-gray-400'
              )}
            >
              {icon}
            </span>
          )}
        </div>

        {error && (
          <p id={errorId} role="alert" className="text-xs text-red-600 font-medium">
            {error}
          </p>
        )}

        {!error && helperText && (
          <p id={helperId} className="text-xs text-gray-500">
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
