"use client";

import { motion } from "framer-motion";

export default function ExaminationsPage() {
    return (
        <section className="py-20">
            <div className="max-w-6xl mx-auto px-6 md:px-16">

                {/* ================= TITLE ================= */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="mb-16 text-center"
                >
                    <h1 className="text-4xl md:text-5xl font-bold text-blue-900">
                        Examination System
                    </h1>
                    <p className="mt-4 text-lg text-gray-600">
                        Assessment structure followed at Techno Institute of Engineering & Management
                    </p>
                </motion.div>

                {/* ================= INTERNAL EXAM ================= */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="mb-16 bg-gray-50 rounded-2xl p-10 shadow-md"
                >
                    <h2 className="text-2xl md:text-3xl font-semibold text-blue-800 mb-6">
                        Internal Assessment (Continuous Assessment)
                    </h2>

                    <p className="text-lg text-gray-700 leading-relaxed mb-6">
                        Internal examinations are conducted throughout the semester to
                        continuously evaluate the academic performance of students. These
                        assessments encourage consistent learning and regular academic engagement.
                    </p>

                    <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6 text-center">
                        {["CA-1", "CA-2", "CA-3", "CA-4"].map((ca, index) => (
                            <div
                                key={index}
                                className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition"
                            >
                                <p className="text-xl font-semibold text-blue-900">{ca}</p>
                                <p className="mt-2 text-gray-600">25 Marks</p>
                            </div>
                        ))}
                    </div>

                    <p className="mt-8 text-lg text-gray-700">
            <span className="font-semibold text-blue-900">
              Best two CA scores
            </span>{" "}
                        out of four are considered for internal evaluation.
                    </p>

                    <p className="mt-2 text-lg text-gray-700">
                        Total Internal Marks Contribution:{" "}
                        <span className="font-semibold">50 Marks</span>
                    </p>
                </motion.div>

                {/* ================= EXTERNAL EXAM ================= */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="bg-blue-50 rounded-2xl p-10 shadow-md"
                >
                    <h2 className="text-2xl md:text-3xl font-semibold text-blue-900 mb-6">
                        External Examination (End Semester)
                    </h2>

                    <p className="text-lg text-gray-700 leading-relaxed mb-4">
                        The external examination is conducted at the end of each semester
                        by <span className="font-semibold">MAKAUT</span>. This examination
                        evaluates the comprehensive understanding of subjects covered during
                        the semester.
                    </p>

                    <p className="text-lg text-gray-700">
                        External Examination Marks Contribution:{" "}
                        <span className="font-semibold">70 Marks</span>
                    </p>

                    <div className="mt-6 text-lg text-gray-700">
                        <p>
                            Final Result is prepared based on:
                        </p>
                        <ul className="list-disc ml-6 mt-3 space-y-2">
                            <li>Internal Assessment (Best 2 CA): 50 Marks</li>
                            <li>External End Semester Examination: 70 Marks</li>
                        </ul>
                    </div>
                </motion.div>

            </div>
        </section>
    );
}
