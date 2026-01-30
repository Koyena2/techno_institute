"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const scholarships = [
    {
        title: "Swami Vivekananda Merit–Cum–Means Scholarship (SVMCM)",
        logo: "/images/icon.png",
        description:
            "A prestigious West Bengal Government scholarship for meritorious students from economically weaker backgrounds pursuing undergraduate technical education.",
        eligibility: [
            "Resident of West Bengal",
            "Minimum 60% marks in last qualifying examination",
            "Applicable for Undergraduate courses",
        ],
    },
    {
        title: "Student Credit Card Scheme",
        logo: "/images/img_1.png",
        description:
            "A government-backed education loan scheme to support students facing financial difficulties in pursuing higher education.",
        eligibility: [
            "Indian citizen",
            "Admitted to recognized institutions",
            "Loan coverage for tuition, books, hostel, and study materials",
        ],
    },
    {
        title: "Government & Trust Scholarships",
        logo: "/images/img_2.png",
        description:
            "Various Central Government, State Government, and Private Trust scholarships are supported at TECB based on merit, reservation category, and family income.",
        eligibility: [
            "Merit-based or category-based eligibility",
            "Income criteria as per scholarship norms",
            "Applicable to eligible undergraduate students",
        ],
    },
];

export default function ScholarshipPage() {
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
                        Scholarships
                    </h1>
                    <p className="mt-4 text-lg text-gray-600">
                        Financial assistance and support schemes available for students
                    </p>
                </motion.div>

                {/* ================= SCHOLARSHIP CARDS ================= */}
                <div className="space-y-12">
                    {scholarships.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className="bg-white rounded-2xl shadow-md hover:shadow-xl transition p-8 grid md:grid-cols-[120px_1fr] gap-8 items-start"
                        >
                            {/* LOGO */}
                            <div className="flex justify-center">
                                <div className="relative w-24 h-24 rounded-xl overflow-hidden bg-gray-100">
                                    <Image
                                        src={item.logo}
                                        alt={item.title}
                                        fill
                                        className="object-contain p-2"
                                    />
                                </div>
                            </div>

                            {/* CONTENT */}
                            <div>
                                <h2 className="text-2xl font-semibold text-blue-900 mb-3">
                                    {item.title}
                                </h2>

                                <p className="text-gray-700 text-lg leading-relaxed mb-4">
                                    {item.description}
                                </p>

                                <h3 className="font-semibold text-blue-800 mb-2">
                                    Eligibility Criteria:
                                </h3>

                                <ul className="list-disc ml-6 text-gray-700 space-y-1">
                                    {item.eligibility.map((point, i) => (
                                        <li key={i}>{point}</li>
                                    ))}
                                </ul>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* ================= GENERAL ELIGIBILITY ================= */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mt-20 bg-blue-50 rounded-2xl p-10"
                >
                    <h3 className="text-2xl font-semibold text-blue-900 mb-4">
                        General Eligibility for Scholarship Consideration
                    </h3>
                    <p className="text-lg text-gray-700 leading-relaxed">
                        Students seeking scholarship support generally must have completed
                        their 10+2 examination with a minimum of{" "}
                        <span className="font-semibold">60% aggregate marks</span>{" "}
                        (40% for reserved categories) in PCM subjects, subject to individual
                        scholarship norms.
                    </p>
                </motion.div>

            </div>
        </section>
    );
}
