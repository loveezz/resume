"use client";

import { ArrowDownToLine, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { navigation } from "./resume";

export function PrintButton() {
  return (
    <button className="button button-outline print-button" onClick={() => window.print()} type="button" aria-label="Печать или сохранение резюме в PDF">
      <ArrowDownToLine aria-hidden="true" size={16} strokeWidth={1.5} />
      <span>Резюме PDF</span>
    </button>
  );
}

export function DesktopNav() {
  const [active, setActive] = useState("");

  useEffect(() => {
    const sections = navigation.map(({ href }) => document.querySelector<HTMLElement>(href));

    function updateActiveSection() {
      const activeIndex = sections.findLastIndex((section) => section && section.getBoundingClientRect().top <= 148);
      setActive(navigation[activeIndex]?.href ?? "");
    }

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);
    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  return (
    <nav className="desktop-nav" aria-label="Разделы резюме">
      {navigation.map(({ href, label }) => (
        <a href={href} key={href} aria-current={active === href ? "location" : undefined}>{label}</a>
      ))}
    </nav>
  );
}

export function MobileNav() {
  const menu = useRef<HTMLDetailsElement>(null);

  return (
    <details
      className="mobile-menu"
      ref={menu}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false;
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && event.currentTarget.open) {
          event.currentTarget.open = false;
          event.currentTarget.querySelector("summary")?.focus();
        }
      }}
    >
      <summary aria-label="Навигация по резюме">
        <Menu className="menu-open" aria-hidden="true" size={18} strokeWidth={1.5} />
        <X className="menu-close" aria-hidden="true" size={18} strokeWidth={1.5} />
      </summary>
      <nav aria-label="Разделы резюме">
        {navigation.map(({ href, label }) => (
          <a
            href={href}
            key={href}
            onClick={() => {
              if (menu.current) menu.current.open = false;
              document.querySelector<HTMLElement>(href)?.focus({ preventScroll: true });
            }}
          >
            {label}
          </a>
        ))}
      </nav>
    </details>
  );
}

export function SectionMotion() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("section-enter");
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.18 });

    document.querySelectorAll("[data-enter]").forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return null;
}
