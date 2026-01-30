"use client";

export default function GoogleMap() {
    return (
        <section className="bg-white py-20">
            <div className="w-full px-6 md:px-16 lg:px-24 flex justify-center">
                <div className="w-full max-w-5xl rounded-xl shadow-lg overflow-hidden">
                    <iframe
                        src="https://www.google.com/maps?q=Techno%20Engineering%20College%20Banipur&output=embed"
                        className="w-full h-[400px] border-0"
                        loading="lazy"
                    />
                </div>
            </div>
        </section>
    );
}
