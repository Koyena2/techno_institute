"use client";

import { useState } from "react";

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
        } catch (error) {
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

                {/* FORM */}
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
