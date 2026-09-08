"use client";

import { useState } from "react";
import Image from "next/image";
import type { ProductGalleryImage } from "@/templates/second/types/productDetail";

interface ProductGalleryProps {
  images: ProductGalleryImage[];
  productName: string;
}

export default function ProductGallery({ images, productName }: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!images || images.length === 0) {
    return null;
  }

  const activeImage = images[activeIndex] || images[0];

  return (
    <div className="flex w-full flex-col items-center gap-4 md:gap-6">
      {/* Main Image Display */}
      <div className="relative flex h-[360px] w-full max-w-[590px] items-center justify-center overflow-hidden rounded-2xl bg-surface-muted/70 p-6 sm:h-[440px] md:h-[500px] lg:h-[530px]">
        <Image
          src={activeImage.src}
          alt={activeImage.alt || productName}
          fill
          preload
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 590px"
          className="object-contain p-4 transition-all duration-300"
        />
      </div>

      {/* Thumbnail Thumbnails Strip */}
      <div className="flex w-full max-w-[590px] items-center justify-center gap-3 overflow-x-auto py-2 sm:gap-4">
        {images.map((img, index) => {
          const isSelected = index === activeIndex;

          return (
            <button
              key={`${img.id}-${index}`}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`View photo ${index + 1} of ${productName}`}
              aria-pressed={isSelected}
              className={`relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border bg-surface-muted/60 p-1.5 transition-all sm:h-20 sm:w-20 ${
                isSelected
                  ? "border-2 border-brand shadow-sm ring-1 ring-brand/20 scale-105"
                  : "border-border/30 hover:border-brand/50 hover:bg-surface-muted"
              }`}
            >
              <Image
                src={img.src}
                alt={img.alt || `${productName} thumbnail ${index + 1}`}
                fill
                sizes="80px"
                className="object-contain p-1"
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
