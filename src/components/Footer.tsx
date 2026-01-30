"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Footer() {
    return (
        <footer className="relative overflow-hidden text-white">

            {/* 🌊 Animated Gradient Background */}
            <motion.div
                className="absolute inset-0"
                animate={{
                    backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                }}
                transition={{
                    duration: 18,
                    repeat: Infinity,
                    ease: "linear",
                }}
                style={{
                    backgroundImage:
                        "linear-gradient(120deg, #0f2a6b, #1e3a8a, #312e81)",
                    backgroundSize: "300% 300%",
                }}
            />

            {/* ✨ Glow Effects */}
            <div className="absolute -top-40 -left-40 w-[30rem] h-[30rem] bg-blue-600/30 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-0 w-[26rem] h-[26rem] bg-pink-950/30 rounded-full blur-3xl" />

            {/* CONTENT */}
            <div className="relative z-10 max-w-7xl mx-auto px-10 py-20 grid grid-cols-1 md:grid-cols-3 gap-16">

                {/* LOGO + ABOUT */}
                <div>
                    <Image
                        src="/images/logo.jpeg"
                        alt="TECB Logo"
                        width={100}
                        height={100}
                        className="mb-4"
                    />
                    <h3 className="text-2xl font-bold mb-3">
                        Techno Institute of Engineering & Management
                    </h3>
                    <p className="text-blue-100 leading-relaxed">
                        Committed to excellence in education, research, and innovation.
                    </p>
                </div>

                {/* QUICK LINKS */}
                <div>
                    <h4 className="text-xl font-semibold mb-6">Quick Links</h4>
                    <ul className="space-y-3 text-blue-100">
                        {["About", "Courses", "Admissions", "News & Updates", "Contact"].map(
                            (item) => (
                                <li key={item}>
                                    <Link
                                        href="#"
                                        className="hover:text-white transition hover:translate-x-1 inline-block"
                                    >
                                        {item}
                                    </Link>
                                </li>
                            )
                        )}
                    </ul>
                </div>

                {/* GET IN TOUCH */}
                <div>
                    <h3 className="text-lg font-semibold mb-4">Get in Touch</h3>

                    <p className="text-sm text-gray-200 mb-4 leading-relaxed">
                        Have questions about admissions, programs, or campus life?
                        We’re here to help you.
                    </p>

                    <div className="space-y-3 text-sm">
                        <p className="flex items-center gap-2">
                            📞 <span>+91 9073108461</span>
                        </p>

                        <p className="flex items-center gap-2">
                            ✉️ <span>info@tecb.edu.in</span>
                        </p>

                        <p className="flex items-center gap-2">
                            📍 <span>Banipur, Habra, West Bengal</span>
                        </p>
                    </div>

                    {/* CTA BUTTON */}
                    <button className="mt-5 px-5 py-2 bg-white text-blue-900 rounded-md font-semibold hover:bg-blue-100 transition">
                        Contact Us
                    </button>
                </div>
            </div>

                {/* BOTTOM BAR */}
            <div className="relative z-10 border-t border-white/20 py-6 text-center text-blue-100">
                © 2026 Techno Institute of Engineering & Management
            </div>
        </footer>
    );
}
