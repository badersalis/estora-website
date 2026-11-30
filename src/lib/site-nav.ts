export const NAV = [
  { href: "/properties/", label: "Properties", match: "/properties" },
  { href: "/about/", label: "About", match: "/about" },
  { href: "/contact/", label: "Contact", match: "/contact" },
] as const;

/** Normalises a pathname (trailing slash, base path already stripped by Next) for active-link checks. */
export function isActive(pathname: string, match: string): boolean {
  const p = pathname.replace(/\/+$/, "") || "/";
  return p === match || p.startsWith(`${match}/`);
}
