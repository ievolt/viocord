import { getErrorResponse } from "@/lib/api-error";
import { db } from "@/lib/db";
import {
  SignUpUserInput,
  SignUpUserSchema,
} from "@/lib/validations/user.schema";
import { hash } from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";
import { ZodError } from "zod";

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as SignUpUserInput;
    const data = SignUpUserSchema.parse(body);

    console.log(data);

    const userId = `user-${new Date().getTime()}-${Math.random()
      .toString(36)
      .substring(2, 15)}`;
    const hashedPassword = await hash(data.password, 12);
    const colors = ["blue", "green", "gray", "red", "yellow"];
    const imageUrl = `/pfp/discord${
      colors[Math.floor(Math.random() * colors.length)]
    }.png`;

    const user = await db.profile.create({
      data: {
        userId: userId,
        name: data.name,
        email: data.email,
        password: hashedPassword,
        imageUrl: imageUrl,
      },
    });

    return new NextResponse(
      JSON.stringify({
        status: "success",
        data: { user: { ...user, password: undefined } },
      }),
      {
        status: 201,
        headers: { "Content-Type": "application/json" },
      }
    );
  } catch (error: any) {
    if (error instanceof ZodError) {
      return getErrorResponse(400, "failed validations", error);
    }

    if (error.code === "P2002") {
      return getErrorResponse(409, "user with that email already exists");
    }

    return getErrorResponse(500, error.message);
  }
}
