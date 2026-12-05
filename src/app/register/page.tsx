"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  UserRound,
} from "lucide-react";
import { AuthLayout } from "@/components/auth/auth-layout";
import { AuthTabs } from "@/components/auth/auth-tabs";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export default function RegisterPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [isLoading, setIsLoading] = useState(false);
const [error, setError] = useState("");

const { setAuth } = useAuth();
const router = useRouter();



const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
  
    if (!fullName.trim() || !email.trim() || !password) {
      setError("All fields are required");
      return;
    }
  
    if (password.length < 8) {
      setError("Password must be at least 8 characters");
      return;
    }
  
    setIsLoading(true);
  
    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: fullName,
          email,
          password,
        }),
      });
  
      const data = await response.json().catch(() => null);
  
      if (!response.ok) {
        toast.error(data?.message || "Registration failed");
        return;
      }
  
      setAuth({
        user: data.user,
        accessToken: data.accessToken,
      });
  
      toast.success(data?.message || "Registration successful");
      router.replace("/dashboard");
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <AuthLayout>
      <div className="flex flex-col">
        <h1 className="text-left text-[30px] sm:text-[36px] lg:text-[38px] xl:text-[42px] font-bold leading-[1.2] tracking-[-0.02em] text-[#101525]">
          Welcome to ABC
        </h1>
        <p className="mt-[6px] text-left text-[15px] sm:text-[17px] lg:text-[17px] xl:text-[19px] font-normal leading-[1.4] text-[#626A85]">
          Create your account to get started.
        </p>

        <div className="mt-5 lg:mt-5 xl:mt-[24px]">
          <AuthTabs />
        </div>

        <form onSubmit={handleSubmit} className="mt-5 lg:mt-5 xl:mt-[24px]">
          {/* Full Name field */}
          <div>
            <label
              htmlFor="register-name"
              className="inline-flex items-center gap-3 text-[15px] xl:text-[16px] font-semibold text-[#101525]"
            >
              <UserRound
                className="size-5 shrink-0 text-[#101525]"
                aria-hidden="true"
              />
              <span>Full Name</span>
            </label>
            <input
              id="register-name"
              name="name"
              type="text"
              autoComplete="name"
              value={fullName}
              onChange={(event) => setFullName(event.target.value)}
              placeholder="Enter your name"
              className="mt-2 w-full h-[46px] xl:h-[48px] rounded-[12px] border border-[#E2E2EB] bg-[#F6F4FA] px-4 xl:px-[20px] text-[15px] xl:text-[16px] text-[#101525] placeholder:text-[#747B94] shadow-none transition-colors focus:outline-none focus:border-[#6920ED] focus:ring-2 focus:ring-[#6920ED]/15"
            />
          </div>

          {/* Email field */}
          <div className="mt-4 xl:mt-[16px]">
            <label
              htmlFor="register-email"
              className="inline-flex items-center gap-3 text-[15px] xl:text-[16px] font-semibold text-[#101525]"
            >
              <Mail className="size-5 shrink-0 text-[#101525]" aria-hidden="true" />
              <span>Email Address</span>
            </label>
            <input
              id="register-email"
              name="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Enter your email"
              className="mt-2 w-full h-[46px] xl:h-[48px] rounded-[12px] border border-[#E2E2EB] bg-[#F6F4FA] px-4 xl:px-[20px] text-[15px] xl:text-[16px] text-[#101525] placeholder:text-[#747B94] shadow-none transition-colors focus:outline-none focus:border-[#6920ED] focus:ring-2 focus:ring-[#6920ED]/15"
            />
          </div>

          {/* Password field */}
          <div className="mt-4 xl:mt-[16px]">
            <label
              htmlFor="register-password"
              className="inline-flex items-center gap-3 text-[15px] xl:text-[16px] font-semibold text-[#101525]"
            >
              <LockKeyhole
                className="size-5 shrink-0 text-[#101525]"
                aria-hidden="true"
              />
              <span>Password</span>
            </label>

            <div className="relative mt-2">
              <input
                id="register-password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Enter your password"
                className="w-full h-[46px] xl:h-[48px] rounded-[12px] border border-[#E2E2EB] bg-[#F6F4FA] pl-4 xl:pl-[20px] pr-12 text-[15px] xl:text-[16px] text-[#101525] placeholder:text-[#747B94] shadow-none transition-colors focus:outline-none focus:border-[#6920ED] focus:ring-2 focus:ring-[#6920ED]/15"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                aria-pressed={showPassword}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 inline-flex items-center justify-center p-1 rounded-md text-[#747B94] hover:text-[#101525] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6920ED]"
              >
                {showPassword ? (
                  <Eye className="size-5" aria-hidden="true" />
                ) : (
                  <EyeOff className="size-5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {error && (
  <p role="alert" className="mt-4 text-sm text-red-600">
    {error}
  </p>
)}

          {/* Create an account button */}
          <div className="mt-6 xl:mt-[24px]">
            <Button
              type="submit"
              disabled={isLoading}
              className="w-full h-[48px] xl:h-[50px] rounded-[12px] border-0 bg-[linear-gradient(90deg,#6920ED_0%,#4809C5_100%)] hover:bg-[linear-gradient(90deg,#5E1AD9_0%,#3F07AF_100%)] px-6 text-[16px] xl:text-[18px] font-medium text-white shadow-none cursor-pointer focus-visible:ring-[#6920ED]/40"
            >
              {isLoading ? "Creating account..." : "Create an account"}
            </Button>
          </div>
        </form>

        {/* Bottom navigation */}
        <p className="mt-6 xl:mt-[28px] flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center text-[14px] xl:text-[15px] text-[#101525]">
          <span>Already have an account?</span>
          <Link
            href="/login"
            className="inline-flex items-center gap-1 font-semibold text-[#6200EE] hover:text-[#4809C5] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6920ED] focus-visible:rounded"
          >
            <span>Login</span>
            <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}
