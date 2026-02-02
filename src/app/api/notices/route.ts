import {NextResponse} from "next/server";

export async function GET(){
    const notices = [
        {
            id : 1,
            title : "Holiday on Saraswati Puja",
            date : "23 January 2026",
            isNew: true,
        },
        {
            id : 2,
            title : "Holiday on Republic Day",
            date : "26 January 2026",
            isNew: true,
        },
        {
            id : 3,
            title : "End Semester Examination Schedule Released",
            date : "29 January 2026",
            isNew: true,
        },
        {
            id : 4,
            title : "Admission open for B.Tech 2026-27",
            date : "15 February 2026",
            isNew: true,
        },
        {
            id : 5,
            title : "Holiday on Doljatra",
            date : "20 March 2026",
            isNew: true,
        },
        {
            id : 6,
            title : "Annual Sport celebration",
            date : "29 March 2026 - 3 April 2026",
            isNew: true,
        },
        {
            id : 7,
            title : "Holiday on Shivratri",
            date : "30 April 2026",
            isNew: true,
        },
        {
            id : 8,
            title : "Holiday on Independence Day",
            date : "15 August 2026",
            isNew: true,
        }
    ];
    return NextResponse.json(notices);
}