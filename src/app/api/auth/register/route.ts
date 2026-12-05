import { generateAccessToken, generateRefreshToken } from "@/lib/token";
import { createUser, findUserByEmail } from "@/services/user.service";
import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { resolveMx } from "node:dns/promises";

export async function POST(req: Request) {
  try {
    const { name, email, password } = await req.json();

    //   validate the request body

    if (!name || !email || !password) {
      return NextResponse.json(
        { message: "All fields are required" },
        { status: 400 },
      );
    }

    // Validate input types
    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof password !== "string"
    ) {
      return NextResponse.json(
        {
          message: "Invalid input",
        },
        { status: 400 },
      );
    }

    //   normalize the email
    const normalizedEmail = email.toLowerCase().trim();

    // Validate name
    if (!name.trim()) {
      return NextResponse.json(
        { message: "Name is required" },
        { status: 400 },
      );
    }

    // Validate email
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      return NextResponse.json(
        { message: "Invalid email address" },
        { status: 400 },
      );
    }


    // domain validation 
    const domain = normalizedEmail.split("@")[1];

const records = await resolveMx(domain).catch(() => []);

if (!records.some((record) => record.exchange && record.exchange !== ".")) {
  return NextResponse.json(
    { message: "Invalid email domain" },
    { status: 400 }
  );
}

    // Validate password
    if (password.length < 8 || Buffer.byteLength(password) > 72) {
      return NextResponse.json(
        {
          message:
            "Password must be at least 8 characters and at most 72 bytes",
        },
        { status: 400 },
      );
    }

    // Check if user already exists
    const existingUser = await findUserByEmail(normalizedEmail);

    if (existingUser) {
      return NextResponse.json(
        { message: "User already exists" },
        { status: 409 },
      );
    }

    // Hash password
    const passwordHash = await bcrypt.hash(password, 12);

    // Create user
    const user = {
      id: randomUUID(),
      name: name.trim(),
      email: normalizedEmail,
      passwordHash,
      createdAt: new Date().toISOString(),
    };

    // Generate tokens
    const accessToken = generateAccessToken(user.id);
    const refreshToken = generateRefreshToken(user.id);

    // Prepare response
    const response = NextResponse.json(
      {
        message: "Registration successful",
        accessToken,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          createdAt: user.createdAt,
        },
      },
      { status: 201 },
    );

    // Store refresh token in cookie
    response.cookies.set("refreshToken", refreshToken, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60,
    });

    // Save user to json file
    await createUser(user);

    return response;
  } catch (error) {
    console.error("Registration error:", error);

    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 },
    );
  }
}
