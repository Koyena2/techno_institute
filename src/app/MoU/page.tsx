import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal";

export default function MoUPage() {
    return (
         <>
            {/* ================= HERO BANNER ================= */}
            <section className="relative h-[55vh] w-full">
                <Image
                    src="/images/mou-banner.jpeg"
                    alt="Institutional Collaboration"
                    fill
                    priority
                    className="object-cover"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-black/55" />

                {/* Text */}
                <div className="absolute inset-0 flex items-center justify-center text-center px-6">
                    <div className="text-white max-w-4xl">
                        <h1 className="text-4xl md:text-5xl font-bold mb-4">
                            Memorandum of Understanding (MoU)
                        </h1>
                        <p className="text-lg md:text-xl text-gray-200">
                            Collaborations, Vision & Institutional Partnerships
                        </p>
                    </div>
                </div>
            </section>

             {/* ================= PAGE CONTENT ================= */}
            <section className="py-20">
            <div className="max-w-5xl mx-auto px-10">

                <ScrollReveal>
                    <h1 className="text-4xl font-bold text-blue-900 mb-6">
                        MoU, Collaborations & Institutional Vision
                    </h1>

                    <p className="text-gray-700 text-lg leading-relaxed mb-8">
                        Techno Engineering College Banipur (TECB) does not operate under a
                        single Memorandum of Understanding (MoU) defining its entire purpose.
                        Instead, the institution’s academic and operational framework is
                        guided by its Vision, Mission, and collaborative engagements with
                        industry, government organizations, academic institutions, and
                        alumni.
                    </p>
                </ScrollReveal>

                {/* ===== Vision ===== */}
                <ScrollReveal>
                    <div className="mb-10">
                        <h2 className="text-2xl font-semibold text-blue-800 mb-3">
                            Vision
                        </h2>
                        <p className="text-gray-700 leading-relaxed">
                            To emerge as a center of excellence by producing technically sound,
                            innovative, and ethically strong engineers who are adaptable,
                            industry-ready, and capable of leadership. The institution aims to
                            encourage higher education, research, entrepreneurship, and
                            societal contribution.
                        </p>
                    </div>
                </ScrollReveal>

                {/* ===== Mission ===== */}
                <ScrollReveal>
                    <div className="mb-10">
                        <h2 className="text-2xl font-semibold text-blue-800 mb-3">
                            Mission
                        </h2>
                        <ul className="list-disc pl-6 space-y-2 text-gray-700">
                            <li>
                                To develop graduates through a balanced and innovative
                                curriculum that meets industry and societal needs.
                            </li>
                            <li>
                                To promote research and development in collaboration with
                                industry, government organizations, academic institutions, and
                                alumni.
                            </li>
                            <li>
                                To foster entrepreneurial skills, leadership qualities, and
                                ethical values for self-reliance and nation-building.
                            </li>
                        </ul>
                    </div>
                </ScrollReveal>

                {/* ===== Affiliations ===== */}
                <ScrollReveal>
                    <div className="mb-10">
                        <h2 className="text-2xl font-semibold text-blue-800 mb-3">
                            Affiliation & Approvals
                        </h2>
                        <p className="text-gray-700 leading-relaxed">
                            Techno Engineering College Banipur is affiliated with{" "}
                            <strong>
                                Maulana Abul Kalam Azad University of Technology (MAKAUT)
                            </strong>{" "}
                            and is approved by the{" "}
                            <strong>All India Council for Technical Education (AICTE)</strong>.
                        </p>
                    </div>
                </ScrollReveal>

                {/* ===== E-learning ===== */}
                <ScrollReveal>
                    <div>
                        <h2 className="text-2xl font-semibold text-blue-800 mb-3">
                            E-Learning & Outreach
                        </h2>
                        <p className="text-gray-700 leading-relaxed">
                            The institution actively utilizes national e-learning and outreach
                            platforms such as <strong>SWAYAM</strong>,{" "}
                            <strong>NPTEL</strong>, and{" "}
                            <strong>IIRS–ISRO outreach programs</strong> to enhance academic
                            exposure, technical competence, and research-oriented learning.
                        </p>
                    </div>
                </ScrollReveal>

            </div>
        </section>

     </>
    );
}
