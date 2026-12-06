import Link from "next/link";

const shopLinks = [
  { href: "/products", label: "All products" },
  { href: "/products?sort=newest", label: "New arrivals" },
  { href: "/cart", label: "Shopping cart" },
];

const accountLinks = [
  { href: "/account", label: "My account" },
  { href: "/account/orders", label: "Order history" },
  { href: "/login", label: "Sign in" },
];

export default function Footer() {
  return (
    <footer className="mt-auto bg-[#0b1220] text-slate-300">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#c96f3b] text-white">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M4 9.5 12 4l8 5.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1V9.5Z"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span className="text-lg font-black text-white">
              Shop<span className="text-[#e7a071]">Nest</span>
            </span>
          </div>
          <p className="mt-4 max-w-md text-sm leading-6 text-slate-400">
            Thoughtfully selected everyday products, delivered across Pakistan.
            Secure checkout, cash on delivery, and a shopping experience built
            around you.
          </p>
          <div className="mt-6 flex flex-wrap gap-2 text-xs font-semibold text-slate-400">
            <span className="rounded-full border border-white/10 px-3 py-1.5">
              PKR pricing
            </span>
            <span className="rounded-full border border-white/10 px-3 py-1.5">
              Cash on delivery
            </span>
            <span className="rounded-full border border-white/10 px-3 py-1.5">
              Nationwide shipping
            </span>
          </div>
        </div>

        <div>
          <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-500">
            Shop
          </h3>
          <ul className="mt-4 space-y-2.5">
            {shopLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-slate-400 transition hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-500">
            Account
          </h3>
          <ul className="mt-4 space-y-2.5">
            {accountLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-slate-400 transition hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-2 py-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© ShopNest. All rights reserved.</p>
          <p>Built with Next.js, Supabase and Redux Toolkit.</p>
        </div>
      </div>
    </footer>
  );
}
