"use client";
/* eslint-disable @next/next/no-img-element -- SVG logos need no optimisation */
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { Icon } from "@/components/ui/Icon";
import { asset } from "@/lib/paths";
import { NAV, isActive } from "@/lib/site-nav";

export function Header() {
  const pathname = usePathname();
  const isHome = (pathname.replace(/\/+$/, "") || "/") === "/";
  const [heroInView, setHeroInView] = useState(true);
  const transparent = isHome && heroInView;
  const [open, setOpen] = useState(false);
  const [menuPath, setMenuPath] = useState(pathname);
  /* Close the menu when the route changes (state adjusted during render, not in an effect). */
  if (menuPath !== pathname) {
    setMenuPath(pathname);
    setOpen(false);
  }
  const headerRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const openBtnRef = useRef<HTMLButtonElement>(null);

  /* Transparent over the hero (home only), solid once the hero has scrolled under the header. */
  useEffect(() => {
    if (!isHome) return;
    const hero = document.querySelector<HTMLElement>(".hero");
    if (!hero) return;
    const sentinel = document.createElement("div");
    sentinel.setAttribute("aria-hidden", "true");
    sentinel.style.cssText = "position:absolute;top:0;left:0;height:calc(100svh - 120px);width:1px;pointer-events:none";
    hero.prepend(sentinel);
    const h = headerRef.current?.offsetHeight ?? 88;
    const io = new IntersectionObserver(([e]) => setHeroInView(e.isIntersecting), { rootMargin: `-${h}px 0px 0px 0px` });
    io.observe(sentinel);
    return () => {
      io.disconnect();
      sentinel.remove();
    };
  }, [isHome]);

  /* While the menu is open: lock page scroll and move focus into the dialog. */
  useEffect(() => {
    if (!open) return;
    const body = document.body;
    body.style.overflow = "hidden";
    menuRef.current?.querySelector<HTMLButtonElement>(".menu-close")?.focus();
    return () => {
      body.style.overflow = "";
    };
  }, [open]);

  const close = () => {
    setOpen(false);
    openBtnRef.current?.focus();
  };

  const onMenuKey = (e: KeyboardEvent) => {
    if (e.key === "Escape") close();
    if (e.key !== "Tab" || !menuRef.current) return;
    const f = menuRef.current.querySelectorAll<HTMLElement>("a, button");
    const first = f[0];
    const last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header ref={headerRef} className={`site-header${isHome ? " is-overlay" : ""}${transparent ? " is-transparent" : ""}`}>
        <div className="container">
          <Link className="brand-logo" href="/" aria-label="Estora, home">
            <img className="logo-navy" src={asset("/brand/estora-lockup-navy.svg")} alt="" width={150} height={30} />
            <img className="logo-white" src={asset("/brand/estora-lockup-white.svg")} alt="" width={150} height={30} />
          </Link>
          <nav className="nav" aria-label="Main">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} aria-current={isActive(pathname, n.match) ? "page" : undefined}>
                {n.label}
              </Link>
            ))}
          </nav>
          <Link className="btn btn-primary header-cta" href="/contact/">
            Speak with an advisor
          </Link>
          <button
            ref={openBtnRef}
            type="button"
            className="menu-btn"
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(true)}
          >
            <Icon name="menu" />
          </button>
        </div>
      </header>
      <div
        ref={menuRef}
        className={`mobile-menu${open ? " is-open" : ""}`}
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        data-lenis-prevent=""
        onKeyDown={onMenuKey}
        hidden={!open}
      >
        <div className="top">
          <Link className="brand-logo" href="/" aria-label="Estora, home">
            <img src={asset("/brand/estora-lockup-white.svg")} alt="" width={150} height={30} style={{ display: "block" }} />
          </Link>
          <button type="button" className="round-btn menu-close" aria-label="Close menu" onClick={() => close()}>
            <Icon name="x" />
          </button>
        </div>
        <nav aria-label="Mobile">
          <Link href="/" aria-current={isHome ? "page" : undefined}>
            Home
          </Link>
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} aria-current={isActive(pathname, n.match) ? "page" : undefined}>
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="foot small">
          <p>London · New York · Marbella</p>
          <p>Estora is a fictional agency. Portfolio concept.</p>
        </div>
      </div>
    </>
  );
}
