"use client";

export default function CategoryFilter({
  categories = [],
  active = "",
  onSelect,
}) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-1 hide-scrollbar">
      <button
        type="button"
        onClick={() => onSelect?.("")}
        className={`shrink-0 rounded-full border px-4 py-2 text-sm font-bold transition ${
          !active
            ? "border-[#0b1220] bg-[#0b1220] text-white"
            : "border-[#ddd7cb] bg-white text-slate-600 hover:border-[#0b1220] hover:text-[#0b1220]"
        }`}
      >
        All products
      </button>
      {categories.map((category) => {
        const slug = category.slug || category;
        const label = category.name || category;
        const selected = active === slug;
        return (
          <button
            key={slug}
            type="button"
            onClick={() => onSelect?.(slug)}
            className={`shrink-0 rounded-full border px-4 py-2 text-sm font-bold transition ${
              selected
                ? "border-[#0b1220] bg-[#0b1220] text-white"
                : "border-[#ddd7cb] bg-white text-slate-600 hover:border-[#0b1220] hover:text-[#0b1220]"
            }`}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
