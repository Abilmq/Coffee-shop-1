export default function About() {
    return (
        <section id="about" className="section-padding gradient-warm relative overflow-hidden">
            <div className="absolute inset-0 coffee-pattern opacity-40" />

            <div className="relative z-10 max-w-7xl mx-auto">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase text-[--color-secondary] border border-[--color-secondary]/30 mb-4">
                        Tentang Kami
                    </span>
                    <h2
                        className="text-3xl sm:text-4xl md:text-5xl font-bold text-[--color-dark] leading-tight"
                        style={{ fontFamily: "var(--font-display)" }}
                    >
                        Cerita di Balik{" "}
                        <span className="text-[--color-secondary]">Secangkir Kopi</span>
                    </h2>
                </div>

                {/* Content Grid */}
                <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
                    {/* Visual - Placeholder */}
                    <div className="relative">
                        <div className="aspect-[4/5] rounded-3xl overflow-hidden bg-gradient-to-br from-[--color-primary] to-[--color-primary-light] flex items-center justify-center shadow-2xl shadow-[--color-primary]/20">
                            <div className="text-center p-8">
                                <span className="text-8xl block mb-4">☕</span>
                                <p className="text-[--color-secondary] font-medium text-sm uppercase tracking-widest">
                                    Est. 2024
                                </p>
                            </div>
                        </div>
                        {/* Floating card */}
                        <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl p-5 shadow-xl shadow-black/10 animate-float">
                            <div className="flex items-center gap-3">
                                <span className="text-3xl">🌿</span>
                                <div>
                                    <p className="text-sm font-bold text-[--color-dark]">100% Arabica</p>
                                    <p className="text-xs text-[--color-warm-gray]">Single Origin</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Text Content */}
                    <div className="space-y-6">
                        <p className="text-lg text-[--color-warm-gray] leading-relaxed">
                            <strong className="text-[--color-dark]">Kopi Nusantara</strong> lahir dari kecintaan kami
                            terhadap kopi Indonesia. Kami percaya setiap biji kopi punya cerita — mulai dari petani di
                            dataran tinggi Gayo, hingga aroma yang mengisi ruangan cafe kami.
                        </p>

                        <p className="text-lg text-[--color-warm-gray] leading-relaxed">
                            Dengan barista berpengalaman dan komitmen pada kualitas, kami menyajikan kopi
                            specialty yang dipanggang dan diseduh dengan penuh cinta. Suasana cafe kami
                            dirancang untuk menjadi ruang nyaman — tempat ide lahir dan percakapan mengalir.
                        </p>

                        {/* Values */}
                        <div className="grid grid-cols-2 gap-4 pt-4">
                            {[
                                { icon: "🫘", title: "Biji Pilihan", desc: "Sourced langsung dari petani lokal" },
                                { icon: "👨‍🍳", title: "Expert Barista", desc: "Terlatih & bersertifikat" },
                                { icon: "🏡", title: "Suasana Cozy", desc: "Desain interior yang nyaman" },
                                { icon: "💚", title: "Ramah Lingkungan", desc: "Kemasan eco-friendly" },
                            ].map((item) => (
                                <div
                                    key={item.title}
                                    className="bg-white/70 backdrop-blur-sm rounded-2xl p-4 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                                >
                                    <span className="text-2xl block mb-2">{item.icon}</span>
                                    <h4 className="text-sm font-bold text-[--color-dark]">{item.title}</h4>
                                    <p className="text-xs text-[--color-warm-gray] mt-1">{item.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
