"use client";

import { useEffect } from "react";

const requireAuth = () => {
	const loggedIn = document.cookie.includes("logged-in=true");

	if (!loggedIn) {
		window.location.href = "/sign-in";
	}
};

export const AuthPageInvisible = () => {
	useEffect(() => {
		requireAuth();
	}, []);

	return <></>;
};
