"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {useEffect, useState} from "react";

type Notice = {
    id: number;
    title: string;
    date: string;
    isNew: boolean;
}

export default function NewsPage() {
    const [notices, setNotices] = useState<Notice[]>([]);
    const [loading, setLoading] = useState(true);

    // Fetch notices from backend api
    useEffect(() => {
        fetch("/api/notices")
            .then((res) => res.json())
            .then((data) => {
                setNotices(data);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, []);
    return (
        <>
            {/* ================= HERO ================= */}
            <section className="relative h-[45vh] w-full">
                <Image
                    src="/images/mou-banner.jpeg"
                    alt="News and Updates"
                    fill
                    priority
                    className="object-cover"
                />
                <div className="absolute inset-0 bg-black/60" />
                <div className="absolute inset-0 flex items-center justify-center">
                    <h1 className="text-4xl md:text-5xl font-bold text-white">
                        News & Updates
                    </h1>
                </div>
            </section>

            {/* ================= NOTICE SECTION ================= */}
            <section className="bg-gray-50 py-20">
                <div className="w-full px-6 md:px-16 lg:px-24">

                    {/* Title */}
                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-3xl md:text-4xl font-bold text-blue-900 mb-12"
                    >
                        📢 Notice Board
                    </motion.h2>

                    {/* Loading State */}
                    {loading && (
                        <p className="text-gray-500 text-center">Loading notices...</p>
                    )}

                    {/* Notice Cards */}
                    <div className="space-y-6">
                        {notices.map((notice, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.05 }}
                                className="bg-white rounded-xl shadow-md hover:shadow-xl transition p-6 border-l-8 border-blue-600"
                            >
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h3 className="text-lg md:text-xl font-semibold text-gray-800">
                                            {notice.title}
                                            {notice.isNew && (
                                                <span className="ml-3 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                                                  NEW
                                                </span>
                                            )}
                                        </h3>
                                        <p className="text-sm text-gray-500 mt-1">
                                            {notice.date}
                                        </p>
                                    </div>

                                    <span className="text-blue-700 font-medium cursor-pointer hover:underline">
                                       View
                                    </span>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                </div>
            </section>
        </>
    );
}
