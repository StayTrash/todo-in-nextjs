import connectDB from "@/db/dbConfig";
import { generateToken } from "@/lib/auth";
import User from "@/models/userModel";
import bcrypt from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";

connectDB();

export async function POST(request: NextRequest) {
    try {
        const { username, email, password } = await request.json();

        const existingUser = await User.findOne({
            $or: [{ email }, { username }],
        });

        if (existingUser) {
            console.log(existingUser);
            return NextResponse.json(
                {
                    error: "User already exists"
                },
                {
                    status: 400
                }
            );
        }

        const salt = await bcrypt.genSalt(10);
        const hashPassowrd = await bcrypt.hash(password, salt);

        const user = await User.create({ username, email, password: hashPassowrd });

        const token = generateToken(user._id.toString());

        const response = NextResponse.json({
            message: "User created successfully",
            success: true,
            data: {
                user: {
                    id: user._id,
                    username: user.username,
                    email: user.email,
                },
                token,
            }
        });

        response.cookies.set("token", token, { httpOnly: true });

        return response;

        // return NextResponse.json({
        //     message: "User created successfully",
        //     success: true,
        //     data: {
        //         user: {
        //             id: user._id,
        //             username: user.username,
        //             email: user.email,
        //         },
        //         token,
        //     }
        // })
    } catch (error: any) {
        return NextResponse.json({
            error: error.message
        }, { status: 500 });
    }
}