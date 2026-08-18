import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { question, answer, details, timestamp } = body;

    const logMessage = `\n========================================\n💌 NIDHI ANSWER NOTIFICATION\n----------------------------------------\nTimestamp: ${timestamp || new Date().toLocaleString()}\nQuestion : ${question}\nAnswer   : ${answer}\nDetails  : ${details || "N/A"}\n========================================\n`;

    // 1. Console log (Viewable anytime in Vercel Dashboard -> Deployments -> Logs)
    console.log(logMessage);

    // 2. Optional Discord Webhook integration (If DISCORD_WEBHOOK_URL env var is set)
    const discordWebhookUrl = process.env.DISCORD_WEBHOOK_URL;
    if (discordWebhookUrl) {
      await fetch(discordWebhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          content: `💌 **Nidhi answered your question!**\n> **Question**: ${question}\n> **Answer**: \`${answer}\`\n> **Details**: ${details || "None"}`,
        }),
      }).catch((err) => console.error("Discord notification error:", err));
    }

    // 3. Optional Telegram Bot integration (If TELEGRAM_BOT_TOKEN & TELEGRAM_CHAT_ID are set)
    const telegramToken = process.env.TELEGRAM_BOT_TOKEN;
    const telegramChatId = process.env.TELEGRAM_CHAT_ID;
    if (telegramToken && telegramChatId) {
      const telegramText = encodeURIComponent(
        `💌 Nidhi answered your question!\n\nQuestion: ${question}\nAnswer: ${answer}\nDetails: ${details || "None"}`
      );
      await fetch(
        `https://api.telegram.org/bot${telegramToken}/sendMessage?chat_id=${telegramChatId}&text=${telegramText}`
      ).catch((err) => console.error("Telegram notification error:", err));
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Notification API error:", error);
    return NextResponse.json({ success: false, error: "Failed to record" }, { status: 500 });
  }
}
