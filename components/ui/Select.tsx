'use client';

import React, { useState, useRef, useEffect } from 'react';
import { cn } from '@/lib/utils';

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps {
  value?: string;
  onValueChange?: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
  children?: React.ReactNode;
  options?: SelectOption[];
}

const Select = React.forwardRef<HTMLButtonElement, SelectProps>(
  ({ value, onValueChange, placeholder = 'Sélectionner...', disabled, className, options = [] }, ref) => {
    const [isOpen, setIsOpen] = useState(false);
    const selectRef = useRef<HTMLDivElement>(null);

    // Close on outside click
    useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
        if (selectRef.current && !selectRef.current.contains(event.target as Node)) {
          setIsOpen(false);
        }
      };

      if (isOpen) {
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
      }
    }, [isOpen]);

    const selectedOption = options.find(opt => opt.value === value);
    const displayValue = selectedOption?.label || placeholder;

    return (
      <div ref={selectRef} className="relative">
        <button
          type="button"
          ref={ref}
          onClick={() => !disabled && setIsOpen(!isOpen)}
          disabled={disabled}
          className={cn(
            'flex h-10 w-full items-center justify-between rounded-lg border border-slate-700/50 bg-slate-800/30 px-3 py-2 text-sm text-slate-light',
            'focus:outline-none focus:ring-2 focus:ring-[#4C9AFF]/50 focus:border-[#4C9AFF]/50',
            'disabled:cursor-not-allowed disabled:opacity-50',
            'transition-all duration-200',
            isOpen && 'ring-2 ring-[#4C9AFF]/50 border-[#4C9AFF]/50',
            className
          )}
        >
          <span className={!selectedOption ? 'text-slate-muted/60' : ''}>
            {displayValue}
          </span>
          <svg
            className={cn(
              'h-4 w-4 transition-transform duration-200',
              isOpen && 'rotate-180'
            )}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </button>

        {isOpen && (
          <div className="absolute z-50 mt-1 w-full rounded-lg border border-slate-700/50 bg-slate-800/95 backdrop-blur-sm shadow-xl">
            <div className="max-h-60 overflow-auto p-1">
              {options.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => {
                    onValueChange?.(option.value);
                    setIsOpen(false);
                  }}
                  className={cn(
                    'w-full rounded-md px-3 py-2 text-left text-sm transition-colors',
                    'hover:bg-slate-700/50 focus:bg-slate-700/50 focus:outline-none',
                    value === option.value && 'bg-accent/20 text-accent'
                  )}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }
);
Select.displayName = 'Select';

export { Select };
