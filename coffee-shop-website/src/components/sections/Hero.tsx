"use client";

export default function Hero() {
    return (
        <section
            id="hero"
            className="relative min-h-screen flex items-center justify-center gradient-hero overflow-hidden"
        >
            {/* Decorative elements */}
            <div className="absolute inset-0 coffee-pattern opacity-30" />
            <div className="absolute top-20 left-10 w-72 h-72 bg-[--color-secondary]/10 rounded-full blur-3xl" />
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-[--color-accent]/8 rounded-full blur-3xl" />

            {/* Floating coffee beans */}
            <div className="absolute top-1/4 right-1/5 text-5xl opacity-20 animate-float">
                ☕
            </div>
            <div className="absolute bottom-1/3 left-1/6 text-3xl opacity-15 animate-float delay-300">
                ✦
            </div>
            <div className="absolute top-1/3 left-1/4 text-2xl opacity-10 animate-float delay-500">
                ◆
            </div>

            {/* Content */}
            <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
                <div className="animate-fade-up">
                    <span className="inline-block px-5 py-2 rounded-full text-xs font-semibold tracking-widest uppercase text-[--color-secondary] border border-[--color-secondary]/30 mb-8">
                        ✦ Est. 2024 — Specialty Coffee ✦
                    </span>
                </div>

                <h1
                    className="text-4xl sm:text-5xl md:text-7xl font-bold text-white leading-tight mb-6 animate-fade-up delay-100"
                    style={{ fontFamily: "var(--font-display)" }}
                >
                    Secangkir Kopi,
                    <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[--color-secondary] to-[--color-accent]">
                        Sejuta Inspirasi
                    </span>
                </h1>

                <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto mb-10 animate-fade-up delay-200 leading-relaxed">
                    Nikmati pengalaman ngopi terbaik dengan biji kopi pilihan dari
                    berbagai penjuru Nusantara. Suasana cozy, rasa yang memanjakan.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up delay-300">
                    <a
                        href="#menu"
                        onClick={(e) => {
                            e.preventDefault();
                            document.querySelector("#menu")?.scrollIntoView({ behavior: "smooth" });
                        }}
                        className="px-8 py-4 rounded-full text-base font-semibold text-white gradient-gold shadow-lg shadow-[--color-accent]/25 hover:shadow-xl hover:shadow-[--color-accent]/40 hover:scale-105 transition-all duration-300"
                    >
                        Lihat Menu ☕
                    </a>
                    <a
                        href="#contact"
                        onClick={(e) => {
                            e.preventDefault();
                            document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
                        }}
                        className="px-8 py-4 rounded-full text-base font-semibold text-white border border-white/20 hover:bg-white/10 hover:border-white/40 transition-all duration-300"
                    >
                        Hubungi Kami
                    </a>
                </div>

                {/* Stats */}
                <div className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto animate-fade-up delay-500">
                    {[
                        { value: "2+", label: "Tahun" },
                        { value: "10K+", label: "Cup Served" },
                        { value: "50+", label: "Menu" },
                    ].map((stat) => (
                        <div key={stat.label} className="text-center">
                            <div className="text-2xl sm:text-3xl font-bold text-[--color-secondary]">
                                {stat.value}
                            </div>
                            <div className="text-xs text-gray-500 mt-1 uppercase tracking-wider">
                                {stat.label}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Scroll indicator */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-fade-in delay-600">
                <span className="text-gray-500 text-xs uppercase tracking-widest">
                    Scroll
                </span>
                <div className="w-5 h-8 border-2 border-gray-500/40 rounded-full flex justify-center pt-1.5">
                    <div className="w-1 h-2 bg-[--color-secondary] rounded-full animate-bounce" />
                </div>
            </div>
        </section>
    );
}
