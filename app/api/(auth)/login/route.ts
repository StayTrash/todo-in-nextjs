import connectDB from "@/db/dbConfig";
import { generateToken } from "@/lib/auth";
import User from "@/models/userModel";
import bcrypt from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";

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

        const isPasswordValid = await bcrypt.compare(password, user.password!);

        if (!isPasswordValid) {
            return NextResponse.json({error: "Invalid credentials"}, { status: 401 });
        }

        const token = generateToken(user._id.toString());

        const response = NextResponse.json({
            message: "Login successfull",
            success: true,
            data : {
                user: {
                    userID: user._id,
                    username: user.username,
                    email: user.email,
                },
                token
            }
        });

        response.cookies.set("token", token, { httpOnly: true });

        return response;
    } catch (error: any) {
        return NextResponse.json({
            error: error.message || "An error occurred during login. Please try again later.",
        }, { status: 500 });
    } 
}