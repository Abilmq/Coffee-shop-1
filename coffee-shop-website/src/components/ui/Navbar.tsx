"use client";

import { useState, useEffect } from "react";
import { Home, Info, Coffee, Image as ImageIcon, Star, Phone } from "lucide-react";

const navLinks = [
    { href: "#hero", label: "Home", icon: Home },
    { href: "#about", label: "Tentang", icon: Info },
    { href: "#menu", label: "Menu", icon: Coffee },
    { href: "#gallery", label: "Galeri", icon: ImageIcon },
    { href: "#testimonials", label: "Review", icon: Star },
    { href: "#contact", label: "Kontak", icon: Phone },
];

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 50);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        e.preventDefault();
        setIsMobileMenuOpen(false);
        const target = document.querySelector(href);
        if (target) {
            target.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled
                ? "glass-dark shadow-lg shadow-black/10 py-3"
                : "bg-transparent py-5"
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
                {/* Logo */}
                <a
                    href="#hero"
                    onClick={(e) => handleNavClick(e, "#hero")}
                    className="flex items-center gap-2 group"
                >
                    <span className="text-2xl">☕</span>
                    <span
                        className={`text-xl font-bold tracking-tight transition-colors ${isScrolled ? "text-[--color-secondary]" : "text-white"
                            }`}
                        style={{ fontFamily: "var(--font-display)" }}
                    >
                        Kopi Nusantara
                    </span>
                </a>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-1">
                    {navLinks.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            onClick={(e) => handleNavClick(e, link.href)}
                            className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:bg-white/10 ${isScrolled
                                ? "text-gray-300 hover:text-white"
                                : "text-white/80 hover:text-white"
                                }`}
                        >
                            <link.icon className="w-4 h-4 opacity-80" />
                            {link.label}
                        </a>
                    ))}
                    <a
                        href="https://wa.me/6281234567890"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ml-3 px-5 py-2.5 rounded-full text-sm font-semibold text-white gradient-gold transition-all duration-300 hover:shadow-lg hover:shadow-[--color-accent]/30 hover:scale-105"
                    >
                        Pesan Sekarang
                    </a>
                </div>

                {/* Mobile Hamburger */}
                <button
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    className="md:hidden relative w-8 h-8 flex flex-col items-center justify-center gap-1.5"
                    aria-label="Toggle menu"
                >
                    <span
                        className={`w-6 h-0.5 bg-white transition-all duration-300 ${isMobileMenuOpen ? "rotate-45 translate-y-2" : ""
                            }`}
                    />
                    <span
                        className={`w-6 h-0.5 bg-white transition-all duration-300 ${isMobileMenuOpen ? "opacity-0" : ""
                            }`}
                    />
                    <span
                        className={`w-6 h-0.5 bg-white transition-all duration-300 ${isMobileMenuOpen ? "-rotate-45 -translate-y-2" : ""
                            }`}
                    />
                </button>
            </div>

            {/* Mobile Menu */}
            <div
                className={`md:hidden transition-all duration-500 overflow-hidden ${isMobileMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                    }`}
            >
                <div className="glass-dark px-4 py-4 mt-2 mx-4 rounded-2xl flex flex-col gap-1">
                    {navLinks.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            onClick={(e) => handleNavClick(e, link.href)}
                            className="flex items-center gap-3 text-gray-300 hover:text-white hover:bg-white/10 px-4 py-3 rounded-xl text-sm font-medium transition-all"
                        >
                            <link.icon className="w-5 h-5 opacity-80" />
                            {link.label}
                        </a>
                    ))}
                    <a
                        href="https://wa.me/6281234567890"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 px-5 py-3 rounded-xl text-sm font-semibold text-white gradient-gold text-center transition-all hover:shadow-lg"
                    >
                        Pesan Sekarang
                    </a>
                </div>
            </div>
        </nav>
    );
}
