import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal";

export default function AboutPage() {
    return (
        <>
            {/* ================= HERO ================= */}
            <section className="relative h-[55vh] w-full">
                <Image
                    src="/gallery/img_2.png"
                    alt="About TECB"
                    fill
                    priority
                    className="object-cover"
                />
                <div className="absolute inset-0 bg-black/55" />
                <div className="absolute inset-0 flex items-center justify-center text-center">
                    <h1 className="text-4xl md:text-5xl font-bold text-white">
                        About the Institute
                    </h1>
                </div>
            </section>

            {/* ================= ABOUT CONTENT ================= */}
            <section className="py-20">
                <div className="w-full px-6 md:px-16 lg:px-24 space-y-20">

                    {/* ABOUT INTRO */}
                    <ScrollReveal>
                        <div className="grid md:grid-cols-[1.1fr_0.9fr] gap-16 items-center">
                            <div>
                                <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-8">
                                    About Us
                                </h2>
                                <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-6">
                                    Techno Institute of Engineering & Management is committed to
                                    providing quality technical education with a strong emphasis
                                    on ethical values, innovation, and leadership. The institution
                                    aims to develop competent professionals who can contribute
                                    effectively to industry, society, and the nation.
                                </p>
                                <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
                                    With a learner-centric approach and industry-aligned
                                    curriculum, TECB continuously strives to nurture talent,
                                    creativity, and responsibility among students, preparing them
                                    for real-world challenges and lifelong success.
                                </p>

                                <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-6">
                                    With a learner-centric approach and industry-aligned curriculum, TECB
                                    continuously strives to nurture talent, creativity, and responsibility
                                    among students. Through hands-on laboratory work, internships,
                                    industry interaction programs, workshops, and technical seminars,
                                    students are prepared to face real-world challenges with confidence.
                                </p>

                                <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
                                    The institution strongly encourages innovation, research, and
                                    entrepreneurship while fostering leadership qualities and social
                                    responsibility. By promoting a culture of discipline, teamwork, and
                                    lifelong learning, Techno Institute of Engineering & Management
                                    endeavours to shape professionals who are not only technically
                                    proficient but also ethically grounded and socially conscious.
                                </p>
                            </div>

                            <div className="relative h-[420px] md:h-[520px] lg:h-[580px] rounded-xl overflow-hidden shadow-lg">
                                <Image
                                    src="/images/highlight1.jpeg"
                                    alt="Campus Life"
                                    fill
                                    className="object-cover object-top"
                                />
                            </div>
                        </div>
                    </ScrollReveal>

                    {/* ================= VISION & MISSION ================= */}
                    <ScrollReveal>
                        <div className="grid md:grid-cols-2 gap-16">

                            {/* VISION */}
                            <div className="bg-gray-50 p-8 rounded-xl shadow-md hover:shadow-lg transition">
                                <h3 className="text-3xl font-bold text-blue-800 mb-4">
                                    Vision
                                </h3>
                                <p className="text-gray-700 leading-relaxed">
                                    To emerge as a centre of excellence by producing technically
                                    sound and ethically strong engineers who are adaptive,
                                    innovative, and cooperative in nature, equipped with
                                    leadership qualities. The institution encourages students to
                                    pursue higher studies and become successful entrepreneurs,
                                    generating employment and contributing to society and the
                                    nation.
                                </p>
                            </div>

                            {/* MISSION */}
                            <div className="bg-gray-50 p-8 rounded-xl shadow-md hover:shadow-lg transition">
                                <h3 className="text-2xl font-semibold text-blue-800 mb-4">
                                    Mission
                                </h3>
                                <ul className="list-disc pl-6 space-y-3 text-gray-700">
                                    <li>
                                        To create an environment that fosters innovative ideas,
                                        entrepreneurship, human values, and leadership qualities.
                                    </li>
                                    <li>
                                        To impart knowledge and training in modern, creative ways
                                        aligned with industry needs and societal challenges.
                                    </li>
                                    <li>
                                        To collaborate with academic and scientific institutions
                                        globally to enhance academic quality and research culture.
                                    </li>
                                </ul>
                            </div>

                        </div>
                    </ScrollReveal>

                    {/* ================= WHY TECB ================= */}
                    <ScrollReveal>
                        <div className="bg-blue-50 p-10 rounded-xl text-center">
                            <h3 className="text-2xl font-semibold text-blue-900 mb-6">
                                Why Choose TECB?
                            </h3>
                            <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6 text-gray-700">
                                <div className="bg-white p-6 rounded-lg shadow">
                                    🎓 <p className="mt-2 font-medium">Quality Education</p>
                                </div>
                                <div className="bg-white p-6 rounded-lg shadow">
                                    🧠 <p className="mt-2 font-medium">Experienced Faculty</p>
                                </div>
                                <div className="bg-white p-6 rounded-lg shadow">
                                    🏭 <p className="mt-2 font-medium">Industry Exposure</p>
                                </div>
                                <div className="bg-white p-6 rounded-lg shadow">
                                    🚀 <p className="mt-2 font-medium">Career Growth</p>
                                </div>
                            </div>
                        </div>
                    </ScrollReveal>

                </div>
            </section>
        </>
    );
}
