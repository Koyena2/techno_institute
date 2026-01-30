"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function ChairmanDeskPage() {
    return (
        <section className="py-20">
            <div className="w-full px-6 md:px-16 lg:px-24 max-w-6xl mx-auto">

                {/* ================= TITLE ================= */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-14"
                >
                    <h1 className="text-4xl md:text-5xl font-bold text-blue-900">
                        From the Chairman’s Desk
                    </h1>
                    <p className="mt-4 text-lg text-gray-600">
                        Leadership, vision, and commitment towards excellence in education
                    </p>
                </motion.div>

                {/* ================= IMAGE (CENTERED) ================= */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="flex justify-center mb-16"
                >
                    <div className="relative w-[380px] h-[520px] md:w-[420px] md:h-[620px] rounded-3xl overflow-hidden shadow-2xl">
                        <Image
                            src="/gallery/img_11.png"
                            alt="Chairman"
                            fill
                            className="object-cover"
                        />
                    </div>
                </motion.div>

                {/* ================= TEXT CONTENT ================= */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="max-w-4xl mx-auto space-y-6 text-lg md:text-xl text-gray-700 leading-relaxed"
                >
                    <p>
                        At Techno Institute of Engineering & Management, our mission has
                        always been to nurture young minds with quality education, strong
                        ethical values, and a spirit of innovation.
                    </p>

                    <p>
                        We believe that education is not merely about acquiring technical
                        knowledge, but about shaping character, leadership, and social
                        responsibility. Our institution strives to create an environment
                        where students are encouraged to think critically, act ethically,
                        and lead confidently.
                    </p>

                    <p>
                        Through dedicated faculty, industry-aligned curriculum, and
                        continuous academic reforms, TECB remains committed to producing
                        professionals who can contribute meaningfully to industry,
                        society, and the nation.
                    </p>

                    <div className="pt-8">
                        <p className="font-semibold text-blue-900 text-lg">
                            — Chairman
                        </p>
                        <p className="text-gray-600">
                            Techno Institute of Engineering & Management
                        </p>
                    </div>
                </motion.div>

            </div>
        </section>
    );
}
