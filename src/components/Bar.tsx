"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { external } from "@/components/links";
import { linkIcons } from "@/components/ui/icons";
import { cv, EMAIL, socials } from "@/data/site";

const sections = [
  { id: "work", label: "Work" },
  { id: "path", label: "Path" },
  { id: "certificates", label: "Certificates" },
];

/**
 * The floating bar: "clar" with a terminal caret, section links, a CV menu and
 * contact icons. On the home page the link of the section in view brightens.
 */
export function Bar() {
  const pathname = usePathname();
  const [active, setActive] = useState("");
  const menu = useRef<HTMLDetailsElement>(null);

  // Section spy, only where the sections exist (the home page).
  useEffect(() => {
    // Contact is watched too, so no link stays lit once the reader is past Certificates.
    const targets = [...document.querySelectorAll<HTMLElement>("main section[id]")];
    if (!targets.length) return;
    const spy = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );
    targets.forEach((el) => spy.observe(el));
    return () => {
      spy.disconnect();
      setActive("");
    };
  }, [pathname]);

  // Close the CV menu on an outside click or Escape.
  useEffect(() => {
    const close = (event: PointerEvent) => {
      if (menu.current?.open && !menu.current.contains(event.target as Node)) menu.current.open = false;
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && menu.current?.open) {
        menu.current.open = false;
        menu.current.querySelector("summary")?.focus();
      }
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", escape);
    };
  }, []);

  const contacts = [...socials, { href: `mailto:${EMAIL}`, label: "Email" }];

  return (
    <header className="wrap bar">
      <div className="bar-inner">
        <Link className="nick" href="/" aria-label="clar, home">
          clar
        </Link>
        <nav className="bar-links" aria-label="Sections">
          {sections.map((s) => (
            <Link key={s.id} href={`/#${s.id}`} className={active === s.id ? "on" : undefined}>
              {s.label}
            </Link>
          ))}
        </nav>
        <details className="cv-menu" ref={menu}>
          <summary>CV</summary>
          <div className="cv-pop">
            {[
              { href: cv.en, label: "English", lang: "en" },
              { href: cv.tr, label: "Türkçe", lang: "tr" },
            ].map((file) => (
              <a
                key={file.href}
                href={file.href}
                hrefLang={file.lang}
                {...external}
                onClick={() => menu.current && (menu.current.open = false)}
              >
                {file.label} <span className="mono">pdf</span>
              </a>
            ))}
          </div>
        </details>
        <span className="sep" aria-hidden="true" />
        <div className="bar-icons">
          {contacts.map((link) => {
            const Icon = linkIcons[link.label as keyof typeof linkIcons];
            return (
              <a
                key={link.label}
                href={link.href}
                {...(link.href.startsWith("http") ? external : {})}
                aria-label={link.label}
                title={link.label}
              >
                <Icon />
              </a>
            );
          })}
        </div>
      </div>
    </header>
  );
}
