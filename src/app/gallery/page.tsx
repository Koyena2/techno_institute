"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type GalleryItem = {
    id: number;
    title: string;
    type: "image" | "video";
    image?: string;
    thumbnail?: string;
    videoUrl?: string;
    category: string;
};

export default function GalleryPage() {
    const [gallery, setGallery] = useState<GalleryItem[]>([]);
    const [activeVideo, setActiveVideo] = useState<string | null>(null);

    useEffect(() => {
        fetch("/api/gallery")
            .then((res) => res.json())
            .then((data) => setGallery(data));
    }, []);

    return (
        <section className="py-20 bg-gradient-to-br from-sky-50 to-teal-50">
            <div className="px-6 md:px-16 lg:px-24">

                <h1 className="text-4xl md:text-5xl font-bold text-blue-900 mb-12 text-center">
                    Photo & Video Gallery
                </h1>

                <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                    {gallery.map((item) => (
                        <motion.div
                            key={item.id}
                            whileHover={{ scale: 1.05 }}
                            className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition cursor-pointer"
                            onClick={() => {
                                if (item.type === "video" && item.videoUrl) {
                                    setActiveVideo(item.videoUrl);
                                }
                            }}
                        >
                            <div className="relative h-56">
                                <Image
                                    src={
                                        item.type === "image"
                                            ? item.image!
                                            : item.thumbnail!
                                    }
                                    alt={item.title}
                                    fill
                                    className="object-cover"
                                />

                                {item.type === "video" && (
                                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                                        <span className="text-white text-4xl">▶</span>
                                    </div>
                                )}
                            </div>

                            <div className="p-4">
                                <h3 className="font-semibold text-gray-800">
                                    {item.title}
                                </h3>
                                <p className="text-sm text-blue-600">
                                    {item.category}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* ================= VIDEO MODAL ================= */}
            <AnimatePresence>
                {activeVideo && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center"
                        onClick={() => setActiveVideo(null)}
                    >
                        <div className="bg-black w-[90%] md:w-[70%] h-[60%]">
                            <iframe
                                src={activeVideo}
                                className="w-full h-full"
                                allowFullScreen
                            />
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
