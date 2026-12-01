"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import type { UserProfile } from "@/types/craft";

const STORAGE_KEY = "7erayfi-user";

interface AuthContextValue {
  user: UserProfile | null;
  isAuthenticated: boolean;
  isReady: boolean;
  signIn: (user: UserProfile) => void;
  signOut: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    let active = true;
    const timer = setTimeout(() => {
      if (!active) return;
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) setUser(JSON.parse(saved) as UserProfile);
      } catch {
        // Ignore corrupt local storage
      }
      setIsReady(true);
    }, 0);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, []);

  const signIn = useCallback((nextUser: UserProfile) => {
    setUser(nextUser);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextUser));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const signOut = useCallback(() => {
    setUser(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }, []);

  return (
    <AuthContext.Provider
      value={{ user, isAuthenticated: Boolean(user), isReady, signIn, signOut }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
