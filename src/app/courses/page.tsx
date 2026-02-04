"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

type Course = {
    id: number;
    title: string;
    image: string;
    href: string;
};

export default function CoursesSection() {
    const [courses, setCourses] = useState<Course[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("/api/departments")
            .then((res) => res.json())
            .then((data) => {
                setCourses(data);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, []);

    return (
        <section className="py-24 overflow-hidden">
            {/* Title */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-center mb-14"
            >
                <h2 className="text-4xl md:text-5xl font-bold text-black">
                    Departments
                </h2>
                <p className="text-black/90 mt-3">
                    Techno Institute of Engineering and Management
                </p>
            </motion.div>

            {/* Courses Grid */}
            {loading ? (
                <p className="text-center text-lg text-gray-600">
                    Loading departments...
                </p>
            ) : (
                <div className="max-w-7xl mx-auto px-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {courses.map((course, index) => (
                        <motion.div
                            key={course.id}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.08 }}
                            whileHover={{ y: -12, scale: 1.03 }}
                            className="bg-white rounded-2xl shadow-xl overflow-hidden cursor-pointer group"
                        >
                            {/* Image */}
                            <div className="relative h-40 w-full overflow-hidden">
                                <Image
                                    src={course.image}
                                    alt={course.title}
                                    fill
                                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                            </div>

                            {/* Content */}
                            <div className="p-5 flex items-center justify-between">
                                <h3 className="text-sm font-semibold text-gray-900 leading-snug">
                                    {course.title}
                                </h3>

                                <Link
                                    href={course.href}
                                    className="text-xl font-bold text-red-600 group-hover:translate-x-1 transition"
                                >
                                    →
                                </Link>
                            </div>
                        </motion.div>
                    ))}
                </div>
            )}
        </section>
    );
}
