"use client";

import { useState } from "react";
import { menu, restaurant } from "@/data/menu";

export default function Home() {
  const [activeCategory, setActiveCategory] = useState(menu[0].id);
  const current = menu.find((c) => c.id === activeCategory) ?? menu[0];

  return (
    <div className="flex flex-1 flex-col bg-amber-50 dark:bg-[#120c08]">
      <header className="border-b border-amber-200 bg-white/80 backdrop-blur dark:border-amber-900/40 dark:bg-black/30">
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-2 px-6 py-10 text-center">
          <h1 className="text-4xl font-bold text-amber-900 dark:text-amber-100">
            {restaurant.name}
          </h1>
          <p className="text-amber-700 dark:text-amber-300">{restaurant.tagline}</p>
        </div>
      </header>

      <nav className="sticky top-0 z-10 border-b border-amber-200 bg-amber-50/95 backdrop-blur dark:border-amber-900/40 dark:bg-[#120c08]/95">
        <div className="mx-auto flex max-w-4xl gap-2 overflow-x-auto px-4 py-3">
          {menu.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`shrink-0 rounded-full px-5 py-2 text-sm font-medium transition-colors ${
                category.id === activeCategory
                  ? "bg-amber-600 text-white"
                  : "bg-white text-amber-800 hover:bg-amber-100 dark:bg-amber-950/40 dark:text-amber-200 dark:hover:bg-amber-900/40"
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>
      </nav>

      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-8">
        <h2 className="mb-6 text-2xl font-bold text-amber-900 dark:text-amber-100">
          {current.name}
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {current.items.map((item) => (
            <div
              key={item.id}
              className="flex items-start gap-4 rounded-2xl border border-amber-200 bg-white p-4 shadow-sm dark:border-amber-900/40 dark:bg-amber-950/20"
            >
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-2xl dark:bg-amber-900/40">
                {item.emoji}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-semibold text-amber-900 dark:text-amber-100">
                    {item.name}
                    {item.popular && (
                      <span className="mr-2 rounded-full bg-amber-600 px-2 py-0.5 text-xs font-medium text-white">
                        الأكثر طلباً
                      </span>
                    )}
                  </h3>
                </div>
                <p className="mt-1 text-sm text-amber-700 dark:text-amber-300">
                  {item.description}
                </p>
                <p className="mt-2 font-bold text-amber-800 dark:text-amber-200">
                  {item.price} {restaurant.currency}
                </p>
              </div>
            </div>
          ))}
        </div>
      </main>

      <footer className="border-t border-amber-200 bg-white/80 py-6 text-center text-sm text-amber-700 dark:border-amber-900/40 dark:bg-black/30 dark:text-amber-300">
        © {new Date().getFullYear()} {restaurant.name} — جميع الحقوق محفوظة
      </footer>
    </div>
  );
}
