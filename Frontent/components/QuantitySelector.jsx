export default function QuantitySelector({
  value = 1,
  onChange,
  min = 1,
  max = 99,
  compact = false,
}) {
  const safeMax = Math.max(min, Number(max) || min);
  const buttonClass = compact
    ? "flex h-8 w-8 items-center justify-center text-sm font-bold text-slate-600 transition hover:bg-[#f0ebe2] disabled:opacity-30"
    : "flex h-10 w-10 items-center justify-center text-lg font-bold text-slate-600 transition hover:bg-[#f0ebe2] disabled:opacity-30";

  return (
    <div className="inline-flex items-center overflow-hidden rounded-full border border-[#ddd7cb] bg-white">
      <button
        type="button"
        onClick={() => onChange?.(Math.max(min, value - 1))}
        disabled={value <= min}
        className={buttonClass}
        aria-label="Decrease quantity"
      >
        −
      </button>
      <span
        className={`min-w-8 text-center font-black text-[#0b1220] ${
          compact ? "text-sm" : "text-base"
        }`}
        aria-live="polite"
      >
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange?.(Math.min(safeMax, value + 1))}
        disabled={value >= safeMax}
        className={buttonClass}
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  );
}
