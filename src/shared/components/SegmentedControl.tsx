export interface SegmentedOption<T extends string> {
  value: T;
  label: string;
}

export interface SegmentedControlProps<T extends string> {
  options: Array<SegmentedOption<T>>;
  value: T;
  onChange: (next: T) => void;
  ariaLabel: string;
  mono?: boolean;
}

export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
  mono = false,
}: SegmentedControlProps<T>) {
  return (
    <div
      className="inline-flex items-center rounded border border-neutral-200 bg-neutral-50 p-0.5"
      role="group"
      aria-label={ariaLabel}
    >
      {options.map((opt) => {
        const active = value === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            aria-pressed={active}
            className={`rounded-sm px-2.5 py-1 text-xs font-medium transition-colors ${
              mono ? 'font-mono text-[11px]' : ''
            } ${
              active
                ? 'bg-white text-neutral-950 shadow-xs ring-1 ring-neutral-200'
                : 'text-neutral-600 hover:text-neutral-950'
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
