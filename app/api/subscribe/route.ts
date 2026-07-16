import { NextResponse } from "next/server";
import { z } from "zod";
import { sendToGoogleSheets } from "@/lib/google-sheets";

const subscribeSchema = z.object({
  email: z.string().trim().min(1, "Email is required.").email("Enter a valid email address."),
});

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = subscribeSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { success: false, error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  console.log("New newsletter signup:", parsed.data.email);

  await sendToGoogleSheets({
    type: "newsletter",
    timestamp: new Date().toISOString(),
    email: parsed.data.email,
  });

  return NextResponse.json({ success: true });
}
