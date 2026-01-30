"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

function StatItem({
                      label,
                      value,
                      suffix = "+",
                  }: {
    label: string;
    value: number;
    suffix?: string;
}) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });
    const [count, setCount] = useState(0);

    useEffect(() => {
        if (!isInView) return;

        let start = 0;
        const duration = 1200; // ms
        const increment = value / (duration / 16);

        const counter = setInterval(() => {
            start += increment;
            if (start >= value) {
                setCount(value);
                clearInterval(counter);
            } else {
                setCount(Math.floor(start));
            }
        }, 16);

        return () => clearInterval(counter);
    }, [isInView, value]);

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: "easeOut" }}
            whileHover={{
                y: -10,
                scale: 1.05,
                transition: { duration: 0.3 }
            }}
            className="text-center p-8 rounded-2xl bg-gradient-to-br from-gray-50 to-white shadow-lg hover:shadow-2xl transition-shadow cursor-pointer"
        >
            <div className="text-4xl font-bold text-blue-900 mb-2">
                {count}
                {suffix}
            </div>
            <div className="text-lg font-medium text-gray-600">{label}</div>
        </motion.div>
    );
}

export default function StatsSection() {
    return (
        <section className="relative py-24 overflow-hidden">

            {/* 🌈 Animated Mixed Gradient Background */}
            <motion.div
                className="absolute inset-0"
                animate={{
                    backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                }}
                transition={{
                    duration: 14,
                    repeat: Infinity,
                    ease: "linear",
                }}
                style={{
                    backgroundImage:
                        "linear-gradient(120deg, #020617, #0f172a, #1e1b4b, #312e81)",
                    backgroundSize: "300% 300%",
                }}
            />

            {/* ✨ Glow Blobs (Brightness Effect) */}
            <div className="absolute -top-32 -left-32 w-[28rem] h-[28rem] bg-blue-500/30 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-0 right-0 w-[30rem] h-[30rem] bg-purple-500/30 rounded-full blur-3xl animate-pulse" />

            {/* Content */}
            <div className="relative z-10 max-w-6xl mx-auto px-10 grid grid-cols-1 md:grid-cols-4 gap-12">
                <StatItem label="Students" value={5000} />
                <StatItem label="Faculty Members" value={200} />
                <StatItem label="Recruiters" value={150} />
                <StatItem label="Academic Programs" value={10} />
            </div>
        </section>
    );
}
