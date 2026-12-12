"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/** Link nawigacji z aria-current="page" na bieżącej stronie (styl stanu w className przez aria-[current=page]:). */
export function LinkStrony({ href, className, children }: { href: string; className: string; children: React.ReactNode }) {
  const sciezka = usePathname();
  return (
    <Link href={href} aria-current={sciezka === href ? "page" : undefined} className={className}>
      {children}
    </Link>
  );
}
