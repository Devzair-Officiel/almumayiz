"use client";

import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import Image from "next/image";

const INITIAL_COUNT = 8;

export type GalleryItem = { slug: string; image: string; name: string; alt: string };

type GalleryCopy = {
  showAll: string;
  showLess: string;
};

export function ProductGallery({ items, copy }: { items: GalleryItem[]; copy: GalleryCopy }) {
  const [expanded, setExpanded] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  function toggleExpanded() {
    flushSync(() => setExpanded(!expanded));
    // Collapsing shortens the page: keep the button, and so the gallery, on screen.
    if (expanded) toggleRef.current?.scrollIntoView({ block: "nearest" });
  }

  return (
    <>
      <div className="product-grid" id="product-grid">
        {items.map((item, index) => (
          <article className="product-card" key={item.slug} hidden={!expanded && index >= INITIAL_COUNT}>
            <Image
              src={item.image}
              width={1000}
              height={1000}
              alt={item.alt}
              sizes="(max-width: 599px) calc(50vw - 27px), (max-width: 859px) calc(33vw - 22px), (max-width: 1220px) calc(25vw - 20px), 285px"
            />
            <h3>{item.name}</h3>
          </article>
        ))}
      </div>
      {items.length > INITIAL_COUNT && (
        <div className="product-more">
          <button
            ref={toggleRef}
            type="button"
            className="button button-outline"
            aria-expanded={expanded}
            aria-controls="product-grid"
            onClick={toggleExpanded}
          >
            {expanded ? copy.showLess : `${copy.showAll} (${items.length})`}
          </button>
        </div>
      )}
    </>
  );
}
