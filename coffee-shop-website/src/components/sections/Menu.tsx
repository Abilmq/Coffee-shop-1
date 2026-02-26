"use client";

import { useState } from "react";
import { menuItems, categories, type MenuItem } from "@/data/menu";

function formatPrice(price: number): string {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0,
    }).format(price);
}

function getBadgeColor(badge: MenuItem["badge"]): string {
    switch (badge) {
        case "Best Seller":
            return "bg-red-500/90 text-white";
        case "New":
            return "bg-emerald-500/90 text-white";
        case "Recommended":
            return "bg-[--color-secondary]/90 text-white";
        default:
            return "";
    }
}

const categoryIcons: Record<string, string> = {
    all: "🍽️",
    coffee: "☕",
    "non-coffee": "🍵",
    food: "🍛",
    snacks: "🍰",
};

export default function Menu() {
    const [activeCategory, setActiveCategory] = useState("all");

    const filteredItems =
        activeCategory === "all"
            ? menuItems
            : menuItems.filter((item) => item.category === activeCategory);

    return (
        <section id="menu" className="section-padding bg-[--color-warm-white] relative">
            <div className="absolute inset-0 coffee-pattern opacity-20" />

            <div className="relative z-10 max-w-7xl mx-auto">
                {/* Section Header */}
                <div className="text-center mb-12">
                    <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase text-[--color-secondary] border border-[--color-secondary]/30 mb-4">
                        Menu Kami
                    </span>
                    <h2
                        className="text-3xl sm:text-4xl md:text-5xl font-bold text-[--color-dark] leading-tight"
                        style={{ fontFamily: "var(--font-display)" }}
                    >
                        Jelajahi{" "}
                        <span className="text-[--color-secondary]">Rasa Terbaik</span>
                    </h2>
                    <p className="mt-4 text-[--color-warm-gray] max-w-xl mx-auto">
                        Dari espresso bold hingga pastry fresh, setiap item dibuat dengan bahan terbaik.
                    </p>
                </div>

                {/* Category Tabs */}
                <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
                    {categories.map((cat) => (
                        <button
                            key={cat.id}
                            onClick={() => setActiveCategory(cat.id)}
                            className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${activeCategory === cat.id
                                ? "gradient-gold text-white shadow-lg shadow-[--color-accent]/25"
                                : "bg-white text-[--color-warm-gray] hover:bg-[--color-cream] hover:text-[--color-dark] border border-gray-200"
                                }`}
                        >
                            <span className="mr-1.5">{categoryIcons[cat.id]}</span>
                            {cat.name}
                        </button>
                    ))}
                </div>

                {/* Menu Grid */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                    {filteredItems.map((item, index) => (
                        <div
                            key={item.id}
                            className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-400 border border-gray-100"
                            style={{ animationDelay: `${index * 50}ms` }}
                        >
                            {/* Card top - gradient placeholder */}
                            <div className="relative h-40 bg-gradient-to-br from-[--color-primary] to-[--color-primary-light] flex items-center justify-center overflow-hidden">
                                <span className="text-5xl opacity-60 group-hover:scale-125 transition-transform duration-500">
                                    {item.category === "coffee"
                                        ? "☕"
                                        : item.category === "non-coffee"
                                            ? "🍵"
                                            : item.category === "food"
                                                ? "🍽️"
                                                : "🍰"}
                                </span>
                                {item.badge && (
                                    <span
                                        className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-semibold ${getBadgeColor(
                                            item.badge
                                        )}`}
                                    >
                                        {item.badge}
                                    </span>
                                )}
                            </div>

                            {/* Card Body */}
                            <div className="p-5">
                                <div className="flex items-start justify-between gap-2 mb-2">
                                    <h3 className="text-base font-bold text-[--color-dark] group-hover:text-[--color-secondary] transition-colors">
                                        {item.name}
                                    </h3>
                                    <span className="text-sm font-bold text-[--color-secondary] whitespace-nowrap">
                                        {formatPrice(item.price)}
                                    </span>
                                </div>
                                <p className="text-sm text-[--color-warm-gray] leading-relaxed">
                                    {item.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
