"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function ErrorPage({ error, reset }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="container-page py-24">
      <div className="card mx-auto max-w-xl px-6 py-16 text-center">
        <span className="badge bg-rose-100 text-rose-700">Something broke</span>
        <h1 className="mt-4 text-3xl font-black text-[#0b1220]">
          This page hit an unexpected error
        </h1>
        <p className="mt-3 text-sm leading-6 text-slate-500">
          Try loading the page again. If the problem continues, go back to the
          home page and browse from there.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button type="button" onClick={reset} className="btn btn-primary">
            Try again
          </button>
          <Link href="/" className="btn btn-outline">
            Back to home
          </Link>
        </div>
      </div>
    </div>
  );
}
