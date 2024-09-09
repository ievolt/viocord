import { hash } from "bcryptjs";
import { db } from "@/lib/db";
import { cookieAuth } from "@/lib/cookie-auth";

export const initialProfile = async () => {
  const user = await cookieAuth();
  if (!user) {
    return null;
  }

  const profile = await db.profile.findUnique({
    where: { id: user.id },
  });
  if (profile) {
    return profile;
  }

  const hashedPassword = await hash("password", 12);
  const colors = ["blue", "green", "grey", "red", "yellow"];
  const imageUrl = `/pfp/discord${
    colors[Math.floor(Math.random() * colors.length)]
  }.png`;

  const newProfile = await db.profile.create({
    data: {
      userId: user.id,
      password: hashedPassword,
      // name: fullName,
      name: user.name,
      // email: user.emailAddresses[0].emailAddress,
      email: user.email,
      imageUrl: imageUrl,
    },
  });
  return newProfile;
};
