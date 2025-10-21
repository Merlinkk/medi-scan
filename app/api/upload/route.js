import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

export const POST = async (req) => {
  try {
    const formData = await req.formData();
    const file = formData.get("file");

    if (!file) {
      return NextResponse.json({ error: "No file received." }, { status: 400 });
    }

    // Convert file to base64 for Gemini API
    const buffer = Buffer.from(await file.arrayBuffer());
    const base64Data = buffer.toString('base64');
    const dataUri = `data:${file.type};base64,${base64Data}`;

    const genAI = new GoogleGenerativeAI("AIzaSyC-r2zEds7ov4nyE1xdKwiZin5PkeqbuAM");
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

    // Customized prompt for medicine analysis, usage, expiry etc.
    const prompt = `
You are an intelligent assistant analyzing medicine packaging images.
Extract the following details from the image:

- Medicine Name
- Usage instructions
- When to use the medicine
- Expiry/Best before date
- Any precautions or warnings

Provide clear, concise information about these aspects based on the image content.
`;

    const result = await model.generateContent([
      prompt,
      {
        inlineData: {
          data: base64Data,
          mimeType: file.type,
        },
      },
    ]);

    const generatedText = await result.response.text();

    return NextResponse.json({
      message: "Success",
      status: 201,
      filename: file.name,
      data: generatedText,
    });
  } catch (error) {
    console.error("Error in upload API:", error);
    return NextResponse.json({ message: "Failed", status: 500, error: error.message });
  }
};
