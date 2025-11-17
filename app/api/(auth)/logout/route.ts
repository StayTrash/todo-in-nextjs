import { NextResponse } from "next/server";

export async function POST() {
  try {
    const response = NextResponse.json({
      message: "logout successfully",
      success: true,
    }, {status: 200 });
    
    // Delete the cookie by setting it with expired date
    response.cookies.set("token", "", {
      httpOnly: true,
      expires: new Date(0),
      path: "/",
    });
    
    return response;
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "An error occurred during logout";
    return NextResponse.json(
      {
        error: message,
        success: false,
      },
      { status: 500 }
    );
  }
}
