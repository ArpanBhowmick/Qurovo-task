"use client";

import { useEffect, useRef, useState } from "react";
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
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";


export default function DashboardPage() {

  const { auth } = useAuth();

  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const deleteTriggerRef = useRef<HTMLButtonElement>(null);
  const cancelButtonRef = useRef<HTMLButtonElement>(null);

  

  const closeDeleteDialog = () => {
    setIsDeleteDialogOpen(false);
    deleteTriggerRef.current?.focus();
  };

  useEffect(() => {
    if (!isDeleteDialogOpen) {
      return;
    }

    cancelButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsDeleteDialogOpen(false);
        deleteTriggerRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isDeleteDialogOpen]);

  if (!auth) {
    return null;
  }
  
  const { user } = auth;
  
  const initials = user.name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.charAt(0))
    .join("")
    .toUpperCase();
  
  const formattedDate = new Date(user.createdAt).toLocaleDateString(
    "en-US",
    {
      year: "numeric",
      month: "long",
      day: "numeric",
    }
  );
  
  const profileDetails = [
    {
      label: "Full Name",
      value: user.name,
      icon: UserRound,
      isMono: false,
    },
    {
      label: "Email Address",
      value: user.email,
      icon: Mail,
      isMono: false,
    },
    {
      label: "User ID",
      value: user.id,
      icon: Hash,
      isMono: true,
    },
    {
      label: "Account Creation Date",
      value: formattedDate,
      icon: Calendar,
      isMono: false,
    },
  ] as const;

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#F6F4FA] text-[#101525] flex flex-col font-[family-name:var(--font-geist-sans),ui-sans-serif,system-ui,sans-serif]">
      {/* Full-width dark navy dashboard header */}
      <header className="w-full bg-[#101525] text-white border-b border-white/10">
        <div className="mx-auto w-full max-w-[1000px] px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-4">
          <span className="text-[22px] sm:text-[24px] font-bold leading-none tracking-[-0.02em] text-white">
            ABC
          </span>

          <Button
            type="button"
            className="h-10 rounded-[10px] border border-white/15 bg-white/10 hover:bg-white/15 px-4 text-[14px] font-medium text-white gap-2 shadow-none cursor-pointer focus-visible:ring-[#6920ED]"
          >
            <LogOut className="size-4 shrink-0" aria-hidden="true" />
            <span>Logout</span>
          </Button>
        </div>
      </header>

      {/* Main dashboard content */}
      <main className="mx-auto w-full max-w-[1000px] flex-1 px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-12">
        <div>
          <h1 className="text-[28px] sm:text-[34px] font-bold leading-[1.2] tracking-[-0.02em] text-[#101525]">
          Welcome, {user.name}!
          </h1>
          <p className="mt-1.5 text-[15px] sm:text-[17px] font-normal leading-[1.45] text-[#626A85]">
            Manage your profile and account settings.
          </p>
        </div>

        {/* User profile card */}
        <section
          aria-labelledby="profile-info-heading"
          className="mt-7 sm:mt-8 rounded-[20px] border border-[#E2E2EB] bg-white shadow-[0_4px_20px_-6px_rgba(16,21,37,0.06)] overflow-hidden"
        >
          <div className="p-6 sm:p-8 border-b border-[#E2E2EB] flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5">
            <div
              aria-hidden="true"
              className="size-14 sm:size-16 rounded-full bg-[#101525] text-white flex items-center justify-center shrink-0 text-[18px] sm:text-[20px] font-semibold ring-4 ring-[#F6F4FA]"
            >
             {initials}
            </div>

            <div className="min-w-0">
              <p className="text-[20px] sm:text-[22px] font-bold leading-tight text-[#101525]">
              {user.name}
              </p>
              <p className="mt-1 text-[14px] sm:text-[15px] text-[#626A85] break-all">
              {user.email}
              </p>
            </div>
          </div>

          <div className="p-6 sm:p-8">
            <h2
              id="profile-info-heading"
              className="text-[16px] sm:text-[17px] font-semibold text-[#101525]"
            >
              Profile Information
            </h2>

            <dl className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
              {profileDetails.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="rounded-[12px] border border-[#E2E2EB] bg-[#F6F4FA]/70 px-4 py-3.5"
                  >
                    <dt className="inline-flex items-center gap-2 text-[13px] font-medium text-[#626A85]">
                      <Icon
                        className="size-4 shrink-0 text-[#6920ED]"
                        aria-hidden="true"
                      />
                      <span>{item.label}</span>
                    </dt>
                    <dd
                      className={`mt-1.5 text-[15px] font-semibold text-[#101525] break-all ${
                        item.isMono
                          ? "font-[family-name:var(--font-geist-mono),monospace] text-[14px]"
                          : ""
                      }`}
                    >
                      {item.value}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </div>
        </section>

        {/* Account management card */}
        <section
          aria-labelledby="account-management-heading"
          className="mt-6 rounded-[20px] border border-[#E2E2EB] bg-white shadow-[0_4px_20px_-6px_rgba(16,21,37,0.06)] p-6 sm:p-8"
        >
          <h2
            id="account-management-heading"
            className="text-[16px] sm:text-[17px] font-semibold text-[#101525]"
          >
            Account Management
          </h2>

          <div className="mt-5 rounded-[14px] border border-[#E2E2EB] bg-[#F6F4FA]/60 p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="min-w-0">
              <h3 className="text-[15px] sm:text-[16px] font-semibold text-[#101525]">
                Delete Account
              </h3>
              <p className="mt-1 text-[14px] leading-[1.5] text-[#626A85] max-w-[580px]">
                Permanently delete your account and associated data. This action
                cannot be undone.
              </p>
            </div>

            <Button
              ref={deleteTriggerRef}
              type="button"
              onClick={() => setIsDeleteDialogOpen(true)}
              className="h-11 rounded-[12px] border-0 bg-[#DC2626] hover:bg-[#B91C1C] px-5 text-[14px] sm:text-[15px] font-medium text-white gap-2 shrink-0 shadow-none cursor-pointer focus-visible:ring-[#DC2626]/30"
            >
              <Trash2 className="size-4 shrink-0" aria-hidden="true" />
              <span>Delete Account</span>
            </Button>
          </div>
        </section>
      </main>

      {/* Delete account confirmation dialog */}
      {isDeleteDialogOpen ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#101525]/60 p-4 backdrop-blur-[2px]"
          onClick={closeDeleteDialog}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-dialog-title"
            aria-describedby="delete-dialog-description"
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-[440px] rounded-[20px] border border-[#E2E2EB] bg-white p-6 shadow-[0_24px_60px_-15px_rgba(16,21,37,0.35)]"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="size-11 rounded-full bg-[#DC2626]/10 text-[#DC2626] flex items-center justify-center shrink-0">
                <AlertTriangle className="size-5" aria-hidden="true" />
              </div>

              <button
                type="button"
                onClick={closeDeleteDialog}
                aria-label="Close dialog"
                className="inline-flex size-8 items-center justify-center rounded-lg text-[#626A85] hover:bg-[#F6F4FA] hover:text-[#101525] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6920ED]"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>

            <h2
              id="delete-dialog-title"
              className="mt-4 text-[20px] font-bold leading-snug text-[#101525]"
            >
              Delete your account?
            </h2>
            <p
              id="delete-dialog-description"
              className="mt-2 text-[14px] sm:text-[15px] leading-[1.5] text-[#626A85]"
            >
              Are you sure you want to permanently delete your account? This
              action cannot be undone.
            </p>

            <div className="mt-6 flex flex-col-reverse sm:flex-row sm:justify-end gap-3">
              <Button
                ref={cancelButtonRef}
                type="button"
                variant="outline"
                onClick={closeDeleteDialog}
                className="h-11 rounded-[12px] border-[#E2E2EB] bg-white px-5 text-[14px] font-medium text-[#101525] hover:bg-[#F6F4FA] shadow-none cursor-pointer focus-visible:ring-[#6920ED]"
              >
                Cancel
              </Button>

              <Button
                type="button"
                className="h-11 rounded-[12px] border-0 bg-[#DC2626] hover:bg-[#B91C1C] px-5 text-[14px] font-medium text-white gap-2 shadow-none cursor-pointer focus-visible:ring-[#DC2626]/30"
              >
                <Trash2 className="size-4 shrink-0" aria-hidden="true" />
                <span>Delete Account</span>
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
