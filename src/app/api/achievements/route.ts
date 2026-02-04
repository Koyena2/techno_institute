import { NextResponse } from "next/server";

const achievements = [
    {
        id: 1,
        title: "Smart India Hackathon – National Recognition",
        year: "2024",
        description:
            "TECB students secured national recognition in SIH for innovative problem-solving.",
        image: "/gallery/img_8.png",
        category: "Academic",
    },
    {
        id: 2,
        title: "Excellent Placement Record",
        year: "2023",
        description:
            "Students placed in TCS, Wipro, Cognizant with packages up to ₹12 LPA.",
        image: "/gallery/img_4.png",
        category: "Placement",
    },
    {
        id: 3,
        title: "AI & Robotics Innovation Award",
        year: "2022",
        description:
            "Awarded for outstanding research and innovation in AI & Robotics.",
        image: "/gallery/img_10.png",
        category: "Research",
    },
    {
        id: 4,
        title: "ISRO Innovation Award",
        year: "2025",
        description:
           "Students get chances to participate in the ISRO compitions and awarded many prizes ",
        category: "Innovation",
    },
    {
        id: 5,
        title: "SWAYAM–NPTEL, MHRD, Govt. of India",
        year: "2021",
        description:
          "TECB has become one of the Local Chapters of SWAYAM–NPTEL, MHRD, Govt. of India.",
        category: "Improvement",
    }
];

export async function GET() {
    return NextResponse.json(achievements);
}
