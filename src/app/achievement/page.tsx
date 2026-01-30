"use client";

import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal";

const achievements = [
    {
        id: 1,
        text: "TECB has become one of the Nodal Centers of IIRS–ISRO outreach network.",
    },
    {
        id: 2,
        text: "TECB has become one of the Local Chapters of SWAYAM–NPTEL, MHRD, Govt. of India.",
    },
    {
        id: 3,
        text: "TECB has been chosen as a Remote Centre of IIT Bombay and IIT Kharagpur under NME programme of MHRD.",
    },
    {
        id: 4,
        text: "TECB has been selected as a Zonal Centre for conducting TRYST – Annual Technical Fest of IIT Delhi.",
    },
    {
        id: 5,
        text: "Techno Engineering College Banipur was allotted a DAE Project in collaboration with Jadavpur University.",
    },
    {
        id: 6,
        text: "Conferences and workshops are organized periodically by national institutes including IITs.",
    },
];

export default function AchievementPage() {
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

            {/* ================= INTRO (SAME AS ABOUT PAGE STYLE) ================= */}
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
                                    These achievements highlight the institute’s commitment
                                    to excellence and continuous growth.
                                </p>

                                <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
                                    Through strategic partnerships with national-level
                                    organizations, premier institutes, and government bodies,
                                    TECB has strengthened its academic ecosystem and enhanced
                                    learning opportunities for students and faculty alike.
                                </p>
                            </div>

                            {/* IMAGE */}
                            <div className="relative h-[520px] md:h-[600px] rounded-xl overflow-hidden shadow-lg">
                                <Image
                                    src="/gallery/img_8.png"
                                    alt="TECB Achievements"
                                    fill
                                    className="object-cover"
                                />
                            </div>

                        </div>
                    </ScrollReveal>

                    {/* ================= ACHIEVEMENT CARDS (SAME FEEL AS ABOUT SECTIONS) ================= */}
                    <ScrollReveal>
                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">

                            {achievements.map((item) => (
                                <div
                                    key={item.id}
                                    className="relative bg-gray-50 p-8 rounded-xl shadow-md hover:shadow-xl transition"
                                >
                                    {/* NUMBER */}
                                    <div className="absolute -top-6 left-6 w-12 h-12 bg-blue-900 text-white rounded-full flex items-center justify-center font-bold">
                                        {item.id}
                                    </div>

                                    <p className="mt-6 text-gray-700 leading-relaxed">
                                        {item.text}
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
