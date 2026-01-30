"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function OutreachProgrammeSection() {
    return (
        <section className="py-24">
            <div className="max-w-6xl mx-auto px-6 text-center">

                {/* Title */}
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-4xl font-bold text-gray-900"
                >
                    Outreach Programme
                </motion.h2>

                <p className="mt-2 text-gray-600">
                    Techno Institute of Engineering & Management
                </p>

                {/* Logos */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="mt-12 flex justify-center gap-16 flex-wrap"
                >
                    <div className="text-center">
                        <div className="w-36 h-36 rounded-full border-4 border-sky-500 flex items-center justify-center shadow-md">
                            <Image
                                src="/logos/img.png"
                                alt="SWAYAM"
                                width={90}
                                height={90}
                            />
                        </div>
                        <p className="mt-4 font-semibold text-blue-700">SWAYAM</p>
                    </div>

                    <div className="text-center">
                        <div className="w-36 h-36 rounded-full border-4 border-sky-500 flex items-center justify-center shadow-md">
                            <Image
                                src="/logos/img_1.png"
                                alt="IIRS ISRO"
                                width={90}
                                height={90}
                            />
                        </div>
                        <p className="mt-4 font-semibold text-blue-700">IIRS–ISRO</p>
                    </div>
                </motion.div>

                {/* Description */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="mt-10 text-gray-700 leading-relaxed max-w-4xl mx-auto"
                >
                    Techno Institute of Engineering & Management has gone beyond traditional
                    classroom teaching by adopting national e-learning platforms like
                    SWAYAM and the IIRS-ISRO outreach programme. Through live and interactive
                    sessions, MOOCs, NPTEL courses, and government-recognized certifications,
                    students gain exposure to advanced learning resources across engineering,
                    science, and technology domains.
                </motion.p>

                {/* Divider */}
                <div className="my-16 h-px bg-gray-200" />

                {/* Recruiters / Companies */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-10 items-center"
                >
                    {[
                        "img_2.png",
                        "img_3.png",
                        "img_4.png",
                        "img_5.png",
                        "img_6.png",
                        "img_7.png",
                        "img_8.png",
                        "img_9.png",
                    ].map((img,index) => (
                        <div
                            key={index}
                            className="flex items-center justify-center transition duration-300 hover:scale-105"
                        >
                        <Image
                            src={`/logos/${img}`}
                            alt="Recruiter logo"
                            width={110}
                            height={50}
                            className="object-contain"
                        />
                        </div>
                    ))}
                </motion.div>

            </div>
        </section>
    );
}
