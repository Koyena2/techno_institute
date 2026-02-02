import { NextResponse } from "next/server";

type Admission = {
    id: number;
    name: string;
    email: string;
    course: string;
    mobile: string;
    createdAt: string;
};

// ⚠ Temporary in-memory storage (later we’ll replace with DB)
const admissions: Admission[] = [];

/* ================= POST: Add Admission ================= */
export async function POST(req: Request) {
    const body = await req.json();

    const newAdmission: Admission = {
        id: Date.now(),
        name: body.name,
        email: body.email,
        course: body.course,
        mobile: body.mobile,
        createdAt: new Date().toISOString(),
    };

    admissions.push(newAdmission);

    return NextResponse.json(
        { message: "Admission submitted successfully" },
        { status: 201 }
    );
}

/* ================= GET: Fetch Admissions ================= */
export async function GET() {
    return NextResponse.json(admissions, { status: 200 });
}
