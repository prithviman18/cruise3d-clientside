import React, { forwardRef } from 'react';
import { clsx } from 'clsx';
import { Spinner } from './Spinner';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  icon?: string;
  iconPosition?: 'left' | 'right';
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = 'primary',
      size = 'md',
      isLoading = false,
      icon,
      iconPosition = 'left',
      disabled,
      children,
      type = 'button',
      ...props
    },
    ref
  ) => {
    const baseStyles =
      'inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 select-none cursor-pointer';

    const variants = {
      primary: 'bg-blue-600 hover:bg-blue-700 text-white shadow-sm hover:shadow-md border border-transparent',
      secondary: 'bg-gray-100 hover:bg-gray-200 text-gray-900 border border-transparent',
      outline: 'bg-white hover:bg-gray-50 text-gray-700 border border-gray-300 shadow-sm',
      ghost: 'bg-transparent hover:bg-gray-100 text-gray-700 border border-transparent',
      danger: 'bg-red-600 hover:bg-red-700 text-white shadow-sm hover:shadow-md border border-transparent focus-visible:outline-red-600',
    };

    const sizes = {
      sm: 'px-3 py-1.5 text-xs gap-1.5',
      md: 'px-4 py-2 text-sm gap-2',
      lg: 'px-5 py-2.5 text-base gap-2.5',
    };

    const spinnerVariant = variant === 'primary' || variant === 'danger' ? 'white' : 'current';

    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled || isLoading}
        className={clsx(
          baseStyles,
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      >
        {isLoading && (
          <Spinner size={size === 'lg' ? 'md' : 'sm'} variant={spinnerVariant} />
        )}
        {!isLoading && icon && iconPosition === 'left' && (
          <span className="material-symbols-outlined select-none text-[1.25em] leading-none">
            {icon}
          </span>
        )}
        {children}
        {!isLoading && icon && iconPosition === 'right' && (
          <span className="material-symbols-outlined select-none text-[1.25em] leading-none">
            {icon}
          </span>
        )}
      </button>
    );
  }
);

Button.displayName = 'Button';
