import { cookieAuth } from "@/lib/cookie-auth";
import { db } from "@/lib/db";

export const currentProfile = async () => {
  const user = await cookieAuth();

  if (!user) {
    return null;
  }

  const profile = await db.profile.findUnique({
    where: {
      id: user.id,
    },
  });

  return profile;
};
