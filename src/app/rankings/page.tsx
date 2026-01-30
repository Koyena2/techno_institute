import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal";

export default function RankingsPage() {
    return (
        <>
            {/* ================= HERO BANNER ================= */}
            <section className="relative h-[55vh] w-full">
                <Image
                    src="/images/mou-banner.jpeg"
                    alt="Institution Rankings and Recognition"
                    fill
                    priority
                    className="object-cover"
                />

                <div className="absolute inset-0 bg-black/55" />

                <div className="absolute inset-0 flex items-center justify-center text-center px-6">
                    <div className="text-white max-w-4xl">
                        <h1 className="text-4xl md:text-5xl font-bold mb-4">
                            Rankings & Institutional Overview
                        </h1>
                        <p className="text-lg md:text-xl text-gray-200">
                            Academic Performance, Reviews & Admission Insights
                        </p>
                    </div>
                </div>
            </section>

            {/* ================= PAGE CONTENT ================= */}
            <section className="py-20">
                <div className="max-w-6xl mx-auto px-10 space-y-14">

                    {/* Overview */}
                    <ScrollReveal>
                        <p className="text-gray-700 text-lg leading-relaxed">
                            Techno Engineering College, Banipur (TECB), located in West Bengal,
                            is generally regarded as an average to above-average private
                            engineering institution. It is affiliated with{" "}
                            <strong>
                                Maulana Abul Kalam Azad University of Technology (MAKAUT)
                            </strong>{" "}
                            and approved by the{" "}
                            <strong>All India Council for Technical Education (AICTE)</strong>.
                        </p>
                    </ScrollReveal>

                    {/* Ranking Summary */}
                    <ScrollReveal>
                        <div>
                            <h2 className="text-2xl font-semibold text-blue-800 mb-4">
                                Ranking Summary
                            </h2>
                            <ul className="list-disc pl-6 text-gray-700 space-y-2">
                                <li>
                                    <strong>NIRF Ranking:</strong> Currently unranked, as the
                                    institution has not participated in recent NIRF ranking
                                    cycles.
                                </li>
                                <li>
                                    <strong>Regional Popularity:</strong> Recognized as a notable
                                    educational hub in the North 24 Parganas district.
                                </li>
                            </ul>
                        </div>
                    </ScrollReveal>

                    {/* Review Ratings */}
                    <ScrollReveal>
                        <div>
                            <h2 className="text-2xl font-semibold text-blue-800 mb-4">
                                Review Ratings (2026)
                            </h2>

                            <div className="overflow-x-auto">
                                <table className="w-full border border-gray-200 text-left">
                                    <thead className="bg-gray-100">
                                    <tr>
                                        <th className="p-3 border">Metric</th>
                                        <th className="p-3 border">Rating (out of 5)</th>
                                    </tr>
                                    </thead>
                                    <tbody className="text-gray-700">
                                    <tr>
                                        <td className="p-3 border">Overall Score</td>
                                        <td className="p-3 border">3.7 – 4.1</td>
                                    </tr>
                                    <tr>
                                        <td className="p-3 border">Academics</td>
                                        <td className="p-3 border">3.5 – 4.2</td>
                                    </tr>
                                    <tr>
                                        <td className="p-3 border">Placements</td>
                                        <td className="p-3 border">3.5 – 3.8</td>
                                    </tr>
                                    <tr>
                                        <td className="p-3 border">Infrastructure</td>
                                        <td className="p-3 border">2.5 – 3.9</td>
                                    </tr>
                                    <tr>
                                        <td className="p-3 border">Campus Life</td>
                                        <td className="p-3 border">3.5 – 4.3</td>
                                    </tr>
                                    <tr>
                                        <td className="p-3 border">Value for Money</td>
                                        <td className="p-3 border">2.0 – 4.1</td>
                                    </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </ScrollReveal>

                    {/* Student Feedback */}
                    <ScrollReveal>
                        <div>
                            <h2 className="text-2xl font-semibold text-blue-800 mb-4">
                                Student Feedback Highlights
                            </h2>
                            <ul className="list-disc pl-6 text-gray-700 space-y-2">
                                <li>
                                    <strong>Placements:</strong> Placement rates range between 40%
                                    and 80% depending on department. Average packages lie between
                                    ₹3.5 LPA – ₹5 LPA, with highest packages reported up to ₹12–17
                                    LPA. Recruiters include TCS, Wipro, Capgemini, and Cognizant.
                                </li>
                                <li>
                                    <strong>Faculty:</strong> Widely regarded as supportive,
                                    well-qualified, and student-friendly, though experience
                                    levels vary across departments.
                                </li>
                                <li>
                                    <strong>Infrastructure:</strong> Mixed reviews; recent
                                    upgrades include smart classrooms and AC facilities, but
                                    campus size and Wi-Fi remain areas of concern.
                                </li>
                                <li>
                                    <strong>Hostel & Campus Life:</strong> Hostels receive average
                                    ratings. Campus environment is calm and green; food quality
                                    reviews are mixed.
                                </li>
                                <li>
                                    <strong>Fee Structure:</strong> Total B.Tech fees range
                                    between ₹3–3.5 Lakh, considered affordable compared to similar
                                    private institutions.
                                </li>
                            </ul>
                        </div>
                    </ScrollReveal>

                    {/* Admission Info */}
                    <ScrollReveal>
                        <div>
                            <h2 className="text-2xl font-semibold text-blue-800 mb-4">
                                Admission Information
                            </h2>
                            <p className="text-gray-700 leading-relaxed">
                                Admissions are primarily based on entrance examination scores.
                                For the 2026 academic session, candidates may apply through{" "}
                                <strong>WBJEE</strong> or <strong>JEE Main</strong>, subject to
                                eligibility and seat availability.
                            </p>
                        </div>
                    </ScrollReveal>

                </div>
            </section>
        </>
    );
}
