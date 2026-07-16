/**
 * Forwards lead data to a Google Sheet via an Apps Script Web App endpoint.
 * Set GOOGLE_SHEETS_WEBHOOK_URL in the environment to enable this — until
 * then, submissions are simply logged and the site keeps working normally.
 */
export async function sendToGoogleSheets(payload: Record<string, unknown>) {
  const url = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
  if (!url) {
    console.warn("GOOGLE_SHEETS_WEBHOOK_URL is not set — skipping Google Sheets sync.");
    return { synced: false };
  }

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      // Apps Script Web Apps redirect once before responding.
      redirect: "follow",
    });
    return { synced: res.ok };
  } catch (err) {
    console.error("Failed to sync submission to Google Sheets:", err);
    return { synced: false };
  }
}
