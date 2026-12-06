import Link from "next/link";

export default function AuthShell({ title, subtitle, children }) {
  return (
    <div className="container-page py-10 sm:py-14">
      <div className="mx-auto grid max-w-4xl overflow-hidden rounded-3xl border border-[#e7e1d6] bg-[#fffdf9] shadow-[0_24px_70px_-45px_rgba(15,23,42,0.45)] lg:grid-cols-[0.9fr_1.1fr]">
        <div className="relative hidden overflow-hidden bg-[#0b1220] p-8 text-white lg:block">
          <div
            className="pointer-events-none absolute inset-0 opacity-70"
            style={{
              background:
                "radial-gradient(circle at 20% 15%, rgba(201,111,59,0.4), transparent 45%), radial-gradient(circle at 90% 85%, rgba(120,160,190,0.3), transparent 45%)",
            }}
          />
          <div className="relative flex h-full flex-col">
            <Link href="/" className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#c96f3b]">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M4 9.5 12 4l8 5.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1V9.5Z"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span className="text-lg font-black">
                Shop<span className="text-[#e7a071]">Nest</span>
              </span>
            </Link>

            <div className="mt-auto">
              <h2 className="text-3xl font-black leading-tight">
                A simpler way to shop everyday essentials.
              </h2>
              <ul className="mt-6 space-y-3 text-sm text-slate-300">
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#c96f3b]" />
                  Cash on delivery across Pakistan
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#c96f3b]" />
                  Track every order from your account
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#c96f3b]" />
                  Secure sessions powered by Supabase
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="p-6 sm:p-10">
          <h1 className="text-2xl font-black tracking-tight text-[#0b1220]">
            {title}
          </h1>
          {subtitle ? (
            <p className="mt-2 text-sm leading-6 text-slate-500">{subtitle}</p>
          ) : null}
          <div className="mt-6">{children}</div>
        </div>
      </div>
    </div>
  );
}
