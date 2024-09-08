"use client";

import { FilteredUser } from "@/types/user";
import { create } from "zustand";

type AuthStore = {
	authUser: FilteredUser | null;
	requestLoading: boolean;
	setAuthUser: (user: FilteredUser | null) => void;
	setRequestLoading: (isLoading: boolean) => void;
	reset: () => void;
};

export const useAuthStore = create<AuthStore>((set) => ({
	authUser: null,
	requestLoading: false,
	setAuthUser: (user) => set((state) => ({ ...state, authUser: user })),
	setRequestLoading: (isLoading) =>
		set((state) => ({ ...state, requestLoading: isLoading })),
	reset: () => set({ authUser: null, requestLoading: false }),
}));
