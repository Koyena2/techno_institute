import Image from "next/image";

export default function ImageShowcase() {
    return (
        <section className="bg-[#f4f7fb] py-20">
            <div className="max-w-7xl mx-auto px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10 place-items-center">

                    <div className="relative w-full h-[420px] rounded-3xl overflow-hidden shadow-xl">
                        <Image
                            src="/gallery/img_1.png"
                            alt="Campus Building"
                            fill
                            className="object-cover"
                        />
                    </div>

                    <div className="relative w-full h-[520px] rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                        <Image
                            src="/gallery/img_2.png"
                            alt="Students Group"
                            fill
                            className="object-cover"
                        />
                    </div>

                    <div className="relative w-full h-[420px] rounded-3xl overflow-hidden shadow-xl">
                        <Image
                            src="/gallery/img_3.png"
                            alt="Classroom"
                            fill
                            className="object-cover"
                        />
                    </div>

                </div>
            </div>
        </section>
    );
}
