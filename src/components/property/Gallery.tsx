"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Photo } from "@/content/types";
import { Icon } from "@/components/ui/Icon";
import { Picture } from "@/components/ui/Picture";

/** Detail-page mosaic (5 tiles; a swipe row on mobile) plus a modal lightbox on a native <dialog>. */
export function Gallery({ photos, name }: { photos: Photo[]; name: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const total = photos.length;

  const open = (i: number) => {
    setIndex(i);
    setIsOpen(true);
    const d = dialogRef.current;
    if (d && !d.open) d.showModal();
  };
  const close = () => dialogRef.current?.close();
  const go = useCallback((delta: number) => setIndex((i) => (i + delta + total) % total), [total]);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    const onClose = () => setIsOpen(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "ArrowRight") go(1);
    };
    d.addEventListener("close", onClose);
    d.addEventListener("keydown", onKey);
    return () => {
      d.removeEventListener("close", onClose);
      d.removeEventListener("keydown", onKey);
    };
  }, [go]);

  /* Lock page scroll while the lightbox is open. */
  useEffect(() => {
    if (!isOpen) return;
    const body = document.body;
    body.style.overflow = "hidden";
    return () => {
      body.style.overflow = "";
    };
  }, [isOpen]);

  const current = photos[index];

  return (
    <div className="gallery-wrap">
      <div className="gallery" data-testid="gallery">
        {photos.slice(0, 5).map((p, i) => (
          <button key={p.id} type="button" onClick={() => open(i)} aria-label={`Open photo ${i + 1} of ${total}: ${p.alt}`}>
            <Picture
              photo={p}
              priority={i === 0}
              sizes={i === 0 ? "(max-width: 760px) 88vw, 50vw" : "(max-width: 760px) 88vw, 25vw"}
            />
          </button>
        ))}
      </div>
      <span className="counter" aria-hidden="true">
        {total} photos
      </span>
      <button className="all-photos" type="button" onClick={() => open(0)}>
        <Icon name="grid" />
        View all {total} photos
      </button>

      <dialog ref={dialogRef} className="lightbox" aria-label={`${name}: photo gallery`} data-lenis-prevent="" data-testid="lightbox">
        <div className="bar">
          <span className="small count" aria-live="polite">
            {index + 1} / {total}
          </span>
          <button type="button" className="round-btn close" aria-label="Close gallery" onClick={close} autoFocus>
            <Icon name="x" />
          </button>
        </div>
        <figure>
          {isOpen && current && <Picture key={current.id} photo={current} sizes="100vw" priority />}
          <figcaption>
            {current?.alt}
            <span className="credit"> · Photo: {current?.credit} / Unsplash</span>
          </figcaption>
        </figure>
        <div className="nav-btns">
          <button type="button" className="round-btn prev" aria-label="Previous photo" onClick={() => go(-1)}>
            <Icon name="left" />
          </button>
          <button type="button" className="round-btn next" aria-label="Next photo" onClick={() => go(1)}>
            <Icon name="right" />
          </button>
        </div>
      </dialog>
    </div>
  );
}
