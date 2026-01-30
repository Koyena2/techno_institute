"use client";

import { motion } from "framer-motion";

export default function PublicDisclosurePage() {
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
                        Public Disclosure & Compliance
                    </h1>
                    <p className="mt-4 text-lg text-gray-600">
                        Transparency, regulatory compliance, and institutional accountability
                    </p>
                </motion.div>

                {/* ================= CONTENT BLOCKS ================= */}
                <div className="space-y-10">

                    {/* AICTE Approval */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="bg-gray-50 p-8 rounded-2xl shadow-md"
                    >
                        <h2 className="text-2xl font-semibold text-blue-900 mb-3">
                            AICTE Approval
                        </h2>
                        <p className="text-lg text-gray-700 leading-relaxed">
                            Techno Institute of Engineering & Management, Banipur is a
                            recognized technical institution approved by the
                            <span className="font-semibold">
                {" "}All India Council for Technical Education (AICTE)
              </span>,
                            Government of India, ensuring compliance with national academic
                            and infrastructure standards.
                        </p>
                    </motion.div>

                    {/* Information Availability */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="bg-white border border-gray-200 p-8 rounded-2xl shadow-sm"
                    >
                        <h2 className="text-2xl font-semibold text-blue-900 mb-3">
                            Information Availability
                        </h2>
                        <p className="text-lg text-gray-700 leading-relaxed mb-4">
                            Key institutional information such as fee structure, placement
                            statistics, and faculty details are publicly disclosed through
                            reputed educational platforms and official sources.
                        </p>

                        <ul className="list-disc ml-6 text-lg text-gray-700 space-y-2">
                            <li>Approximate tuition fee: ₹36,000 per semester</li>
                            <li>Placement records and recruiter details</li>
                            <li>Faculty qualifications and academic credentials</li>
                            <li>Infrastructure and laboratory facilities</li>
                        </ul>
                    </motion.div>

                    {/* Mandatory Disclosure */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="bg-gray-50 p-8 rounded-2xl shadow-md"
                    >
                        <h2 className="text-2xl font-semibold text-blue-900 mb-3">
                            Mandatory Disclosure
                        </h2>
                        <p className="text-lg text-gray-700 leading-relaxed">
                            As part of the Techno India Group, the institution strictly adheres
                            to mandatory disclosure norms prescribed by regulatory bodies.
                            Academic details, infrastructure information, faculty data, and
                            financial transparency reports are maintained and updated as per
                            guidelines.
                        </p>
                    </motion.div>

                    {/* Placements & Facilities */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="bg-white border border-gray-200 p-8 rounded-2xl shadow-sm"
                    >
                        <h2 className="text-2xl font-semibold text-blue-900 mb-3">
                            Placements & Facilities
                        </h2>
                        <p className="text-lg text-gray-700 leading-relaxed mb-4">
                            Placement reports indicate strong recruitment performance,
                            especially in departments such as Computer Science & Engineering
                            (CSE), Artificial Intelligence & Machine Learning (AIML), and
                            Electronics & Communication Engineering (ECE).
                        </p>

                        <ul className="list-disc ml-6 text-lg text-gray-700 space-y-2">
                            <li>Recruiters include TCS, Wipro, Capgemini, Cognizant, and others</li>
                            <li>Industry-oriented laboratories and smart classrooms</li>
                            <li>Training & placement support programs</li>
                        </ul>
                    </motion.div>

                    {/* E-Learning */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="bg-blue-50 p-8 rounded-2xl shadow-md"
                    >
                        <h2 className="text-2xl font-semibold text-blue-900 mb-3">
                            E-Learning & Outreach Programs
                        </h2>
                        <p className="text-lg text-gray-700 leading-relaxed">
                            The institute actively integrates national digital learning
                            initiatives such as <span className="font-semibold">NPTEL</span>{" "}
                            courses and <span className="font-semibold">IIRS–ISRO</span>{" "}
                            outreach programs to enhance student learning beyond traditional
                            classroom education.
                        </p>
                    </motion.div>

                    {/* Final Note */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-center bg-gray-100 p-8 rounded-2xl"
                    >
                        <p className="text-lg text-gray-700 leading-relaxed">
                            For the most up-to-date and official information, stakeholders are
                            advised to refer to the{" "}
                            <span className="font-semibold">
                Techno India University website
              </span>{" "}
                            and the official notice board of the Banipur campus.
                        </p>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
