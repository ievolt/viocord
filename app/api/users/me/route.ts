import { getErrorResponse } from "@/lib/api-error";
import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(req: NextRequest) {
  const userId = req.headers.get("X-USER-ID");

  if (!userId) {
    return NextResponse.json({
      status: "success",
      data: { user: null },
    });
  }

  // if (!userId) {
  // 	return getErrorResponse(
  // 		401,
  // 		"You are not signed in, please provide token to gain access",
  // 	);
  // }

  const user = await db.profile.findUnique({ where: { id: userId } });

  return NextResponse.json({
    status: "success",
    data: { user: { ...user, password: undefined } },
  });
}
