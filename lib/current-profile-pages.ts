import { db } from "@/lib/db";
import { verifyJWT } from "@/lib/token";

import { NextApiRequest } from "next";
import { parse } from "cookie";

export const currentProfilePages = async (req: NextApiRequest) => {
  const cookies = parse(req.headers.cookie || "");
  const token = cookies.token;

  if (!token) {
    return null;
  }

  const { sub } = await verifyJWT<{ sub: string }>(token);

  const profile = await db.profile.findUnique({
    where: {
      id: sub,
    },

    include: {
      callsInitiated: true,
      callsReceived: true,
    },
  });

  return profile;
};
