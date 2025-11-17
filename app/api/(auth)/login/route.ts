import connectDB from "@/db/dbConfig";
import User from "@/models/userModel";
import { NextRequest, NextResponse } from "next/server";
import { success } from "zod";

connectDB();

export async function POST(request: NextRequest) {
    try {
        const { email, password } = await request.json();

        const user = await User.findOne({ email });

        if (!user) {
            return NextResponse.json({
                error: "User not found. Please check your email and try again",
                success: false,
            }, { status: 400 })
        }
    }
}