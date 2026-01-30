"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function ViceChancellorsPage() {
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
                        Vice-Chancellor
                    </h1>
                    <p className="mt-4 text-lg text-gray-600">
                        Academic leadership and excellence across the Techno India Group
                    </p>
                </motion.div>

                {/* Content */}
                <div className="grid md:grid-cols-2 gap-16 items-center">

                    {/* Portrait */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                        className="flex justify-center"
                    >
                        <div className="relative w-[340px] h-[480px] rounded-3xl overflow-hidden shadow-2xl bg-gray-100">
                            <Image
                                src="/gallery/img_8.png" // replace with VC image if available
                                alt="Prof. Dr. Samiran Chattopadhyay"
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
                            Prof. (Dr.) Samiran Chattopadhyay
                        </h2>

                        <p className="font-medium text-gray-600">
                            Vice-Chancellor, Techno India University
                        </p>

                        <p>
                            Prof. (Dr.) Samiran Chattopadhyay serves as the Vice-Chancellor of
                            Techno India University and oversees academic quality, curriculum
                            development, and research excellence across institutions under the
                            Techno India Group.
                        </p>

                        <p>
                            His leadership ensures that affiliated colleges like Techno
                            Institute of Engineering & Management, Banipur maintain strong
                            academic standards aligned with MAKAUT regulations and industry
                            requirements.
                        </p>

                        <p>
                            He plays a key role in promoting innovation, interdisciplinary
                            learning, and research-driven education within the group.
                        </p>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
