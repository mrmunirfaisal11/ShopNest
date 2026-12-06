"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/lib/hooks/useAuth";
import SetupNotice from "@/components/SetupNotice";
import Link from "next/link";

function LoadingCard() {
  return (
    <div className="card mx-auto flex max-w-xl flex-col items-center justify-center gap-4 px-6 py-20 text-center">
      <span className="h-10 w-10 animate-spin rounded-full border-4 border-[#e7e1d6] border-t-[#c96f3b]" />
      <p className="text-sm font-semibold text-slate-500">Checking your session…</p>
    </div>
  );
}

export default function RequireAuth({ children, adminOnly = false }) {
  const router = useRouter();
  const pathname = usePathname();
  const { user, loading, profileLoading, isAdmin, isConfigured } = useAuth();

  useEffect(() => {
    if (!isConfigured || loading || user) return;
    const next = encodeURIComponent(pathname || "/account");
    router.replace(`/login?next=${next}`);
  }, [isConfigured, loading, pathname, router, user]);

  if (!isConfigured) return <SetupNotice />;
  if (loading || (user && profileLoading)) return <LoadingCard />;

  if (!user) {
    return (
      <div className="card mx-auto max-w-xl px-6 py-16 text-center">
        <h2 className="text-xl font-black text-[#0b1220]">Sign in required</h2>
        <p className="mt-2 text-sm text-slate-500">
          Redirecting you to the sign-in page…
        </p>
        <Link
          href={`/login?next=${encodeURIComponent(pathname || "/account")}`}
          className="btn btn-primary mt-5"
        >
          Go to sign in
        </Link>
      </div>
    );
  }

  if (adminOnly && !isAdmin) {
    return (
      <div className="card mx-auto max-w-xl px-6 py-16 text-center">
        <span className="badge bg-rose-100 text-rose-700">403</span>
        <h2 className="mt-4 text-xl font-black text-[#0b1220]">
          Admin access required
        </h2>
        <p className="mt-2 text-sm leading-6 text-slate-500">
          Your account is signed in, but it does not have the admin role. Ask a
          project administrator to promote your profile in the{" "}
          <code className="rounded bg-slate-100 px-1 py-0.5 text-xs">profiles</code>{" "}
          table.
        </p>
        <Link href="/account" className="btn btn-primary mt-5">
          Go to my account
        </Link>
      </div>
    );
  }

  return children;
}
