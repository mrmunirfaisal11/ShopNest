"use client";

import { useMemo, useState } from "react";

export default function ProductGallery({ images = [], title = "Product" }) {
  const gallery = useMemo(() => {
    return [...new Set(images.filter(Boolean))];
  }, [images]);
  const [active, setActive] = useState(0);

  // Clamp instead of resetting with an effect. The parent gives this
  // component a key based on the product id, so a new product starts at 0.
  const safeActive = gallery.length
    ? Math.min(Math.max(active, 0), gallery.length - 1)
    : 0;
  const activeImage = gallery[safeActive];

  return (
    <div className="space-y-4">
      <div className="relative aspect-square overflow-hidden rounded-3xl border border-[#e7e1d6] bg-[#f1ede5]">
        {activeImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={activeImage}
            alt={title}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-slate-400">
            No image available
          </div>
        )}
        <span className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1.5 text-xs font-bold text-slate-700 shadow-sm backdrop-blur">
          High quality product photo
        </span>
      </div>

      {gallery.length > 1 ? (
        <div className="flex gap-3 overflow-x-auto pb-1 hide-scrollbar">
          {gallery.map((image, index) => (
            <button
              key={image}
              type="button"
              onClick={() => setActive(index)}
              className={`h-20 w-20 shrink-0 overflow-hidden rounded-2xl border-2 bg-white transition ${
                safeActive === index
                  ? "border-[#c96f3b]"
                  : "border-transparent hover:border-[#ddd7cb]"
              }`}
              aria-label={`View image ${index + 1} of ${gallery.length}`}
              aria-pressed={safeActive === index}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={image}
                alt=""
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
