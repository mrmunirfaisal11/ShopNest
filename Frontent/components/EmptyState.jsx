import Link from "next/link";

export default function EmptyState({
  title = "Nothing here yet",
  description = "When there is something to show, it will appear here.",
  actionHref,
  actionLabel,
  icon = "box",
}) {
  const iconPath =
    icon === "cart"
      ? "M4 5h2l2 10h10l2-8H7"
      : icon === "search"
        ? "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Zm10 2-4-4"
        : "M4 8.5 12 4l8 4.5V20H4V8.5Z";

  return (
    <div className="card flex flex-col items-center justify-center px-6 py-16 text-center">
      <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#f3eee4] text-[#a95527]">
        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d={iconPath}
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <h2 className="mt-5 text-xl font-black text-[#0b1220]">{title}</h2>
      <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">{description}</p>
      {actionHref && actionLabel ? (
        <Link href={actionHref} className="btn btn-primary mt-6">
          {actionLabel}
        </Link>
      ) : null}
    </div>
  );
}
