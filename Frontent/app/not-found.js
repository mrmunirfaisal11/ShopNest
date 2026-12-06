import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-page py-24">
      <div className="card mx-auto max-w-xl px-6 py-16 text-center">
        <span className="badge bg-[#f3eee4] text-[#a95527]">404</span>
        <h1 className="mt-4 text-3xl font-black text-[#0b1220]">
          Page not found
        </h1>
        <p className="mt-3 text-sm leading-6 text-slate-500">
          The page you are looking for may have moved or never existed. Let us
          get you back to the shop.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/products" className="btn btn-primary">
            Browse products
          </Link>
          <Link href="/" className="btn btn-outline">
            Back to home
          </Link>
        </div>
      </div>
    </div>
  );
}
