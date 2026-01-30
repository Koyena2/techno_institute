"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const team = [
    {
        name: "Prof. Goutam Roy Chowdhury",
        role: "Founder & Chancellor",
        description: "Visionary leader and guiding force of the Techno India Group",
        image: "/gallery/img_12.png",
    },
    {
        name: "Mr. Meghdut Roy Chowdhury",
        role: "Director, Global Operations",
        description: "Oversees academic excellence, curriculum, and research quality",
        image: "/gallery/img_14.png",
    },
    {
        name: "Dr. Maloy Kumar Chandra",
        role: "Principal",
        description: "Leads strategic planning, operations, and institutional growth",
        image: "/gallery/img_13.png",
    },
];

export default function TeamSection() {
    return (
        <section className="bg-white py-24">
            <div className="max-w-6xl mx-auto px-10">

                {/* Section Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl font-bold text-blue-900 mb-4">
                        Our Leadership Team
                    </h2>
                    <p className="text-gray-600 text-lg">
                        Guiding the institution with vision, integrity, and excellence
                    </p>
                </motion.div>

                {/* Team Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12">
                    {team.map((member, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.15 }}
                            whileHover={{ y: -10 }}
                            className="bg-gray-50 rounded-2xl shadow-lg hover:shadow-2xl transition text-center p-8"
                        >
                            {/* Image */}
                            <div className="relative w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden border-4 border-blue-600">
                                <Image
                                    src={member.image}
                                    alt={member.name}
                                    fill
                                    className="object-cover"
                                />
                            </div>

                            {/* Info */}
                            <h3 className="text-xl font-semibold text-gray-800">
                                {member.name}
                            </h3>
                            <p className="text-blue-700 font-medium mt-1">
                                {member.role}
                            </p>

                            {/* NEW DESCRIPTION LINE */}
                            <p className="text-gray-600 text-sm mt-2 leading-relaxed">
                                {member.description}
                            </p>

                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
}
