"use client";

function buildPages(current, total) {
  if (total <= 7) {
    return Array.from({ length: total }, (_, index) => index + 1);
  }

  const pages = new Set([1, total, current, current - 1, current + 1]);
  const sorted = [...pages].filter((page) => page >= 1 && page <= total).sort((a, b) => a - b);
  const result = [];

  sorted.forEach((page, index) => {
    if (index > 0 && page - sorted[index - 1] > 1) result.push("ellipsis-" + page);
    result.push(page);
  });

  return result;
}

export default function Pagination({ page = 1, totalPages = 1, onChange }) {
  if (totalPages <= 1) return null;
  const pages = buildPages(page, totalPages);

  return (
    <nav
      className="flex flex-wrap items-center justify-center gap-2"
      aria-label="Pagination"
    >
      <button
        type="button"
        onClick={() => onChange?.(page - 1)}
        disabled={page <= 1}
        className="rounded-full border border-[#ddd7cb] bg-white px-4 py-2 text-sm font-bold text-slate-600 transition hover:border-[#0b1220] hover:text-[#0b1220] disabled:cursor-not-allowed disabled:opacity-40"
      >
        Previous
      </button>

      {pages.map((item) =>
        typeof item === "string" ? (
          <span key={item} className="px-1 text-slate-400">
            …
          </span>
        ) : (
          <button
            key={item}
            type="button"
            onClick={() => onChange?.(item)}
            aria-current={item === page ? "page" : undefined}
            className={`h-10 min-w-10 rounded-full border px-3 text-sm font-bold transition ${
              item === page
                ? "border-[#0b1220] bg-[#0b1220] text-white"
                : "border-[#ddd7cb] bg-white text-slate-600 hover:border-[#0b1220] hover:text-[#0b1220]"
            }`}
          >
            {item}
          </button>
        ),
      )}

      <button
        type="button"
        onClick={() => onChange?.(page + 1)}
        disabled={page >= totalPages}
        className="rounded-full border border-[#ddd7cb] bg-white px-4 py-2 text-sm font-bold text-slate-600 transition hover:border-[#0b1220] hover:text-[#0b1220] disabled:cursor-not-allowed disabled:opacity-40"
      >
        Next
      </button>
    </nav>
  );
}
