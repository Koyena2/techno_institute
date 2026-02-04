import { NextResponse } from "next/server";

export async function GET() {
    const departments = [
        {
            id: 1,
            title: "Bachelor of Business Administration (BBA)",
            image: "/courses/img.png",
            href: "/courses/bba",
        },
        {
            id: 2,
            title: "Bachelor of Computer Applications (BCA)",
            image: "/courses/img_1.png",
            href: "/courses/bca",
        },
        {
            id: 3,
            title: "Electronics and Computer Science",
            image: "/courses/img_2.png",
            href: "/courses/ecs",
        },
        {
            id: 4,
            title: "CSE (Artificial Intelligence & Machine Learning)",
            image: "/courses/img_3.png",
            href: "/courses/cse-ai",
        },
        {
            id: 5,
            title: "Computer Science & Engineering",
            image: "/courses/img_4.png",
            href: "/courses/cse",
        },
        {
            id: 6,
            title: "Electronics & Communication Engineering",
            image: "/courses/img_5.png",
            href: "/courses/ece",
        },
        {
            id: 7,
            title: "Mechanical Engineering",
            image: "/courses/img_6.png",
            href: "/courses/me",
        },
    ];

    return NextResponse.json(departments);
}
