import Link from "next/link";

export default function SetupNotice({ title = "Supabase setup required" }) {
  return (
    <div className="card mx-auto max-w-3xl p-6 sm:p-8">
      <span className="badge bg-amber-100 text-amber-800">Setup</span>
      <h2 className="mt-4 text-2xl font-black text-[#0b1220]">{title}</h2>
      <p className="mt-3 text-sm leading-7 text-slate-600">
        This part of ShopNest uses Supabase for authentication, profiles and
        orders. Add your public project credentials in{" "}
        <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">.env.local</code>{" "}
        and run the SQL files in the <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">supabase</code>{" "}
        folder once.
      </p>
      <pre className="mt-5 overflow-x-auto rounded-2xl bg-[#0b1220] p-4 text-xs leading-6 text-slate-200">
{`NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your-publishable-key
DATA_PROVIDER=supabase`}
      </pre>
      <div className="mt-5 flex flex-wrap gap-3">
        <Link href="/" className="btn btn-primary">
          Back to home
        </Link>
        <a
          href="https://supabase.com/dashboard"
          target="_blank"
          rel="noreferrer"
          className="btn btn-outline"
        >
          Open Supabase
        </a>
      </div>
    </div>
  );
}
