import { generateAccessToken, verifyRefreshToken } from "@/lib/token";
import { findUserById } from "@/services/user.service";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    // Get refresh token from cookie
    const refreshToken = req.cookies.get("refreshToken")?.value;

    if (!refreshToken) {
      return NextResponse.json(
        { message: "Refresh token is required" },
        { status: 401 },
      );
    }

    // Verify refresh token
    const decoded = verifyRefreshToken(refreshToken);

    if (!decoded) {
      const response = NextResponse.json(
        { message: "Invalid or expired refresh token" },
        { status: 401 },
      );

      response.cookies.delete("refreshToken");

      return response;
    }

    // Check if user still exists
    const user = await findUserById(decoded.id);

    if (!user) {
      const response = NextResponse.json(
        { message: "User no longer exists" },
        { status: 401 },
      );

      response.cookies.delete("refreshToken");

      return response;
    }

    // Generate new access token
    const newAccessToken = generateAccessToken(user.id);

    // Return response
    return NextResponse.json(
      {
        message: "Access token refreshed successfully",
        accessToken: newAccessToken,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          createdAt: user.createdAt,
        },
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Refresh token error:", error);

    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 },
    );
  }
}
