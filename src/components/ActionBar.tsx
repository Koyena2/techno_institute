"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function ActionBar() {
    return (
        <section className="relative z-30 -mt-20">
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="max-w-6xl mx-auto px-6"
            >
                <div className="bg-gradient-to-r from-cyan-500 to-teal-500 rounded-2xl shadow-xl flex flex-wrap justify-between text-white font-semibold text-lg overflow-hidden">

                    {/* Admission */}
                    <Link
                        href="/admissions"
                        className="flex-1 flex items-center justify-center gap-2 px-6 py-5 hover:bg-black/10 transition"
                    >
                        🎓 Admission 2025
                    </Link>

                    {/* Achievements */}
                    <Link
                        href="/achievement"
                        className="flex-1 flex items-center justify-center gap-2 px-6 py-5 hover:bg-black/10 transition"
                    >
                        🏆 Achievements
                    </Link>

                    {/* Enquiry */}
                    <Link
                        href="/contact"
                        className="flex-1 flex items-center justify-center gap-2 px-6 py-5 hover:bg-black/10 transition"
                    >
                        📝 Enquiry
                    </Link>

                    {/* Library */}
                    <Link
                        href="/library"
                        className="flex-1 flex items-center justify-center gap-2 px-6 py-5 hover:bg-black/10 transition"
                    >
                        📚 Library Portal
                    </Link>

                </div>
            </motion.div>
        </section>
    );
}
