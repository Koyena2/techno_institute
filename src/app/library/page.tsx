"use client";

import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal";

export default function LibraryPage() {
    return (
        <>
            {/* ================= HERO ================= */}
            <section className="relative h-[45vh] w-full">
                <Image
                    src="/images/mou-banner.jpeg"
                    alt="Library"
                    fill
                    priority
                    className="object-cover"
                />
                <div className="absolute inset-0 bg-black/55" />
                <div className="absolute inset-0 flex items-center justify-center text-center">
                    <h1 className="text-4xl md:text-5xl font-bold text-white">
                        Library & Digital Resources
                    </h1>
                </div>
            </section>

            {/* ================= CONTENT ================= */}
            <section className="py-20">
                <div className="w-full px-6 md:px-16 lg:px-24 space-y-20">

                    {/* ----------- PHYSICAL LIBRARY ----------- */}
                    <ScrollReveal>
                        <div className="grid md:grid-cols-2 gap-16 items-center">

                            {/* TEXT */}
                            <div>
                                <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-8">
                                    Central Library
                                </h2>

                                <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-6">
                                    Techno Engineering College Banipur provides a well-maintained
                                    central library with a covered area of <strong>4100 sq. ft.</strong>.
                                    The library houses a rich collection of national and international
                                    books and journals, students’ project reports, relevant case studies,
                                    dissertations, and conference proceedings.
                                </p>

                                <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
                                    The collection is replenished regularly to keep pace with
                                    academic advancements. Book Bank facilities are also extended
                                    to students to support their academic needs throughout the semester.
                                </p>
                            </div>

                            {/* IMAGE (PORTRAIT STYLE) */}
                            <div className="relative h-[520px] md:h-[600px] rounded-xl overflow-hidden shadow-lg">
                                <Image
                                    src="/gallery/img_10.png"
                                    alt="College Library"
                                    fill
                                    className="object-cover object-center"
                                />
                            </div>

                        </div>
                    </ScrollReveal>

                    {/* ----------- DIGITAL LIBRARY ----------- */}
                    <ScrollReveal>
                        <div className="bg-gray-50 p-10 rounded-xl shadow-md">

                            <h3 className="text-3xl font-bold text-blue-900 mb-6">
                                Digital Library
                            </h3>

                            <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-6">
                                Digital learning facilities are provided to students for hassle-free
                                access to study materials anytime and anywhere. The Digital Library
                                is fully integrated with the campus Wi-Fi infrastructure.
                            </p>

                            <ul className="list-disc pl-6 space-y-3 text-lg text-gray-700 mb-6">
                                <li>Books and CD services</li>
                                <li>Previous years’ question papers</li>
                                <li>GATE study materials</li>
                                <li>Web OPAC access for students</li>
                            </ul>

                            <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
                                The digital library comprises over <strong>16,000 e-books</strong> and
                                <strong> 4,000 journals</strong>, freely accessible to students
                                and faculty through the campus network.
                            </p>

                        </div>
                    </ScrollReveal>

                </div>
            </section>
        </>
    );
}
