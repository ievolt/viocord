import { getErrorResponse } from "@/lib/api-error";

import { NextResponse } from "next/server";
import fs from "fs";
import { pipeline } from "stream";
import { promisify } from "util";
const pump = promisify(pipeline);

export async function POST(req: { formData: () => any }, res: any) {
  try {
    const formData = await req.formData();
    const files = formData.getAll("files");

    const responseData = [];

    for (const file of files) {
      console.log({ file });
      const filePath = `./public/file/${Math.random() + file.name}`;
      const responseFilePath = filePath.replace("./public", "");

      await pump(file.stream(), fs.createWriteStream(filePath));

      responseData.push({
        filename: responseFilePath,
        size: file.size,
      });
    }

    return NextResponse.json({ status: "success", data: responseData });
  } catch (error: any) {
    return getErrorResponse(500, error.message);
  }
}
