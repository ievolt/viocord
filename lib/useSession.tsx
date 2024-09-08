"use client";

import { useEffect } from "react";
import { apiGetAuthUser } from "./requests";
import { useAuthStore } from "@/store/auth-store";

export default function useSession() {
  const store = useAuthStore();

  async function fetchUser() {
    try {
      const user = await apiGetAuthUser();
      store.setAuthUser(user);
    } catch (error: any) {
      store.reset();
    }
  }

  useEffect(() => {
    console.log("useSession", store.authUser);
    if (!store.authUser) {
      fetchUser();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return store;
}
