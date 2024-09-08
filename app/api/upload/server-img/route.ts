import { getErrorResponse } from "@/lib/api-error";

import { NextResponse } from "next/server";
import fs from "fs";
import { pipeline } from "stream";
import { promisify } from "util";
const pump = promisify(pipeline);

export async function POST(req: { formData: () => any }, res: any) {
  try {
    const formData = await req.formData();
    const file = formData.getAll("files")[0];
    console.log({ file });

    const filePath = `/file/server-img/${Date.now().toString(36)}.${file.name
      .split(".")
      .pop()}`;
    await pump(file.stream(), fs.createWriteStream(`public/${filePath}`));

    return NextResponse.json({
      status: "success",
      data: { imageUrl: filePath },
    });
  } catch (error: any) {
    return getErrorResponse(500, error.message);
  }
}
