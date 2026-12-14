"use client";

import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import {
  GALLERY_CATEGORIES,
  GALLERY_DATA,
  type GalleryCategory,
  type GalleryItem,
} from "@/data/gallery";
import { cn } from "@/lib/utils";
import { SafeImage } from "@/components/ui/SafeImage";
import { Badge } from "@/components/ui/Badge";

export function GalleryGrid() {
  const [selectedCategory, setSelectedCategory] =
    useState<GalleryCategory>("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const filteredItems: GalleryItem[] =
    selectedCategory === "All"
      ? GALLERY_DATA.items
      : GALLERY_DATA.items.filter((item) => item.category === selectedCategory);

  const activeItem =
    activeIndex !== null && filteredItems[activeIndex]
      ? filteredItems[activeIndex]
      : null;

  const showPrev = () => {
    if (activeIndex === null || filteredItems.length === 0) return;
    setActiveIndex(
      (activeIndex - 1 + filteredItems.length) % filteredItems.length
    );
  };

  const showNext = () => {
    if (activeIndex === null || filteredItems.length === 0) return;
    setActiveIndex((activeIndex + 1) % filteredItems.length);
  };

  return (
    <div>
      {/* Category Filters */}
      <div
        role="group"
        aria-label="Filter gallery by category"
        className="mb-8 flex flex-wrap gap-2.5"
      >
        {GALLERY_CATEGORIES.map((category) => {
          const isSelected = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => {
                setSelectedCategory(category);
                setActiveIndex(null);
              }}
              aria-pressed={isSelected}
              className={cn(
                "rounded-xl border-2 border-black px-4 py-1.5 text-sm font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500",
                isSelected
                  ? "bg-orange-500 text-[#1A1A1A] shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]"
                  : "bg-white text-[#1A1A1A] hover:bg-orange-50"
              )}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredItems.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveIndex(idx)}
            aria-label={`View ${item.alt}`}
            className="group relative overflow-hidden rounded-2xl border-2 border-black bg-white text-left shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all duration-150 hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
          >
            <div
              className={cn(
                "relative w-full bg-zinc-100",
                item.aspect === "portrait" ? "aspect-[3/4]" : "aspect-[4/3]"
              )}
            >
              <SafeImage
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                fallbackLabel={item.alt}
              />
            </div>

            <div className="flex items-center justify-between gap-2 border-t-2 border-black bg-white px-4 py-3">
              <span className="truncate text-xs font-semibold text-[#1A1A1A]">
                {item.alt}
              </span>
              <Badge variant="softOrange">{item.category}</Badge>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox Image Viewer using Radix Dialog */}
      <Dialog.Root
        open={activeItem !== null}
        onOpenChange={(open) => {
          if (!open) setActiveIndex(null);
        }}
      >
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs" />
          <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-[92vw] max-w-3xl -translate-x-1/2 -translate-y-1/2 rounded-2xl border-2 border-black bg-white p-4 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] focus:outline-none sm:p-6">
            {activeItem && (
              <>
                <div className="mb-4 flex items-center justify-between gap-4 border-b-2 border-black pb-3">
                  <div>
                    <Dialog.Title className="text-base font-black text-[#1A1A1A] sm:text-lg">
                      {activeItem.alt}
                    </Dialog.Title>
                    <Dialog.Description className="font-mono text-xs text-orange-600">
                      {activeItem.category}
                    </Dialog.Description>
                  </div>

                  <Dialog.Close asChild>
                    <button
                      type="button"
                      aria-label="Close image viewer"
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border-2 border-black bg-white text-[#1A1A1A] hover:bg-orange-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </Dialog.Close>
                </div>

                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border-2 border-black bg-zinc-100">
                  <SafeImage
                    src={activeItem.src}
                    alt={activeItem.alt}
                    fill
                    sizes="90vw"
                    className="object-contain"
                    fallbackLabel={activeItem.alt}
                  />
                </div>

                {filteredItems.length > 1 && (
                  <div className="mt-4 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={showPrev}
                      aria-label="Previous image"
                      className="inline-flex items-center gap-1.5 rounded-xl border-2 border-black bg-white px-3.5 py-2 text-xs font-bold text-[#1A1A1A] shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-orange-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
                    >
                      <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                      Prev
                    </button>
                    <span className="font-mono text-xs font-bold text-zinc-500">
                      {(activeIndex ?? 0) + 1} / {filteredItems.length}
                    </span>
                    <button
                      type="button"
                      onClick={showNext}
                      aria-label="Next image"
                      className="inline-flex items-center gap-1.5 rounded-xl border-2 border-black bg-white px-3.5 py-2 text-xs font-bold text-[#1A1A1A] shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-orange-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
                    >
                      Next
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                )}
              </>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}
