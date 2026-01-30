"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence, useScroll, useTransform} from "framer-motion";
import {useEffect, useState} from "react";
import ActionBar from "@/components/ActionBar";
import ImageShowcase from "@/components/ImageShowcase";
import OutreachProgrammeSection from "@/components/OutreachProgrammeSection";
import PrestigiousApprovalsSection from "@/components/PrestigiousApprovalsSection";
import StatsSection from "@/components/StatsSection";
import TeamSection from "@/components/TeamSection";
import HighlightsSection from "@/components/HighlightsSection";

const heroImages = [
    "/images/college.jpeg",
    "/images/highlight3.jpeg",
    "/gallery/img_4.png",
    "/gallery/img_10.png",
];

export default function HomePage() {
    // Parallax effect for hero content
    const { scrollY } = useScroll();
    const heroY = useTransform(scrollY, [0, 400], [0, -80]);
    const heroOpacity = useTransform(scrollY, [0, 300], [1, 0.85]);
    // Background slideshow
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrent((prev) => (prev + 1) % heroImages.length);
        }, 7000); // 2 seconds

        return () => clearInterval(interval);
    }, []);
    return (
        <div className="min-h-screen bg-gradient-to-br from-sky-100 via-blue-50 to-teal-100">
            {/* ================= HERO SECTION ================= */}
            <section className="relative min-h-screen w-full overflow-hidden">
                {/* Background Image */}
                <AnimatePresence>
                    <motion.div
                        key={current}
                        initial={{ opacity: 0, scale: 1.08 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 2.5, ease: "easeInOut" }}
                        className="absolute inset-0"
                    >
                <Image
                    src={heroImages[current]}
                    alt="Techno Institute of Engineering & Management"
                    fill
                    priority
                    className="object-cover"
                />
               </motion.div>
               </AnimatePresence>

                {/* Overlay */}
                <div className="absolute inset-0 bg-black/60" />

                {/* Animated Content */}
                <motion.div
                    style={{ y: heroY, opacity: heroOpacity }}
                    className="relative z-20 flex min-h-screen items-center"
                    >
                    <div className="px-10 max-w-4xl text-white">

                        {/* Heading */}
                        <motion.h1
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            className="text-5xl md:text-6xl font-bold mb-6 leading-tight"
                        >
                            Techno Institute of Engineering & Management
                        </motion.h1>

                        {/* Tagline */}
                        <motion.p
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
                            className="text-lg md:text-xl text-gray-200 mb-8"
                        >
                            Approved by AICTE | Affiliated to MAKAUT <br />
                            Committed to excellence in education, research, and innovation.
                        </motion.p>

                        {/* Buttons */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.9, delay: 0.6, ease: "easeOut" }}
                            className="flex items-center gap-6"
                        >
                            <motion.div whileHover={{ y: -6 }}>
                            <Link
                                href="/admissions"
                                className="bg-blue-600 hover:bg-blue-700 transition-all duration-300 px-6 py-3 rounded-md font-semibold hover:-translate-y-1 hover:shadow-lg"
                            >
                                Apply Now
                            </Link>
                            </motion.div>

                            <motion.div whileHover={{ y: -6 }}>
                            <Link
                                href="/courses"
                                className="border border-white px-6 py-3 rounded-md font-semibold transition-all duration-300 hover:bg-white hover:text-black hover:-translate-y-1 hover:shadow-lg"
                            >
                                View Courses
                            </Link>
                            </motion.div>
                        </motion.div>

                    </div>
                </motion.div>
            </section>

            {/* -------------- ACTION BAR ------------------ */}
            <motion.section
                initial={{ opacity: 0, y: 80, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                className="relative z-30 -mt-20"
            >
                <ActionBar />
            </motion.section>

            <ImageShowcase />

            {/* ---------------HighlightsSection ----------------- */}
            <motion.section
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="bg-white"
            >
                <HighlightsSection />
            </motion.section>

            <TeamSection />
            {/* ================= STATS SECTION ================= */}
            <motion.section
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="bg-gray-50"
            >
                <StatsSection />
                <OutreachProgrammeSection />
                <PrestigiousApprovalsSection />
            </motion.section>
        </div>
    );
}
