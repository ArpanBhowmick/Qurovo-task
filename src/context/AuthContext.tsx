"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

interface AuthUser {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}


interface AuthState {
  user: AuthUser;
  accessToken: string;
}

interface AuthContextType {
  auth: AuthState | null;
  setAuth: (auth: AuthState | null) => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [auth, setAuth] = useState<AuthState | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    const restoreAuth = async () => {
      try {
        const response = await fetch("/api/auth/refresh", {
          method: "POST",
        });

        if (!response.ok) return;

        const data = await response.json();

        if (!cancelled) {
          setAuth((current) => current ?? {
            user: data.user,
            accessToken: data.accessToken,
          });
        }
      } catch (error) {
        console.error("Failed to restore authentication", error);
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    };

    restoreAuth();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <AuthContext.Provider value={{ auth, setAuth, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return context;
}