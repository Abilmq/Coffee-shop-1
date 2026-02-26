export default function Footer() {
    const currentYear = new Date().getFullYear();

    const quickLinks = [
        { href: "#hero", label: "Home" },
        { href: "#about", label: "Tentang" },
        { href: "#menu", label: "Menu" },
        { href: "#gallery", label: "Galeri" },
        { href: "#testimonials", label: "Review" },
        { href: "#contact", label: "Kontak" },
    ];

    const socialLinks = [
        { icon: "📸", label: "Instagram", url: "https://instagram.com" },
        { icon: "📘", label: "Facebook", url: "https://facebook.com" },
        { icon: "🐦", label: "Twitter", url: "https://twitter.com" },
        { icon: "📺", label: "YouTube", url: "https://youtube.com" },
    ];

    return (
        <footer className="bg-[--color-dark] text-gray-400 relative overflow-hidden">
            {/* Top border accent */}
            <div className="h-1 gradient-gold" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {/* Brand */}
                    <div className="lg:col-span-2">
                        <div className="flex items-center gap-2 mb-4">
                            <span className="text-3xl">☕</span>
                            <span
                                className="text-2xl font-bold text-[--color-secondary]"
                                style={{ fontFamily: "var(--font-display)" }}
                            >
                                Kopi Nusantara
                            </span>
                        </div>
                        <p className="text-sm leading-relaxed max-w-sm mb-6">
                            Tempat terbaik untuk menikmati kopi specialty dari berbagai penjuru
                            Nusantara. Suasana cozy, rasa yang memanjakan, pengalaman yang tak terlupakan.
                        </p>
                        {/* Social Links */}
                        <div className="flex gap-3">
                            {socialLinks.map((social) => (
                                <a
                                    key={social.label}
                                    href={social.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-10 h-10 rounded-full bg-white/5 hover:bg-[--color-secondary]/20 flex items-center justify-center text-lg transition-all duration-300 hover:scale-110"
                                    aria-label={social.label}
                                >
                                    {social.icon}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-5">
                            Quick Links
                        </h4>
                        <ul className="space-y-3">
                            {quickLinks.map((link) => (
                                <li key={link.href}>
                                    <a
                                        href={link.href}
                                        className="text-sm hover:text-[--color-secondary] transition-colors duration-300 hover:pl-1"
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-5">
                            Info Kontak
                        </h4>
                        <ul className="space-y-3 text-sm">
                            <li className="flex items-start gap-2">
                                <span>📍</span>
                                <span>Jl. Kopi Nusantara No. 88, Bandung</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span>📞</span>
                                <span>+62 812-3456-7890</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span>📧</span>
                                <span>hello@kopinusantara.id</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span>🕐</span>
                                <span>08:00 - 22:00 (setiap hari)</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-xs text-gray-500">
                        © {currentYear} Kopi Nusantara. All rights reserved.
                    </p>
                    <p className="text-xs text-gray-500">
                        Made with ☕ & 💛 di Bandung
                    </p>
                </div>
            </div>
        </footer>
    );
}
