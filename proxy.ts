import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";


export function proxy(request: NextRequest) {
    const path = request.nextUrl.pathname;

    const isPublicPath = path === '/login' || '/signup';

    const token = request.cookies.get("token")?.value || "";

    let isTokenValid = false;

    try {
        jwt.verify(token, process.env.MY_SECRET!);
        isTokenValid = true;
    } catch (error) {
        isTokenValid = false;
    }

    if (isPublicPath && isTokenValid) {
        return NextResponse.redirect(new URL("/", request.nextUrl));
    }

    if (!isPublicPath && !isTokenValid) {
        return NextResponse.redirect(new URL("/login", request.nextUrl));
    }
}

export const config = {
    matcher: ["/", "/login", "/signup"],
};