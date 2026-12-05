import jwt from "jsonwebtoken";




// Generate access token
export const generateAccessToken = (userId: string) => {
  return jwt.sign(
    { id: userId },
    process.env.ACCESS_SECRET!,
    { expiresIn: "15m" },
  );
};

// Generate refresh token
export const generateRefreshToken = (userId: string) => {
  return jwt.sign(
    { id: userId },
    process.env.REFRESH_SECRET!,
    { expiresIn: "7d" },
  );
};

// Verify refresh token
export const verifyRefreshToken = (refreshToken: string) => {
  try {
    const decoded = jwt.verify(
      refreshToken,
      process.env.REFRESH_SECRET!,
    );

    if (typeof decoded === "string" || typeof decoded.id !== "string") {
      return null;
    }

    return decoded;
  } catch {
    return null;
  }
};


// Verify access token
export const verifyAccessToken = (accessToken: string) => {
  try {
    const decoded = jwt.verify(
      accessToken,
      process.env.ACCESS_SECRET!,
    );

    if (typeof decoded === "string" || typeof decoded.id !== "string") {
      return null;
    }

    return decoded;
  } catch {
    return null;
  }
};