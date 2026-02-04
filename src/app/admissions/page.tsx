"use client";

import { useState } from "react";
import { motion } from "framer-motion";

/* ================= TYPES ================= */
type EnquiryOption = {
    icon: string;
    title: string;
    subtitle: string;
};

/* ================= DATA ================= */
const enquiryOptions: EnquiryOption[] = [
    {
        icon: "🎓",
        title: "Admission Enquiry",
        subtitle: "Apply Now",
    },
    {
        icon: "📞",
        title: "Call Us",
        subtitle: "+91 98765 43210",
    },
    {
        icon: "📧",
        title: "Email Us",
        subtitle: "admission@tecb.edu.in",
    },
    {
        icon: "🏫",
        title: "Visit Campus",
        subtitle: "Habra, WB",
    },
];

export default function AdmissionsPage() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        course: "",
        mobile: "",
    });

    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setMessage("");

        try {
            const res = await fetch("/api/admissions", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });

            if (!res.ok) {
                throw new Error("Failed to submit application");
            }

            setMessage("✅ Application submitted successfully");

            setFormData({
                name: "",
                email: "",
                course: "",
                mobile: "",
            });
        } catch {
            setMessage("❌ Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex justify-center pt-24 px-4">
            <div className="w-full max-w-xl">

                {/* PAGE TITLE */}
                <section className="mb-8 text-center">
                    <h1 className="text-4xl font-bold text-blue-900 mb-2">
                        Admission Enquiry
                    </h1>
                    <p className="text-gray-700">
                        Fill in the details below to apply for admission
                    </p>
                </section>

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
                                className="bg-white text-center py-10 relative z-10 cursor-pointer rounded-xl shadow"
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

                {/* ================= FORM ================= */}
                <form
                    onSubmit={handleSubmit}
                    className="bg-[#4b2e1e] text-white rounded-xl p-8 shadow-xl space-y-6"
                >
                    {/* STUDENT NAME */}
                    <div>
                        <label className="block font-medium mb-1">
                            Student Name
                        </label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            placeholder="Enter full name"
                            className="w-full px-4 py-2 rounded-md text-black focus:outline-none focus:ring-2 focus:ring-yellow-400"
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
                            placeholder="example@gmail.com"
                            className="w-full px-4 py-2 rounded-md text-black focus:outline-none focus:ring-2 focus:ring-yellow-400"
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
                            className="w-full px-4 py-2 rounded-md text-black focus:outline-none focus:ring-2 focus:ring-yellow-400"
                        >
                            <option value="">Select a course</option>
                            <option value="B.Tech CSE">B.Tech CSE</option>
                            <option value="B.Tech AI & ML">B.Tech AI & ML</option>
                            <option value="B.Tech ECE">B.Tech ECE</option>
                            <option value="B.Tech EEE">B.Tech EEE</option>
                            <option value="B.Tech ME">B.Tech ME</option>
                            <option value="BCA">BCA</option>
                            <option value="BBA">BBA</option>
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
                            placeholder="10-digit mobile number"
                            className="w-full px-4 py-2 rounded-md text-black focus:outline-none focus:ring-2 focus:ring-yellow-400"
                        />
                    </div>

                    {/* SUBMIT */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-yellow-500 text-black py-3 rounded-md font-semibold hover:bg-yellow-400 transition disabled:opacity-60"
                    >
                        {loading ? "Submitting..." : "Submit Application"}
                    </button>

                    {/* MESSAGE */}
                    {message && (
                        <p className="text-center font-medium mt-4">
                            {message}
                        </p>
                    )}
                </form>
            </div>
        </div>
    );
}
