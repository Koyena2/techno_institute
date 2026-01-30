"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function AdmissionsPage() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        course: "",
        mobile: "",
    });

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const existingAdmissions = JSON.parse(
            localStorage.getItem("admissions") || "[]"
        );

        const updatedAdmissions = [...existingAdmissions, formData];
        localStorage.setItem("admissions", JSON.stringify(updatedAdmissions));

        setFormData({
            name: "",
            email: "",
            course: "",
            mobile: "",
        });

        alert("Application submitted successfully");
    };

    const enquiryOptions = [
        { title: "Undergraduate", subtitle: "Admissions", icon: "💡" },
        { title: "Post-Graduation", subtitle: "Admissions", icon: "🎓" },
        { title: "Research", subtitle: "Admissions", icon: "🧪" },
        { title: "International / NRI", subtitle: "Admissions", icon: "🌍" },
    ];

    return (
        <section className="py-24 px-4">
            <div className="max-w-6xl mx-auto">

                {/* ================= PAGE TITLE ================= */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-20"
                >
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">
                        Admission Enquiry
                    </h1>
                    <p className="text-gray-600">
                        Choose admission type and submit your enquiry
                    </p>
                </motion.div>

                {/* ================= ENQUIRY OPTIONS ================= */}
                <div className="relative max-w-4xl mx-auto mb-24">
                    {/* Divider Lines */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <div className="w-full h-px bg-gray-300" />
                        <div className="h-full w-px bg-gray-300 absolute" />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-16">
                        {enquiryOptions.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: index * 0.1 }}
                                whileHover={{ scale: 1.05 }}
                                className="bg-white text-center py-10 relative z-10 cursor-pointer"
                            >
                                <div className="text-4xl mb-4">{item.icon}</div>
                                <h3 className="text-lg font-medium">
                                    {item.title}
                                </h3>
                                <p className="text-red-600 font-semibold">
                                    {item.subtitle}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* ================= FORM SECTION ================= */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="max-w-xl mx-auto bg-[#5D4037] border border-[#4E342E] rounded-2xl p-10 shadow-xl"
                >
                    <h2 className="text-2xl font-semibold mb-6 text-center text-white">
                        Admission Form
                    </h2>

                    <form onSubmit={handleSubmit} className="space-y-6">

                        {/* STUDENT NAME */}
                        <div>
                            <label className="block font-medium mb-1 text-gray-200">
                                Student Name
                            </label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                className="w-full bg-white text-black border border-gray-300 px-4 py-2 rounded-md focus:ring-2 focus:ring-blue-600"
                            />
                        </div>

                        {/* EMAIL */}
                        <div>
                            <label className="block font-medium mb-1">
                                Email Address
                            </label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                className="w-full bg-white text-black border border-gray-300 px-4 py-2 rounded-md focus:ring-2 focus:ring-blue-400"
                            />
                        </div>

                        {/* COURSE */}
                        <div>
                            <label className="block font-medium mb-1">
                                Course Interested
                            </label>
                            <select
                                name="course"
                                value={formData.course}
                                onChange={handleChange}
                                required
                                className="w-full bg-white text-black border border-gray-300 px-4 py-2 rounded-md focus:ring-2 focus:ring-blue-400"
                            >
                                <option value="">Select a course</option>
                                <option>B.Tech CSE</option>
                                <option>B.Tech AI & ML</option>
                                <option>B.Tech ECE</option>
                                <option>B.Tech EEE</option>
                                <option>B.Tech ME</option>
                                <option>BBA</option>
                                <option>BCA</option>
                            </select>
                        </div>

                        {/* MOBILE */}
                        <div>
                            <label className="block font-medium mb-1">
                                Mobile Number
                            </label>
                            <input
                                type="tel"
                                name="mobile"
                                value={formData.mobile}
                                onChange={handleChange}
                                required
                                maxLength={10}
                                className="w-full bg-white text-black border border-gray-300 px-4 py-2 rounded-md focus:ring-2 focus:ring-blue-400"
                            />
                        </div>

                        {/* SUBMIT */}
                        <button
                            type="submit"
                            className="w-full bg-amber-500 text-black py-3 rounded-md font-semibold hover:bg-amber-400 transition"
                        >
                            Submit Application
                        </button>
                    </form>
                </motion.div>
            </div>
        </section>
    );
}
