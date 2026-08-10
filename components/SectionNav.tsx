"use client";

import { useEffect, useState } from "react";

interface SectionNavItem {
  id: string;
  label: string;
}

interface SectionNavProps {
  items: SectionNavItem[];
}

export default function SectionNav({ items }: SectionNavProps) {
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-30% 0px -60% 0px" }
    );

    items.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) {
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, [items]);

  return (
    <div className="sticky top-16 sm:top-20 z-40 bg-[#1A1A40]/95 backdrop-blur-md border-b border-[#B8960C]/20">
      <nav
        aria-label="ページ内ナビゲーション"
        className="max-w-6xl mx-auto px-4 sm:px-8 lg:px-16"
      >
        <ul
          className="flex md:justify-center gap-6 sm:gap-8 overflow-x-auto whitespace-nowrap"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {items.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id} className="shrink-0">
                <a
                  href={`#${item.id}`}
                  aria-current={isActive ? "true" : undefined}
                  className={`block py-4 text-xs sm:text-sm tracking-wide border-b-2 transition-colors duration-200 ${
                    isActive
                      ? "text-[#B8960C] border-[#B8960C]"
                      : "text-white/60 border-transparent hover:text-[#C9A84C]"
                  }`}
                  style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
