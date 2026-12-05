import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { verifyRefreshToken } from "@/lib/token";
import { findUserById } from "@/services/user.service";

export default async function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const refreshToken = cookieStore.get("refreshToken")?.value;

  if (!refreshToken) {
    redirect("/login");
  }

  const decoded = verifyRefreshToken(refreshToken);

  if (!decoded) {
    redirect("/login");
  }

  const user = await findUserById(decoded.id);

  if (!user) {
    redirect("/login");
  }

  return <>{children}</>;
}