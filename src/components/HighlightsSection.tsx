"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const links = [
    { label: "From the Chairman’s Desk", href: "/highlights/chairman-desk" },
    { label: "Photo Gallery", href: "/gallery" },
    { label: "Chancellors", href: "/highlights/chancellors" },
    { label: "Vice-Chancellors", href: "/highlights/vicechancellors" },
    { label: "Examinations", href: "/highlights/examinations" },
    { label: "Scholarship", href: "/highlights/scholarship" },
    { label: "Public Self Disclosure", href: "/highlights/public-disclouser" },
];


export default function HighlightsSection() {
    return (
        <section className="bg-gray-50 py-20">
            <div className="max-w-7xl mx-auto px-10 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

                {/* ================= LEFT: ANIMATED GRADIENT PANEL ================= */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="relative rounded-3xl p-12 text-white overflow-hidden shadow-2xl"
                >
                    {/* Animated Gradient Background */}
                    <motion.div
                        className="absolute inset-0 bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900"
                        animate={{
                            backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                        }}
                        transition={{
                            duration: 14,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                        style={{ backgroundSize: "200% 200%" }}
                    />

                    {/* Content */}
                    <div className="relative z-10">
                        <h2 className="text-3xl md:text-4xl font-bold mb-6 leading-tight">
                            Techno Institute of Engineering & Management
                        </h2>

                        <p className="text-lg text-blue-100 mb-10 max-w-md">
                            Shaping future engineers through excellence, ethics, and innovation.
                        </p>

                        <div className="space-y-4 text-lg font-medium">
                            <div className="flex items-center gap-3">
                                <span className="w-2.5 h-2.5 rounded-full bg-sky-400" />
                                Academic Excellence
                            </div>
                            <div className="flex items-center gap-3">
                                <span className="w-2.5 h-2.5 rounded-full bg-indigo-400" />
                                Ethical Leadership
                            </div>
                            <div className="flex items-center gap-3">
                                <span className="w-2.5 h-2.5 rounded-full bg-purple-400" />
                                Industry-Oriented Learning
                            </div>
                        </div>
                    </div>
                </motion.div>
                {/* ================= RIGHT: LINK LIST ================= */}
                <div>
                    <ul className="space-y-4 text-lg">
                        {links.map((item, index) => (
                            <li key={index}>
                                <Link
                                href={item.href}
                                className="inline-flex items-center gap-3 hover:text-blue-700 transition"
                            >
                               <span className="w-6 h-6 flex items-center justify-center rounded-full bg-blue-600 text-white text-sm">
                                  ✓
                               </span>
                                    {item.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

            </div>
        </section>
    );
}
