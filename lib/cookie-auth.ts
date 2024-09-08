import { apiGetAuthUser } from "./requests";
import { cookies } from "next/headers";

export const cookieAuth = async () => {
	const cookieStore = cookies();
	const token = cookieStore.get("token");

	const user = await apiGetAuthUser(token?.value);
	if (!user) {
		return null;
	}
	return user;
};
