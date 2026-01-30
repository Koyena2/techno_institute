"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function ChancellorsPage() {
    return (
        <section className="py-20">
            <div className="max-w-6xl mx-auto px-6 md:px-16">

                {/* Title */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="mb-16 text-center"
                >
                    <h1 className="text-4xl md:text-5xl font-bold text-blue-900">
                        Chancellor
                    </h1>
                    <p className="mt-4 text-lg text-gray-600">
                        Visionary leadership behind the Techno India Group
                    </p>
                </motion.div>

                {/* Content */}
                <div className="grid md:grid-cols-2 gap-16 items-center">

                    {/* Portrait Card */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                        className="flex justify-center"
                    >
                        <div className="relative w-[340px] h-[480px] rounded-3xl overflow-hidden shadow-2xl bg-white">
                            <Image
                                src="/gallery/img_11.png" // replace if you get official image later
                                alt="Prof. Goutam Roy Chowdhury"
                                fill
                                className="object-cover"
                            />
                        </div>
                    </motion.div>

                    {/* Text */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                        className="space-y-6 text-lg text-gray-700 leading-relaxed"
                    >
                        <h2 className="text-2xl font-semibold text-blue-900">
                            Prof. Goutam Roy Chowdhury
                        </h2>

                        <p className="font-medium text-gray-600">
                            Chancellor & Founder Chairman, Techno India Group
                        </p>

                        <p>
                            Prof. Goutam Roy Chowdhury is the visionary leader and founder of the
                            Techno India Group. As the Chancellor, he provides strategic
                            direction and leadership to all institutions under the group,
                            including Techno Institute of Engineering & Management, Habra.
                        </p>

                        <p>
                            His mission has always been to deliver quality education with a
                            strong industry focus, innovation, and ethical values. Under his
                            leadership, the Techno India Group has grown into one of the
                            largest education networks in Eastern India.
                        </p>

                        <p>
                            He plays a crucial role in shaping academic policies, institutional
                            expansion, and long-term educational vision across the group.
                        </p>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
