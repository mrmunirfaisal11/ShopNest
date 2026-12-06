"use client";

import { useState } from "react";

export default function SearchBar({
  initialValue = "",
  onSearch,
  placeholder = "Search products...",
  autoFocus = false,
}) {
  const [value, setValue] = useState(initialValue);

  function handleSubmit(event) {
    event.preventDefault();
    onSearch?.(value.trim());
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-full items-center gap-2 rounded-full border border-[#ddd7cb] bg-white p-1.5 pl-4 shadow-sm transition focus-within:border-[#c96f3b] focus-within:ring-4 focus-within:ring-[#c96f3b]/10"
      role="search"
    >
      <svg
        width="19"
        height="19"
        viewBox="0 0 24 24"
        fill="none"
        className="shrink-0 text-slate-400"
        aria-hidden="true"
      >
        <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.8" />
        <path
          d="m20 20-3.5-3.5"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
      <input
        type="search"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder={placeholder}
        autoFocus={autoFocus}
        className="min-w-0 flex-1 bg-transparent py-2 text-sm text-[#0b1220] outline-none placeholder:text-slate-400"
        aria-label="Search products"
      />
      <button
        type="submit"
        className="rounded-full bg-[#0b1220] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#c96f3b]"
      >
        Search
      </button>
    </form>
  );
}
