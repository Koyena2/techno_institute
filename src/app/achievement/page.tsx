"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal";

type Achievement = {
    id: number;
    title: string;
    description: string;
    image: string;
    year: string;
    category: string;
};

export default function AchievementPage() {
    const [achievements, setAchievements] = useState<Achievement[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchAchievements = async () => {
            try {
                const res = await fetch("/api/achievements");

                if (!res.ok) {
                    throw new Error("Failed to fetch achievements");
                }

                const data = await res.json();
                setAchievements(data);
            } catch (err) {
                setError("Unable to load achievements");
            } finally {
                setLoading(false);
            }
        };

        fetchAchievements();
    }, []);

    if (loading) {
        return (
            <div className="py-32 text-center text-lg font-medium">
                Loading achievements...
            </div>
        );
    }

    if (error) {
        return (
            <div className="py-32 text-center text-red-600 font-medium">
                {error}
            </div>
        );
    }

    return (
        <>
            {/* ================= HERO ================= */}
            <section className="relative h-[45vh] w-full">
                <Image
                    src="/images/mou-banner.jpeg"
                    alt="Achievements"
                    fill
                    priority
                    className="object-cover"
                />
                <div className="absolute inset-0 bg-black/55" />
                <div className="absolute inset-0 flex items-center justify-center text-center">
                    <h1 className="text-4xl md:text-5xl font-bold text-white">
                        Achievements
                    </h1>
                </div>
            </section>

            {/* ================= INTRO ================= */}
            <section className="py-20">
                <div className="w-full px-6 md:px-16 lg:px-24 space-y-20">

                    <ScrollReveal>
                        <div className="grid md:grid-cols-2 gap-16 items-center">

                            {/* TEXT */}
                            <div>
                                <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-8">
                                    Institutional Achievements
                                </h2>

                                <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-6">
                                    Techno Institute of Engineering & Management has earned
                                    significant recognition for its academic initiatives,
                                    research collaborations, and institutional development.
                                </p>

                                <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
                                    These achievements reflect the institute’s commitment
                                    to excellence, innovation, and continuous growth through
                                    national and international collaborations.
                                </p>
                            </div>

                            {/* IMAGE */}
                            <div className="relative h-[520px] md:h-[600px] rounded-xl overflow-hidden shadow-lg">
                                <Image
                                    src="/gallery/img_8.png"
                                    alt="TECB Achievements"
                                    fill
                                    className="object-cover object-top"
                                />
                            </div>

                        </div>
                    </ScrollReveal>

                    {/* ================= ACHIEVEMENT CARDS ================= */}
                    <ScrollReveal>
                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">

                            {achievements.map((item, index) => (
                                <div
                                    key={item.id}
                                    className="relative bg-gray-50 p-8 rounded-xl shadow-md hover:shadow-xl transition"
                                >
                                    {/* NUMBER */}
                                    <div className="absolute -top-6 left-6 w-12 h-12 bg-blue-900 text-white rounded-full flex items-center justify-center font-bold">
                                        {index + 1}
                                    </div>

                                    <h3 className="mt-6 font-semibold text-blue-800">
                                        {item.title}
                                    </h3>

                                    <p className="text-sm text-gray-500 mt-1">
                                        {item.category} • {item.year}
                                    </p>

                                    <p className="mt-4 text-gray-700 leading-relaxed">
                                        {item.description}
                                    </p>
                                </div>
                            ))}

                        </div>
                    </ScrollReveal>

                </div>
            </section>
        </>
    );
}
