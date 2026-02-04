import { NextResponse } from "next/server";

export async function GET() {
    const bulletinNotices = [
        {
            id: 1,
            text: "5 Days FDP on Computational Tools (18–22 Nov, 2024)",
        },
        {
            id: 2,
            text: "MAKAUT Documents Released",
        },
        {
            id: 3,
            text: "Smart India Hackathon (SIH) 2024",
        },
        {
            id: 4,
            text: "Lateral Entry Admission Open (AY 2023–24)",
        },
        {
            id: 5,
            text: "TECB stands with cyclone YASH affected people",
        },
        {
            id: 6,
            text: "SIH 2020: TECB team won national recognition",
        },
    ];

    return NextResponse.json(bulletinNotices);
}
