import { verifyAccessToken } from "@/lib/token";
import { findUserById, deleteUserById } from "@/services/user.service";
import { NextResponse } from "next/server";

export async function DELETE(req: Request) {
  try {
    // Retrieve access token
    const authorization = req.headers.get("Authorization");

    if (!authorization?.startsWith("Bearer ")) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 },
      );
    }

    const accessToken = authorization.split(" ")[1];

    // Verify access token
    const decoded = verifyAccessToken(accessToken);

    if (!decoded) {
      return NextResponse.json(
        { message: "Invalid or expired access token" },
        { status: 401 },
      );
    }

    // Check if user exists
    const user = await findUserById(decoded.id);

    if (!user) {
      return NextResponse.json(
        { message: "User not found" },
        { status: 404 },
      );
    }

    // Delete user
    await deleteUserById(user.id);

    // Prepare response
    const response = NextResponse.json(
      { message: "Account deleted successfully" },
      { status: 200 },
    );

    // Clear refresh token cookie
    response.cookies.delete("refreshToken");

    return response;
  } catch (error) {
    console.error("Delete account error:", error);

    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 },
    );
  }
}