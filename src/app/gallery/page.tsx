"use client";

import Image from "next/image";
import { useState } from "react";
import ScrollReveal from "@/components/ScrollReveal";

const images = [
    "/gallery/icon.png",
    "/gallery/img_1.png",
    "/gallery/img_2.png",
    "/gallery/img_3.png",
    "/gallery/img_4.png",
    "/gallery/img_5.png",
    "/gallery/img_6.png",
    "/gallery/img_7.png",
];

const videos = [
    {
        thumbnail: "/gallery/thumbnail.png",
        url: "https://www.youtube.com/embed/ZOTjNNcgG64",
    },
    {
        thumbnail: "/gallery/video2.jpg",
        url: "https://www.youtube.com/embed/13Qwnc1-JNo",
    },
];

export default function GalleryPage() {
    const [filter, setFilter] = useState<"all" | "photos" | "videos">("all");
    const [activeVideo, setActiveVideo] = useState<string | null>(null);

    return (
        <>
            {/* ================= HERO ================= */}
            <section className="relative h-[55vh] w-full">
                <Image
                    src="/images/mou-banner.jpeg"
                    alt="College Gallery"
                    fill
                    priority
                    className="object-cover"
                />
                <div className="absolute inset-0 bg-black/55" />
                <div className="absolute inset-0 flex items-center justify-center text-center">
                    <h1 className="text-4xl md:text-5xl font-bold text-white">
                        Photo & Video Gallery
                    </h1>
                </div>
            </section>

            {/* ================= CONTENT ================= */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-10">

                    {/* FILTER BUTTONS */}
                    <div className="flex gap-4 mb-12 justify-center">
                        {["all", "photos", "videos"].map((item) => (
                            <button
                                key={item}
                                onClick={() => setFilter(item as any)}
                                className={`px-6 py-2 rounded-full font-medium transition ${
                                    filter === item
                                        ? "bg-blue-600 text-white"
                                        : "bg-gray-100 hover:bg-gray-200"
                                }`}
                            >
                                {item.toUpperCase()}
                            </button>
                        ))}
                    </div>

                    {/* GALLERY GRID */}
                    <ScrollReveal>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">

                            {/* IMAGES */}
                            {(filter === "all" || filter === "photos") &&
                                images.map((src, i) => (
                                    <div
                                        key={i}
                                        className="relative h-64 rounded-xl overflow-hidden shadow-lg hover:scale-105 transition"
                                    >
                                        <Image
                                            src={src}
                                            alt="Gallery Image"
                                            fill
                                            className="object-cover"
                                        />
                                    </div>
                                ))}

                            {/* VIDEOS */}
                            {(filter === "all" || filter === "videos") &&
                                videos.map((video, i) => (
                                    <div
                                        key={i}
                                        onClick={() => setActiveVideo(video.url)}
                                        className="relative h-64 rounded-xl overflow-hidden shadow-lg cursor-pointer group"
                                    >
                                        <Image
                                            src={video.thumbnail}
                                            alt="Gallery Video"
                                            fill
                                            className="object-cover"
                                        />
                                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                                            <span className="text-white text-5xl">▶</span>
                                        </div>
                                    </div>
                                ))}
                        </div>
                    </ScrollReveal>
                </div>
            </section>

            {/* ================= VIDEO MODAL ================= */}
            {activeVideo && (
                <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center">

                    {/* Close Button */}
                    <button
                        onClick={() => setActiveVideo(null)}
                        className="absolute top-6 right-6 text-white text-4xl font-bold"
                    >
                        ×
                    </button>

                    {/* Video Container */}
                    <div
                        className="w-[90%] md:w-[70%] aspect-video bg-black rounded-lg overflow-hidden"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <iframe
                            src={activeVideo}
                            className="w-full h-full"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            allowFullScreen
                            referrerPolicy="strict-origin-when-cross-origin"
                        />
                    </div>
                </div>
            )}
        </>
    );
}
