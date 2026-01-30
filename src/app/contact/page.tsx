export default function ContactPage() {
    return (
        <div className="px-10 py-8">
            {/* PAGE TITLE */}
            <section className="mb-10">
                <h1 className="text-4xl font-bold text-blue-900 mb-4">
                    Contact Us
                </h1>

                <p className="text-black max-w-4xl">
                    Get in touch with Techno Institute of Engineering & Management for admissions,
                    academics, placements, and other official inquiries.
                </p>
            </section>

            {/* ADDRESS CARDS */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-8">

                {/* CAMPUS ADDRESS */}
                <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
                    <h2 className="text-xl font-semibold text-blue-900 mb-3">
                        Campus Address
                    </h2>

                    <p className="text-gray-700 leading-relaxed">
                        Banipur College Road, Habra,<br />
                        North 24 Parganas – 743233,<br />
                        West Bengal
                    </p>

                    <p className="mt-4 text-gray-700">
                        <strong>Helpline:</strong> 9073108461, 9239939039
                    </p>

                    <a
                        href="#"
                        className="inline-block mt-4 text-blue-700 hover:underline"
                    >
                        Visit Official Website
                    </a>
                </div>

                {/* CORPORATE ADDRESS */}
                <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
                    <h2 className="text-xl font-semibold text-blue-900 mb-3">
                        Corporate Address
                    </h2>

                    <p className="text-gray-700 leading-relaxed">
                        EM 4/1, Sector-V,<br />
                        Salt Lake, Kolkata – 700091,<br />
                        West Bengal
                    </p>

                    <a
                        href="#"
                        className="inline-block mt-4 text-blue-700 hover:underline"
                    >
                        Watch Campus Video
                    </a>
                </div>

                {/* MAKAUT ADDRESS */}
                <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
                    <h2 className="text-xl font-semibold text-blue-900 mb-3">
                        MAKAUT Address
                    </h2>

                    <p className="text-gray-700 leading-relaxed">
                        NH-12 (Old NH-34),<br />
                        Simhat, Haringhata,<br />
                        Nadia – 741249,<br />
                        West Bengal
                    </p>

                    <a
                        href="#"
                        className="inline-block mt-4 text-blue-700 hover:underline"
                    >
                        Visit MAKAUT Website
                    </a>
                </div>
            </section>
        </div>
    );
}
