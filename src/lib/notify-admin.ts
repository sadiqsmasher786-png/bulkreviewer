type OrderAlertInput = {
  orderNumber: string;
  customerName: string;
  email: string;
  phone?: string | null;
  packageName: string;
  amountCents: number;
  provider: string;
};

type LeadAlertInput = {
  name: string;
  email: string;
  phone?: string | null;
  company?: string | null;
  serviceInterest?: string | null;
  sourcePage?: string | null;
};

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

async function sendAdminTelegramAlert(text: string): Promise<void> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_ADMIN_CHAT_ID;

  if (!token || !chatId) return;

  try {
    await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        parse_mode: "HTML",
        disable_web_page_preview: true,
      }),
      signal: AbortSignal.timeout(5000),
    });
  } catch (err) {
    console.error("Telegram alert failed:", err);
  }
}

function formatMoney(amountCents: number, currency = "USD"): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
  }).format(amountCents / 100);
}

export async function notifyNewOrder(order: OrderAlertInput): Promise<void> {
  const message = [
    `<b>NEW ORDER: ${escapeHtml(order.orderNumber)}</b>`,
    `Package: ${escapeHtml(order.packageName)}`,
    `Price: ${escapeHtml(order.amountCents > 0 ? formatMoney(order.amountCents) : "Custom quote")}`,
    `Name: ${escapeHtml(order.customerName)}`,
    `Email: ${escapeHtml(order.email)}`,
    `Phone: ${escapeHtml(order.phone || "Not provided")}`,
    `Flow: ${escapeHtml(order.provider)}`,
  ].join("\n");

  await sendAdminTelegramAlert(message);
}

export async function notifyNewLead(lead: LeadAlertInput): Promise<void> {
  const message = [
    `<b>NEW LEAD</b>`,
    `Name: ${escapeHtml(lead.name)}`,
    `Email: ${escapeHtml(lead.email)}`,
    `Phone: ${escapeHtml(lead.phone || "Not provided")}`,
    `Company: ${escapeHtml(lead.company || "Not provided")}`,
    `Interest: ${escapeHtml(lead.serviceInterest || "Not provided")}`,
    `Page: ${escapeHtml(lead.sourcePage || "Not provided")}`,
  ].join("\n");

  await sendAdminTelegramAlert(message);
}
