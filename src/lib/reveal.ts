/* One shared IntersectionObserver for [data-reveal] and [data-arch-reveal] (motion-spec §3). Client-only. */
let io: IntersectionObserver | null = null;

function shouldSkip(): boolean {
  const root = document.documentElement;
  return (
    !root.classList.contains("js") ||
    root.classList.contains("capture") ||
    matchMedia("(prefers-reduced-motion: reduce)").matches ||
    !("IntersectionObserver" in window)
  );
}

export function revealIn(scope: ParentNode = document): void {
  const els = scope.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-in), [data-arch-reveal]:not(.is-in)");
  if (els.length === 0) return;
  if (shouldSkip()) {
    els.forEach((el) => el.classList.add("is-in"));
    return;
  }
  io ??= new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-in");
          io?.unobserve(e.target);
        }
      }),
    { rootMargin: "0px 0px -12% 0px", threshold: 0.12 },
  );
  els.forEach((el) => io!.observe(el));
}
