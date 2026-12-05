"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { UserRound, UserRoundPlus } from "lucide-react";

/**
 * Segmented navigation control for switching between Login and Signup routes.
 */
export function AuthTabs() {
  const pathname = usePathname();
  const isLogin = pathname === "/login";
  const isRegister = pathname === "/register";

  return (
    <nav
      aria-label="Authentication options"
      className="grid grid-cols-2 w-full h-[46px] xl:h-[50px] rounded-[12px] border border-[#E2E2EB] bg-[#F3F2F7] p-[3px]"
    >
      <Link
        href="/login"
        aria-current={isLogin ? "page" : undefined}
        className={`inline-flex items-center justify-center gap-2 rounded-[9px] text-[14px] xl:text-[15px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6920ED] focus-visible:ring-offset-1 ${
          isLogin
            ? "bg-[#101525] text-white"
            : "bg-transparent text-[#101525] hover:bg-black/[0.04]"
        }`}
      >
        <UserRound className="size-[18px] xl:size-[19px] shrink-0" aria-hidden="true" />
        <span>Login</span>
      </Link>

      <Link
        href="/register"
        aria-current={isRegister ? "page" : undefined}
        className={`inline-flex items-center justify-center gap-2 rounded-[9px] text-[14px] xl:text-[15px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6920ED] focus-visible:ring-offset-1 ${
          isRegister
            ? "bg-[#101525] text-white"
            : "bg-transparent text-[#101525] hover:bg-black/[0.04]"
        }`}
      >
        <UserRoundPlus
          className="size-[18px] xl:size-[19px] shrink-0"
          aria-hidden="true"
        />
        <span>Signup</span>
      </Link>
    </nav>
  );
}
