"use client";

type SelectFieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
  required?: boolean;
};

export function SelectField({ label, value, onChange, options, required }: SelectFieldProps) {
  return (
    <label className="grid gap-2 text-sm font-semibold text-ink">
      <span>
        {label}
        {required ? <span className="ml-1 text-clay">*</span> : null}
      </span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        required={required}
        className="h-11 rounded-md border border-line bg-white px-3 text-sm font-normal text-ink outline-none transition focus:border-clay focus:ring-2 focus:ring-clay/15"
      >
        <option value="">请选择</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}
