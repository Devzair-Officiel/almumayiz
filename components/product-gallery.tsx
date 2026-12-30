"use client";

import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import Image from "next/image";
import type { ProductRange } from "@/lib/products";

const INITIAL_COUNT = 8;
const FILTERS = ["all", "bandeau", "crochet"] as const;
type Filter = (typeof FILTERS)[number];

export type GalleryItem = { slug: string; range: ProductRange; image: string; name: string; alt: string };

type GalleryCopy = {
  ranges: Record<ProductRange, string>;
  filterAll: string;
  filtersLabel: string;
  showAll: string;
  showLess: string;
};

export function ProductGallery({ items, copy, children }: { items: GalleryItem[]; copy: GalleryCopy; children: React.ReactNode }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [expanded, setExpanded] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const matching = items.filter((item) => filter === "all" || item.range === filter);
  const visible = new Set((expanded ? matching : matching.slice(0, INITIAL_COUNT)).map((item) => item.slug));

  function selectFilter(next: Filter) {
    setFilter(next);
    setExpanded(false);
  }

  function toggleExpanded() {
    flushSync(() => setExpanded(!expanded));
    // Collapsing shortens the page: keep the button, and so the gallery, on screen.
    if (expanded) toggleRef.current?.scrollIntoView({ block: "nearest" });
  }

  return (
    <>
      <div className="gallery-head">
        {children}
        <div className="product-filters" role="group" aria-label={copy.filtersLabel}>
          {FILTERS.map((value) => (
            <button
              key={value}
              type="button"
              className={`button ${filter === value ? "button-dark" : "button-outline"}`}
              aria-pressed={filter === value}
              onClick={() => selectFilter(value)}
            >
              {value === "all" ? copy.filterAll : copy.ranges[value]}{" "}
              <span>({value === "all" ? items.length : items.filter((item) => item.range === value).length})</span>
            </button>
          ))}
        </div>
      </div>
      <div className="product-grid" id="product-grid">
        {items.map((item) => (
          <article className="product-card" key={item.slug} hidden={!visible.has(item.slug)}>
            <Image
              src={item.image}
              width={1000}
              height={1000}
              alt={item.alt}
              sizes="(max-width: 599px) calc(50vw - 27px), (max-width: 859px) calc(33vw - 22px), (max-width: 1220px) calc(25vw - 20px), 285px"
            />
            <h3>{item.name}</h3>
            <p>{copy.ranges[item.range]}</p>
          </article>
        ))}
      </div>
      {matching.length > INITIAL_COUNT && (
        <div className="product-more">
          <button
            ref={toggleRef}
            type="button"
            className="button button-outline"
            aria-expanded={expanded}
            aria-controls="product-grid"
            onClick={toggleExpanded}
          >
            {expanded ? copy.showLess : `${copy.showAll} (${matching.length})`}
          </button>
        </div>
      )}
    </>
  );
}
