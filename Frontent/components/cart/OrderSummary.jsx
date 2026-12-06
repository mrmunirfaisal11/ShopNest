import { formatPrice } from "@/lib/format";

export default function OrderSummary({
  items = [],
  subtotal = 0,
  title = "Order summary",
  children,
}) {
  const itemCount = items.reduce((total, item) => total + item.quantity, 0);

  return (
    <aside className="card p-5 sm:p-6">
      <h2 className="text-lg font-black text-[#0b1220]">{title}</h2>
      <p className="mt-1 text-xs font-semibold text-slate-400">
        {itemCount} {itemCount === 1 ? "item" : "items"}
      </p>

      <ul className="mt-4 max-h-64 space-y-3 overflow-y-auto pr-1">
        {items.map((item) => (
          <li key={item.id} className="flex items-center gap-3">
            <div className="h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-[#f1ede5]">
              {item.image_url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={item.image_url}
                  alt=""
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              ) : null}
            </div>
            <div className="min-w-0 flex-1">
              <p className="line-clamp-1 text-xs font-bold text-[#0b1220]">
                {item.title}
              </p>
              <p className="text-[11px] font-semibold text-slate-400">
                {item.quantity} × {formatPrice(item.price)}
              </p>
            </div>
            <p className="text-xs font-black text-[#0b1220]">
              {formatPrice(item.price * item.quantity)}
            </p>
          </li>
        ))}
      </ul>

      <dl className="mt-5 space-y-2 border-t border-[#eee8dd] pt-4 text-sm">
        <div className="flex items-center justify-between">
          <dt className="text-slate-500">Subtotal</dt>
          <dd className="font-bold text-[#0b1220]">{formatPrice(subtotal)}</dd>
        </div>
        <div className="flex items-center justify-between">
          <dt className="text-slate-500">Shipping</dt>
          <dd className="font-bold text-emerald-700">Free</dd>
        </div>
        <div className="flex items-center justify-between">
          <dt className="text-slate-500">Payment</dt>
          <dd className="font-bold text-[#0b1220]">Cash on delivery</dd>
        </div>
        <div className="flex items-center justify-between border-t border-[#eee8dd] pt-3 text-base">
          <dt className="font-black text-[#0b1220]">Total</dt>
          <dd className="font-black text-[#0b1220]">{formatPrice(subtotal)}</dd>
        </div>
      </dl>

      {children ? <div className="mt-5">{children}</div> : null}
    </aside>
  );
}
