import { useCallback, useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, ImageIcon, X } from "lucide-react";
import type { GalleryPhoto } from "@/lib/flagships";

type Props = {
  photos: GalleryPhoto[];
  /** Category order for the filter chips. Categories with no photos are hidden. */
  categories?: readonly string[];
  /** Shown when there are no photos yet. Lists the categories as empty frames. */
  emptyMessage?: string;
  tone?: "light" | "dark";
};

/**
 * Responsive photo grid with category filters and a keyboard-accessible lightbox.
 * Grid uses `thumb` when provided; the lightbox always loads the full `src`.
 */
export function PhotoGallery({ photos, categories, emptyMessage, tone = "light" }: Props) {
  const [active, setActive] = useState<string>("All");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const usedCategories = useMemo(() => {
    const present = new Set(photos.map((p) => p.category));
    const ordered = (categories ?? [...present]).filter((c) => present.has(c));
    return ["All", ...ordered];
  }, [photos, categories]);

  const visible = active === "All" ? photos : photos.filter((p) => p.category === active);
  const dark = tone === "dark";

  if (photos.length === 0) {
    return (
      <div>
        {emptyMessage ? (
          <p className={`mb-6 text-sm ${dark ? "text-ivory/70" : "text-muted-foreground"}`}>{emptyMessage}</p>
        ) : null}
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
          {(categories ?? ["Photographs"]).map((c) => (
            <div
              key={c}
              className={`flex aspect-[4/3] flex-col items-center justify-center gap-2 rounded-xl border border-dashed p-4 text-center ${
                dark ? "border-ivory/25 text-ivory/60" : "border-border text-muted-foreground"
              }`}
            >
              <ImageIcon className="h-5 w-5" />
              <span className="text-xs font-semibold leading-tight">{c}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div>
      {usedCategories.length > 2 && (
        <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter photographs">
          {usedCategories.map((c) => (
            <button
              key={c}
              type="button"
              role="tab"
              aria-selected={active === c}
              onClick={() => setActive(c)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                active === c
                  ? dark
                    ? "bg-ivory text-navy-dark"
                    : "bg-ink text-ivory"
                  : dark
                    ? "bg-ivory/10 text-ivory hover:bg-ivory/20"
                    : "bg-muted text-foreground hover:bg-stone"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      )}

      <div className="columns-2 gap-3 md:columns-3 md:gap-4 lg:columns-4">
        {visible.map((p, i) => (
          <button
            key={p.src}
            type="button"
            onClick={() => setOpenIndex(i)}
            className="group relative mb-3 block w-full overflow-hidden rounded-xl md:mb-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber"
            aria-label={`View larger: ${p.alt}`}
          >
            <img
              src={p.thumb ?? p.src}
              alt={p.alt}
              loading="lazy"
              decoding="async"
              className="w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
            {p.caption ? (
              <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-3 text-left text-xs font-semibold text-white opacity-0 transition group-hover:opacity-100">
                {p.caption}
              </span>
            ) : null}
          </button>
        ))}
      </div>

      {openIndex !== null && (
        <Lightbox photos={visible} index={openIndex} onIndex={setOpenIndex} onClose={() => setOpenIndex(null)} />
      )}
    </div>
  );
}

function Lightbox({
  photos,
  index,
  onIndex,
  onClose,
}: {
  photos: GalleryPhoto[];
  index: number;
  onIndex: (i: number) => void;
  onClose: () => void;
}) {
  const photo = photos[index];
  const go = useCallback(
    (dir: 1 | -1) => onIndex((index + dir + photos.length) % photos.length),
    [index, photos.length, onIndex],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [go, onClose]);

  if (!photo) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex flex-col bg-black/95"
      role="dialog"
      aria-modal="true"
      aria-label="Photo viewer"
      onClick={onClose}
    >
      <div className="flex items-center justify-between px-4 py-3 text-sm text-white/80">
        <span>
          {index + 1} / {photos.length}
        </span>
        <button type="button" onClick={onClose} aria-label="Close" className="rounded-full p-2 hover:bg-white/10">
          <X className="h-6 w-6" />
        </button>
      </div>
      <div className="relative flex flex-1 items-center justify-center px-2 pb-4 md:px-16" onClick={(e) => e.stopPropagation()}>
        <img src={photo.src} alt={photo.alt} className="max-h-[80vh] max-w-full rounded-md object-contain" />
        {photos.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous photo"
              className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white hover:bg-white/20 md:left-4"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next photo"
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white hover:bg-white/20 md:right-4"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </>
        )}
      </div>
      {(photo.caption || photo.category) && (
        <p className="px-4 pb-6 text-center text-sm text-white/80" onClick={(e) => e.stopPropagation()}>
          {photo.caption ?? photo.alt}
          <span className="ml-2 text-white/50">· {photo.category}</span>
        </p>
      )}
    </div>
  );
}
