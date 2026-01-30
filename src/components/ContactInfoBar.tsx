"use client";

export default function ContactInfoBar() {
    return (
        <section className="bg-white border-t border-gray-200">
            <div className="max-w-7xl mx-auto px-10 py-10 grid grid-cols-1 md:grid-cols-4 gap-8 text-center">

                {/* Campus Address */}
                <div>
                    <div className="w-16 h-16 mx-auto -mt-12 mb-4 flex items-center justify-center rounded-full bg-white shadow-lg text-blue-600 text-2xl">
                        📍</div>
                    <h4 className="font-semibold text-lg mb-2">Campus Address</h4>
                    <p className="text-base text-gray-600 leading-relaxed">
                        Banipur College Road, Habra, North 24 Parganas-743233, West Bengal
                    </p>
                </div>

                {/* Phone / Fax */}
                <div>
                    <div className="w-16 h-16 mx-auto -mt-12 mb-4 flex items-center justify-center rounded-full bg-white shadow-lg text-green-600 text-2xl">📞</div>
                    <h4 className="font-semibold text-lg mb-2">Phone / Fax</h4>
                    <p className="text-base text-gray-600 leading-relaxed">
                        Admission: 9073108461, 9239939039 <br />
                        Office Tel: 03216-238-138
                    </p>
                </div>

                {/* Email */}
                <div>
                    <div className="w-16 h-16 mx-auto -mt-12 mb-4 flex items-center justify-center rounded-full bg-white shadow-lg text-red-600 text-2xl"> ✉️</div>
                    <h4 className="font-semibold mb-2">Email</h4>
                    <p className="text-sm text-gray-600">
                        admission@tecb.edu.in <br />
                        technoindiabanipur@gmail.com
                    </p>
                </div>

                {/* Office Hours */}
                <div>
                    <div className="w-16 h-16 mx-auto -mt-12 mb-4 flex items-center justify-center rounded-full bg-white shadow-lg text-yellow-600 text-2xl">🏢</div>
                    <h4 className="font-semibold mb-2">Office Hours</h4>
                    <p className="text-sm text-gray-600">
                        Tuesday to Saturday <br />
                        10:00 – 18:00
                    </p>
                </div>

            </div>
        </section>
    );
}
