"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const notices = [
    "5 Days FDP on Computational Tools (18–22 Nov, 2024)",
    "MAKAUT Documents Released",
    "Smart India Hackathon (SIH) 2024",
    "Lateral Entry Admission Open (AY 2023–24)",
    "Admission Query Open for 2023",
    "TECB stands with cyclone YASH affected people",
    "SIH 2020: TECB team won national recognition",
];

export default function PrestigiousApprovalsSection() {
    return (
        <section className="relative py-16 bg-gradient-to-r from-[#1b2a5b] via-[#0f102d] to-[#4b2e83]">
            <div className="absolute inset-0 bg-white/5 pointer-events-none" />

            {/* CONTAINER */}
            <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

                    {/* ================= LEFT: PRESTIGIOUS APPROVALS ================= */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="bg-white rounded-2xl p-6 md:p-8 shadow-2xl"
                    >
                        <h2 className="text-2xl md:text-3xl font-bold text-center text-black mb-10">
                            Prestigious Approvals
                        </h2>

                        {/* tighter grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">

                            {/* AICTE */}
                            <div className="space-y-4 max-w-[220px] mx-auto">
                                <Image
                                    src="/logos/img_10.png"
                                    alt="AICTE"
                                    width={100}
                                    height={100}
                                    className="mx-auto"
                                />
                                <h3 className="text-lg font-semibold">AICTE</h3>
                                <ul className="text-blue-600 text-sm space-y-0.5">
                                    <li>2025–26</li>
                                    <li>2024–25</li>
                                    <li>2023–24</li>
                                    <li>2022–23</li>
                                    <li>2021–22</li>
                                    <li>2020–21</li>
                                    <li>2019–20</li>
                                    <li>2018–19</li>
                                </ul>
                            </div>

                            {/* MAKAUT */}
                            <div className="space-y-4 max-w-[220px] mx-auto">
                                <Image
                                    src="/logos/img_11.png"
                                    alt="MAKAUT"
                                    width={115}
                                    height={115}
                                    className="mx-auto"
                                />
                                <h3 className="text-lg font-semibold">MAKAUT</h3>
                                <ul className="text-blue-500 text-sm space-y-0.5">
                                    <li>2024–25</li>
                                    <li>2023–24</li>
                                    <li>2022–23</li>
                                    <li>2021–22</li>
                                    <li>2020–21</li>
                                    <li>2019–20</li>
                                    <li>2018–19</li>
                                </ul>
                            </div>

                            {/* NIRF */}
                            <div className="space-y-4 max-w-[220px] mx-auto">
                                <Image
                                    src="/logos/img_12.png"
                                    alt="NIRF"
                                    width={115}
                                    height={115}
                                    className="mx-auto"
                                />
                                <h3 className="text-lg font-semibold">NIRF</h3>
                                <p className="text-blue-600 text-sm font-medium">
                                    Submission
                                </p>
                            </div>

                        </div>
                    </motion.div>

                    {/* ================= RIGHT: BULLETIN BOARD ================= */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="rounded-3xl p-8 md:p-10 shadow-2xl bg-gradient-to-br from-gray-900 via-[#1f2a5a] to-[#4b2e83] text-white"
                    >
                        <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center">
                            📢 Bulletin Board
                        </h2>

                        <div className="max-h-[340px] overflow-y-auto space-y-5 pr-2 scrollbar-thin scrollbar-thumb-blue-400">
                            {notices.map((notice, i) => (
                                <div
                                    key={i}
                                    className="flex gap-3 items-start border-b border-white/20 pb-3 text-sm"
                                >
                                    <span className="text-green-400 text-lg">✔</span>
                                    <p className="leading-relaxed hover:text-yellow-300 cursor-pointer transition">
                                        {notice}
                                        <span className="text-yellow-300 font-medium ml-1">
                      View
                    </span>
                                    </p>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
