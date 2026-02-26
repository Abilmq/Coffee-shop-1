export default function Gallery() {
    const galleryItems = [
        { emoji: "🏠", label: "Interior Cozy", span: "col-span-2 row-span-2" },
        { emoji: "☕", label: "Latte Art", span: "" },
        { emoji: "🍰", label: "Fresh Pastry", span: "" },
        { emoji: "🌿", label: "Outdoor Seat", span: "col-span-2" },
        { emoji: "👨‍🍳", label: "Behind the Scene", span: "" },
        { emoji: "🎵", label: "Live Music Night", span: "" },
        { emoji: "📖", label: "Reading Corner", span: "" },
    ];

    return (
        <section id="gallery" className="section-padding gradient-warm relative overflow-hidden">
            <div className="absolute inset-0 coffee-pattern opacity-30" />

            <div className="relative z-10 max-w-7xl mx-auto">
                {/* Section Header */}
                <div className="text-center mb-12">
                    <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase text-[--color-secondary] border border-[--color-secondary]/30 mb-4">
                        Galeri
                    </span>
                    <h2
                        className="text-3xl sm:text-4xl md:text-5xl font-bold text-[--color-dark] leading-tight"
                        style={{ fontFamily: "var(--font-display)" }}
                    >
                        Suasana{" "}
                        <span className="text-[--color-secondary]">Kopi Nusantara</span>
                    </h2>
                    <p className="mt-4 text-[--color-warm-gray] max-w-xl mx-auto">
                        Tempat di mana kenyamanan bertemu dengan cita rasa kopi terbaik.
                    </p>
                </div>

                {/* Masonry Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[180px] md:auto-rows-[200px]">
                    {galleryItems.map((item, index) => (
                        <div
                            key={index}
                            className={`group relative rounded-2xl overflow-hidden cursor-pointer ${item.span}`}
                        >
                            {/* Gradient Background */}
                            <div
                                className={`absolute inset-0 transition-transform duration-500 group-hover:scale-110 ${index % 3 === 0
                                    ? "bg-gradient-to-br from-[--color-primary] to-[--color-primary-light]"
                                    : index % 3 === 1
                                        ? "bg-gradient-to-br from-[--color-dark] to-[--color-primary]"
                                        : "bg-gradient-to-br from-[--color-primary-light] to-[--color-secondary]"
                                    }`}
                            />

                            {/* Emoji & Label */}
                            <div className="absolute inset-0 flex flex-col items-center justify-center text-white z-10">
                                <span className="text-4xl md:text-5xl mb-2 group-hover:scale-125 transition-transform duration-300">
                                    {item.emoji}
                                </span>
                                <span className="text-xs font-semibold uppercase tracking-widest opacity-70 group-hover:opacity-100 transition-opacity">
                                    {item.label}
                                </span>
                            </div>

                            {/* Hover Overlay */}
                            <div className="absolute inset-0 bg-[--color-accent]/0 group-hover:bg-[--color-accent]/20 transition-colors duration-300 z-[5]" />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
