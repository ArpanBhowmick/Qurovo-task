"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  AlertTriangle,
  Calendar,
  Hash,
  LogOut,
  Mail,
  Trash2,
  UserRound,
  X,
} from "lucide-react";

import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

export default function DashboardPage() {
  const router = useRouter();
  const { auth, setAuth, isLoading } = useAuth();

  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  // Handle logout
  const handleLogout = async () => {
    setIsLoggingOut(true);

    try {
      const response = await fetch("/api/auth/logout", {
        method: "POST",
      });

      const data = await response.json();

      if (!response.ok) {
        toast.error(data.message || "Logout failed");
        return;
      }

      setAuth(null);
      toast.success("Logged out successfully");
      router.replace("/login");
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsLoggingOut(false);
    }
  };

  // Handle account deletion
  const handleDeleteAccount = async () => {
    if (!auth) return;

    setIsDeleting(true);

    try {
      const response = await fetch("/api/auth/delete-account", {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${auth.accessToken}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        toast.error(data.message || "Failed to delete account");
        return;
      }

      setAuth(null);
      toast.success("Account deleted successfully");
      router.replace("/login");
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsDeleting(false);
    }
  };

  // Authentication loading state
  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        Loading...
      </div>
    );
  }

  if (!auth) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Button onClick={() => router.replace("/login")}>
          Return to Login
        </Button>
      </div>
    );
  }

  const { user } = auth;
  const isPending = isLoggingOut || isDeleting;

  // Generate user initials
  const initials = user.name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  // Format account creation date
  const formattedDate = new Date(user.createdAt).toLocaleDateString(
    "en-US",
    {
      year: "numeric",
      month: "long",
      day: "numeric",
    },
  );

  // Profile information
  const profileDetails = [
    { label: "Full Name", value: user.name, icon: UserRound },
    { label: "Email Address", value: user.email, icon: Mail },
    { label: "User ID", value: user.id, icon: Hash },
    {
      label: "Account Creation Date",
      value: formattedDate,
      icon: Calendar,
    },
  ];

  return (
    <div className="min-h-screen bg-[#F6F4FA] text-[#101525] font-(family-name:--font-geist-sans)">
      {/* Dashboard header */}
      <header className="border-b border-white/10 bg-[#101525] text-white">
        <div className="mx-auto flex h-16 max-w-[1000px] items-center justify-between px-4 sm:h-[72px] sm:px-6 lg:px-8">
          <span className="text-[22px] font-bold tracking-tight sm:text-2xl">
            ABC
          </span>

          <Button
            onClick={handleLogout}
            disabled={isPending}
            className="h-10 rounded-[10px] border border-white/15 bg-white/10 px-4 text-white shadow-none hover:bg-white/15"
          >
            <LogOut className="size-4" />
            {isLoggingOut ? "Logging out..." : "Logout"}
          </Button>
        </div>
      </header>

      <main className="mx-auto max-w-[1000px] px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
        {/* Welcome section */}
        <h1 className="text-[28px] font-bold leading-[1.2] tracking-tight sm:text-[34px]">
          Welcome, {user.name}!
        </h1>

        <p className="mt-1.5 text-[15px] text-[#626A85] sm:text-[17px]">
          Manage your profile and account settings.
        </p>

        {/* Profile card */}
        <section className="mt-7 overflow-hidden rounded-[20px] border border-[#E2E2EB] bg-white shadow-[0_4px_20px_-6px_rgba(16,21,37,0.06)] sm:mt-8">
          {/* Profile header */}
          <div className="flex flex-col gap-4 border-b border-[#E2E2EB] p-6 sm:flex-row sm:items-center sm:gap-5 sm:p-8">
            <div className="flex size-14 shrink-0 items-center justify-center rounded-full bg-[#101525] text-lg font-semibold text-white ring-4 ring-[#F6F4FA] sm:size-16 sm:text-xl">
              {initials}
            </div>

            <div className="min-w-0">
              <h2 className="text-xl font-bold sm:text-[22px]">
                {user.name}
              </h2>

              <p className="mt-1 break-all text-sm text-[#626A85] sm:text-[15px]">
                {user.email}
              </p>
            </div>
          </div>

          {/* Profile information */}
          <div className="p-6 sm:p-8">
            <h2 className="font-semibold sm:text-[17px]">
              Profile Information
            </h2>

            <dl className="mt-5 grid gap-4 sm:gap-5 md:grid-cols-2">
              {profileDetails.map(({ label, value, icon: Icon }) => (
                <div
                  key={label}
                  className="rounded-xl border border-[#E2E2EB] bg-[#F6F4FA]/70 px-4 py-3.5"
                >
                  <dt className="flex items-center gap-2 text-[13px] font-medium text-[#626A85]">
                    <Icon className="size-4 shrink-0 text-[#6920ED]" />
                    {label}
                  </dt>

                  <dd
                    className={`mt-1.5 break-all font-semibold ${
                      label === "User ID"
                        ? "font-(family-name:--font-geist-mono) text-sm"
                        : "text-[15px]"
                    }`}
                  >
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Account management */}
        <section className="mt-6 rounded-[20px] border border-[#E2E2EB] bg-white p-6 shadow-[0_4px_20px_-6px_rgba(16,21,37,0.06)] sm:p-8">
          <h2 className="font-semibold sm:text-[17px]">
            Account Management
          </h2>

          <div className="mt-5 flex flex-col gap-4 rounded-[14px] border border-[#E2E2EB] bg-[#F6F4FA]/60 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-[15px] font-semibold sm:text-base">
                Delete Account
              </h3>

              <p className="mt-1 max-w-[580px] text-sm leading-relaxed text-[#626A85]">
                Permanently delete your account and associated data.
                This action cannot be undone.
              </p>
            </div>

            {/* Delete account confirmation */}
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button
                  disabled={isPending}
                  className="h-11 shrink-0 rounded-xl bg-[#DC2626] px-5 text-white shadow-none hover:bg-[#B91C1C]"
                >
                  <Trash2 className="size-4" />
                  Delete Account
                </Button>
              </AlertDialogTrigger>

              <AlertDialogContent className="w-[calc(100%-2rem)] max-w-[440px] gap-0 rounded-[20px] border-[#E2E2EB] bg-white p-6 text-[#101525] sm:max-w-[440px]">
                <div className="flex items-start justify-between">
                  <div className="flex size-11 items-center justify-center rounded-full bg-[#DC2626]/10 text-[#DC2626]">
                    <AlertTriangle className="size-5" />
                  </div>

                  <AlertDialogCancel asChild>
                    <button
                      type="button"
                      aria-label="Close dialog"
                      disabled={isDeleting}
                      className="flex size-8 items-center justify-center rounded-lg text-[#626A85] hover:bg-[#F6F4FA]"
                    >
                      <X className="size-4" />
                    </button>
                  </AlertDialogCancel>
                </div>

                <AlertDialogTitle className="mt-4 text-xl font-bold">
                  Delete your account?
                </AlertDialogTitle>

                <AlertDialogDescription className="mt-2 text-sm leading-relaxed text-[#626A85] sm:text-[15px]">
                  Are you sure you want to permanently delete your
                  account? This action cannot be undone.
                </AlertDialogDescription>

                <AlertDialogFooter className="mt-6 gap-3">
                  <AlertDialogCancel
                    disabled={isDeleting}
                    className="h-11 rounded-xl border-[#E2E2EB] bg-white px-5 text-[#101525] shadow-none hover:bg-[#F6F4FA]"
                  >
                    Cancel
                  </AlertDialogCancel>

                  <Button
                    onClick={handleDeleteAccount}
                    disabled={isPending}
                    className="h-11 rounded-xl bg-[#DC2626] px-5 text-white shadow-none hover:bg-[#B91C1C]"
                  >
                    <Trash2 className="size-4" />
                    {isDeleting ? "Deleting..." : "Delete Account"}
                  </Button>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </section>
      </main>
    </div>
  );
}