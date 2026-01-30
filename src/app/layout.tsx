"use client";

import "./globals.css";
import Link from "next/link";
import Image from "next/image";
import Footer from "@/components/Footer";
import MapSection from "@/components/MapSection";
import ContactInfoBar from "@/components/ContactInfoBar";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export default function RootLayout({
                                       children,
                                   }: {
    children: React.ReactNode;
}) {
    const [scrolled, setScrolled] = useState(false);
    const pathname = usePathname(); // 👈 get current route

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 10);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const isHomePage = pathname === "/";

    return (
        <html lang="en">
        <body className= "text-gray-900">

        {/* ================= HEADER ================= */}
        <header
            className={`sticky top-0 z-50 bg-white transition-shadow duration-300 ${
                scrolled ? "shadow-md" : "shadow-none"
            }`}
        >
            {/* TOP INFO BAR */}
            <div className="w-full bg-blue-900 text-white text-sm">
                <div className="w-full px-10 py-2 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <span>📍</span>
                        <span>
                  Techno Institute of Engineering & Management, Habra, West Bengal
                </span>
                    </div>

                    <div className="flex gap-6">
                        <Link href="/MoU" className="hover:underline">
                            MoU
                        </Link>
                        <Link href="/rankings" className="hover:underline">
                            Rankings
                        </Link>
                        <Link href="/gallery" className="hover:underline">
                            Photo Gallery
                        </Link>
                        <Link href="/contact" className="hover:underline">
                            Contact Us
                        </Link>
                    </div>
                </div>
            </div>

            {/* MAIN NAVBAR */}
            <nav className="w-full navbar-animated-bg border-b border-white/10">
                <div className="w-full px-10 py-3 flex items-center justify-between">

                    {/* LOGO + NAME */}
                    <div className="flex items-center gap-3">
                        <Image
                            src="/images/logo.jpeg"
                            alt="College Logo"
                            width={44}
                            height={44}
                            priority
                        />
                        <div className="leading-snug">
                            <h1 className="text-2xl font-bold text-white tracking-wide">
                                Techno Institute of Engineering & Management
                            </h1>
                            <p className="text-sm text-white/90">
                                Approved by AICTE | Affiliated to MAKAUT
                            </p>
                        </div>
                    </div>

                    {/* MAIN MENU */}
                    <div className="hidden md:flex gap-10 text-lg font-medium text-gray-700">
                        <Link href="/" className="text-white/90 hover:text-white transition-colors duration-300">
                            Home
                        </Link>
                        <Link href="/about" className="text-white/90 hover:text-white transition-colors duration-300">
                            About the Institute
                        </Link>
                        <Link href="/courses" className="text-white/90 hover:text-white transition-colors duration-300">
                            Academic Departments
                        </Link>
                        <Link href="/admissions" className="text-white/90 hover:text-white transition-colors duration-300">
                            Admissions
                        </Link>
                        <Link href="/news" className="text-white/90 hover:text-white transition-colors duration-300">
                            News & Updates
                        </Link>
                        <Link href="/contact" className="text-white/90 hover:text-white transition-colors duration-300">
                            Contact
                        </Link>
                    </div>
                </div>
            </nav>
        </header>

        {/* ================= PAGE CONTENT ================= */}
        <main>{children}</main>

        {/* ================= MAP (HOME ONLY) ================= */}
        {isHomePage && <MapSection />}

        {/* ================= CONTACT INFO BAR ================= */}
        <ContactInfoBar />

        {/* ================= FOOTER (ALL PAGES) ================= */}
        <Footer />

        </body>
        </html>
    );
}
