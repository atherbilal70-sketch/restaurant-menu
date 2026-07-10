"use client";

import { useEffect, useRef, useState } from "react";
import { getItemIcon, menu, restaurant } from "@/data/menu";
import { Icon } from "@/components/Icons";

const RED = "#C41230";
const GOLD = "#F3A414";
const CHARCOAL = "#1A1A1A";

const telHref = `tel:${restaurant.phone}`;
const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  restaurant.location + " " + restaurant.name
)}`;

export default function Home() {
  const [activeId, setActiveId] = useState(menu[0].id);
  const [scrolled, setScrolled] = useState(false);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-140px 0px -65% 0px", threshold: 0 }
    );

    menu.forEach((category) => {
      const el = document.getElementById(category.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const btn = tabRefs.current[activeId];
    btn?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }, [activeId]);

  function scrollToSection(id: string) {
    const el = document.getElementById(id);
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY - 132;
    window.scrollTo({ top: y, behavior: "smooth" });
  }

  return (
    <div className="flex min-h-full flex-1 flex-col bg-[#1A1A1A] text-white">
      {/* Top navbar */}
      <header
        className={`sticky top-0 z-40 transition-shadow duration-300 ${
          scrolled ? "shadow-lg shadow-black/40" : ""
        } bg-[#1A1A1A]/95 backdrop-blur border-b border-white/5`}
      >
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2">
            <span
              className="flex h-10 w-10 items-center justify-center rounded-xl"
              style={{ background: `linear-gradient(135deg, ${RED}, ${GOLD})` }}
            >
              <Icon name="chicken" className="h-6 w-6 text-white" />
            </span>
            <span className="text-lg font-extrabold tracking-tight">
              {restaurant.name}
            </span>
          </div>
          <a
            href={telHref}
            className="hidden items-center gap-2 rounded-full px-5 py-2 text-sm font-bold text-white transition-transform hover:scale-105 sm:flex"
            style={{ backgroundColor: RED }}
          >
            <Icon name="phone" className="h-4 w-4" />
            اتصل الآن
          </a>
        </div>
      </header>

      {/* Hero */}
      <section
        className="relative overflow-hidden px-4 py-16 sm:px-6 sm:py-24"
        style={{
          background: `radial-gradient(circle at 85% 20%, ${RED}33, transparent 55%), radial-gradient(circle at 10% 90%, ${GOLD}22, transparent 55%), ${CHARCOAL}`,
        }}
      >
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-10 text-center lg:flex-row-reverse lg:items-center lg:text-right">
          <div className="flex-1">
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-4 py-1 text-xs font-bold tracking-wide text-[#1A1A1A]"
              style={{ backgroundColor: GOLD }}
            >
              <Icon name="flame" className="h-3.5 w-3.5" />
              الأشهى دائماً
            </span>
            <h1 className="mt-5 text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
              دجاج مقرمش،
              <br />
              <span style={{ color: GOLD }}>نكهة</span> ما تنساها
            </h1>
            <p className="mt-5 max-w-md text-base text-white/70 sm:text-lg lg:mx-0 mx-auto">
              وجبات {restaurant.name} الطازجة تصلك أينما كنت في{" "}
              {restaurant.location}.
            </p>
            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row lg:justify-start justify-center">
              <a
                href={telHref}
                className="flex w-full items-center justify-center gap-2 rounded-full px-8 py-4 text-center text-base font-extrabold text-white shadow-lg shadow-red-900/30 transition-transform hover:scale-105 sm:w-auto"
                style={{ backgroundColor: RED }}
              >
                <Icon name="scooter" className="h-5 w-5" />
                اطلب الآن
              </a>
              <button
                onClick={() => scrollToSection(menu[0].id)}
                className="w-full rounded-full border-2 px-8 py-4 text-center text-base font-bold transition-colors hover:bg-white/10 sm:w-auto"
                style={{ borderColor: GOLD, color: GOLD }}
              >
                شاهد المنيو
              </button>
            </div>
          </div>

          <div className="relative flex flex-1 items-center justify-center">
            <div
              className="flex h-56 w-56 items-center justify-center rounded-full shadow-2xl sm:h-72 sm:w-72"
              style={{
                background: `linear-gradient(135deg, ${RED}, ${GOLD})`,
              }}
            >
              <Icon name="chicken" className="h-24 w-24 text-white sm:h-32 sm:w-32" />
            </div>
            <div className="absolute -bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-white px-5 py-2.5 text-sm font-extrabold text-[#1A1A1A] shadow-xl sm:right-4 sm:left-auto sm:translate-x-0">
              <Icon name="scooter" className="h-4 w-4" style={{ color: RED }} />
              التوصيل: {restaurant.deliveryFee}
            </div>
          </div>
        </div>
      </section>

      {/* Sticky category tabs */}
      <nav className="sticky top-[57px] z-30 border-b border-white/10 bg-[#1A1A1A]/95 backdrop-blur">
        <div className="no-scrollbar mx-auto flex max-w-5xl gap-2 overflow-x-auto px-4 py-3 sm:px-6">
          {menu.map((category) => {
            const isActive = category.id === activeId;
            return (
              <button
                key={category.id}
                ref={(el) => {
                  tabRefs.current[category.id] = el;
                }}
                onClick={() => scrollToSection(category.id)}
                className="flex shrink-0 items-center gap-2 rounded-full px-5 py-2 text-sm font-bold transition-all duration-200"
                style={
                  isActive
                    ? { backgroundColor: RED, color: "#fff" }
                    : { backgroundColor: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.7)" }
                }
              >
                <Icon name={category.icon} className="h-4 w-4" />
                {category.tabLabel}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Menu sections */}
      <main className="flex-1 bg-white text-[#1A1A1A]">
        <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
          {menu.map((category, idx) => (
            <section
              key={category.id}
              id={category.id}
              className={idx > 0 ? "mt-14 scroll-mt-32" : "scroll-mt-32"}
            >
              <div className="mb-6 flex items-center gap-3">
                <span
                  className="flex h-11 w-11 items-center justify-center rounded-xl"
                  style={{ backgroundColor: `${GOLD}22`, color: RED }}
                >
                  <Icon name={category.icon} className="h-6 w-6" />
                </span>
                <h2 className="text-2xl font-extrabold">{category.heading}</h2>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {category.items.map((item) => (
                  <div
                    key={item.name}
                    className="group flex items-center gap-4 rounded-2xl border border-black/5 bg-[#FAFAFA] p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div
                      className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110"
                      style={{
                        background: `linear-gradient(135deg, ${RED}1a, ${GOLD}33)`,
                        color: RED,
                      }}
                    >
                      <Icon name={getItemIcon(category, item)} className="h-8 w-8" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-sm font-bold leading-snug text-[#1A1A1A] sm:text-base">
                        {item.name}
                      </h3>
                      <p
                        className="mt-1.5 text-base font-extrabold sm:text-lg"
                        style={{ color: RED }}
                      >
                        {item.price}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-[#1A1A1A] px-4 pb-28 pt-12 sm:px-6 sm:pb-12">
        <div className="mx-auto flex max-w-5xl flex-col gap-8 sm:flex-row-reverse sm:justify-between">
          <div className="flex-1 text-center sm:text-right">
            <h3 className="text-xl font-extrabold" style={{ color: GOLD }}>
              {restaurant.name}
            </h3>
            <p className="mt-3 flex items-center justify-center gap-2 text-white/70 sm:justify-start">
              <Icon name="pin" className="h-4 w-4" />
              {restaurant.location}
            </p>
            <p className="mt-2 flex items-center justify-center gap-2 text-white/70 sm:justify-start">
              <Icon name="phone" className="h-4 w-4" />
              <a href={telHref} className="hover:underline">
                {restaurant.phone}
              </a>
            </p>
          </div>

          <a
            href={mapsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-1 items-center justify-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-6 py-8 text-center transition-colors hover:bg-white/10"
          >
            <Icon name="map" className="h-8 w-8" style={{ color: GOLD }} />
            <span className="font-bold text-white/80">
              افتح الموقع على خرائط Google
            </span>
          </a>
        </div>
        <p className="mt-8 text-center text-xs text-white/40">
          © {new Date().getFullYear()} {restaurant.name} — جميع الحقوق محفوظة
        </p>
      </footer>

      {/* Floating order-now button */}
      <a
        href={telHref}
        className="fixed inset-x-4 bottom-4 z-50 flex items-center justify-center gap-2 rounded-full py-4 text-base font-extrabold text-white shadow-2xl shadow-black/50 transition-transform hover:scale-[1.02] sm:inset-x-auto sm:left-6 sm:right-auto sm:w-auto sm:px-8"
        style={{ backgroundColor: RED }}
      >
        <span
          className="flex h-6 w-6 items-center justify-center rounded-full"
          style={{ backgroundColor: GOLD, color: "#1A1A1A" }}
        >
          <Icon name="phone" className="h-3.5 w-3.5" />
        </span>
        اطلب الآن — {restaurant.phone}
      </a>
    </div>
  );
}
