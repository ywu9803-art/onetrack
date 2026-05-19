"use client";

import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

type CheckboxGroupProps = {
  label: string;
  options: string[];
  value: string[];
  onChange: (value: string[]) => void;
  max?: number;
  required?: boolean;
  helper?: string;
};

export function CheckboxGroup({
  label,
  options,
  value,
  onChange,
  max,
  required,
  helper,
}: CheckboxGroupProps) {
  const reachedMax = typeof max === "number" && value.length >= max;

  function toggle(option: string) {
    const selected = value.includes(option);
    if (selected) {
      onChange(value.filter((item) => item !== option));
      return;
    }
    if (max && value.length >= max) return;
    onChange([...value, option]);
  }

  return (
    <div className="grid gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label className="text-sm font-semibold text-ink">
          {label}
          {required ? <span className="ml-1 text-clay">*</span> : null}
        </label>
        {max ? (
          <span className="text-xs text-muted">
            已选 {value.length}/{max}
          </span>
        ) : null}
      </div>
      {helper ? <p className="text-xs leading-5 text-muted">{helper}</p> : null}
      <div className="grid gap-2 sm:grid-cols-2">
        {options.map((option) => {
          const selected = value.includes(option);
          const disabled = !selected && reachedMax;
          return (
            <button
              key={option}
              type="button"
              onClick={() => toggle(option)}
              disabled={disabled}
              className={cn(
                "flex min-h-11 items-start gap-2 rounded-md border px-3 py-2 text-left text-sm leading-5 transition",
                selected
                  ? "border-clay bg-[#fff1e8] text-ink shadow-sm"
                  : "border-line bg-white/55 text-[#34302a] hover:border-[#ccbda9] hover:bg-white",
                disabled && "cursor-not-allowed opacity-45 hover:border-line hover:bg-white/55",
              )}
              aria-pressed={selected}
            >
              <span
                className={cn(
                  "mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border",
                  selected ? "border-clay bg-clay text-white" : "border-[#cbbdaa] bg-white",
                )}
              >
                {selected ? <Check className="h-3 w-3" aria-hidden="true" /> : null}
              </span>
              <span>{option}</span>
            </button>
          );
        })}
      </div>
      {reachedMax ? (
        <p className="text-xs text-clay">最多选择 {max} 个，取消一个后可以更换。</p>
      ) : null}
    </div>
  );
}
