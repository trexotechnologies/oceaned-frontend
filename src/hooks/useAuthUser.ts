"use client";

import { useAppSelector } from "@/store/hooks";

export function useAuthUser() {
  const { user, accessToken } = useAppSelector((s) => s.auth);
  const roleName = user?.role?.name;
  return {
    user,
    isAuthenticated: Boolean(accessToken && user),
    isAdmin: roleName === "ADMIN" || roleName === "SUPER_ADMIN",
    isSuperAdmin: roleName === "SUPER_ADMIN",
    roleName,
  };
}
