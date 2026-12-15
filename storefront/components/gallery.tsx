"use client";

import { useState } from "react";
import type { ProductImage } from "@/lib/types";

export function Gallery({ images, name }: { images: ProductImage[]; name: string }) {
  const [index, setIndex] = useState(0);
  const current = images[index];
  if (!current) return <div className="aspect-[4/5] rounded-[var(--radius-card)] bg-raised" />;
  return (
    <div>
      <div className="aspect-[4/5] overflow-hidden rounded-[var(--radius-card)] bg-raised">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={current.src} alt={current.alt || name} className="h-full w-full object-contain p-6 mix-blend-multiply" />
      </div>
      {images.length > 1 ? (
        <ul className="mt-3 grid grid-cols-5 gap-2">
          {images.slice(0, 10).map((img, i) => (
            <li key={img.src + i}>
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show photo ${i + 1}`}
                aria-current={i === index}
                className={`block aspect-square w-full overflow-hidden rounded-[var(--radius-ui)] bg-raised ring-offset-2 ring-offset-paper ${i === index ? "ring-2 ring-ink" : ""}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img.src} alt="" loading="lazy" className="h-full w-full object-contain p-1 mix-blend-multiply" />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
