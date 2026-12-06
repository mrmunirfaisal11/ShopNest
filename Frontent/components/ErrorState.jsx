"use client";

export default function ErrorState({
  title = "Something went wrong",
  message = "We could not load this section. Please try again.",
  onRetry,
  retryLabel = "Try again",
}) {
  return (
    <div className="card flex flex-col items-center justify-center px-6 py-14 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-50 text-rose-600">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
          <path
            d="M12 7v6M12 17h.01"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <h2 className="mt-4 text-lg font-black text-[#0b1220]">{title}</h2>
      <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">{message}</p>
      {onRetry ? (
        <button type="button" onClick={onRetry} className="btn btn-primary mt-5">
          {retryLabel}
        </button>
      ) : null}
    </div>
  );
}
