import { NextResponse } from "next/server";
import { contactFormSchema } from "@/lib/validations/contact";
import { sendToGoogleSheets } from "@/lib/google-sheets";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = contactFormSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { success: false, error: "Invalid submission." },
      { status: 400 }
    );
  }

  // `attribution` (first/last-touch UTM data) rides alongside the validated
  // form fields so leads can be traced back to the campaign that sent them.
  console.log("New consultation request:", parsed.data);
  console.log("Lead attribution:", body?.attribution ?? null);

  await sendToGoogleSheets({
    type: "contact",
    timestamp: new Date().toISOString(),
    ...parsed.data,
    attribution: body?.attribution ?? null,
  });

  return NextResponse.json({ success: true });
}
