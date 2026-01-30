"use client";

import { useEffect, useState } from "react";

interface Student {
    name: string;
    email: string;
    course: string;
    mobile: string;
}

export default function DashboardPage() {
    const [students, setStudents] = useState<Student[]>([]);

    useEffect(() => {
        const loadAdmissions = () => {
            const data: Student[] = JSON.parse(
                localStorage.getItem("admissions") || "[]"
            );
            setStudents(data);
        };
        loadAdmissions();
    }, []);


    return (
        <div className="min-h-screen bg-gray-100 p-6">
            <h1 className="text-3xl font-bold text-blue-900 mb-6">
                Admin Dashboard
            </h1>

            {students.length === 0 ? (
                <p className="text-gray-600">No admissions yet.</p>
            ) : (
                <div className="overflow-x-auto bg-white rounded shadow">
                    <table className="min-w-full border">
                        <thead className="bg-blue-900 text-black">
                        <tr>
                            <th className="p-3 border">Name</th>
                            <th className="p-3 border">Email</th>
                            <th className="p-3 border">Course</th>
                            <th className="p-3 border">Mobile</th>
                        </tr>
                        </thead>
                        <tbody>
                        {students.map((s, i) => (
                            <tr key={i} className="text-center text-black">
                                <td className="p-3 border">{s.name}</td>
                                <td className="p-3 border">{s.email}</td>
                                <td className="p-3 border">{s.course}</td>
                                <td className="p-3 border">{s.mobile}</td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}