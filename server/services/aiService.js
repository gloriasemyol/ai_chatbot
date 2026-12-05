const PERSONALITIES = {
  casual: "You are friendly and relaxed. Keep answers short, warm and simple.",
  professional: "You are formal, precise and structured. Give clear, well-organized answers.",
  creative: "You are imaginative and playful. Use vivid language and original ideas.",
};

const httpError = (message, status) => Object.assign(new Error(message), { status });

export const getAIReply = async ({ history = [], category = "casual", chatbotName = "Nova" }) => {
  const apiUrl = (process.env.AI_API_URL || "https://api.groq.com/openai/v1/chat/completions").trim();
  const apiKey = (process.env.AI_API_KEY || "").trim();
  const model = (process.env.AI_MODEL || "openai/gpt-oss-20b").trim();

  if (!apiKey) {
    throw httpError("AI_API_KEY is missing in server/.env", 500);
  }

  const sanitizedHistory = history
    .filter((m) => m && typeof m.content === "string" && (m.role === "user" || m.role === "assistant"))
    .map((m) => ({ role: m.role, content: m.content }));

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 30000);

  try {
    const res = await fetch(apiUrl, {
      method: "POST",
      signal: controller.signal,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        temperature: 0.7,
        messages: [
          {
            role: "system",
            content: `Your name is ${chatbotName}. ${PERSONALITIES[category] || PERSONALITIES.casual} Use markdown for code.`,
          },
          ...sanitizedHistory,
        ],
      }),
    });

    const rawText = await res.text();

    if (!res.ok) {
      console.error("❌ Groq API failed:", res.status, rawText);
      let providerMsg = rawText;
      try {
        const parsed = JSON.parse(rawText);
        providerMsg = parsed?.error?.message || rawText;
      } catch {
        // keep rawText
      }
      throw httpError(`Groq (${res.status}): ${providerMsg}`, res.status);
    }

    const data = JSON.parse(rawText);
    const reply = data.choices?.[0]?.message?.content;
    if (!reply) {
      throw httpError("Groq returned an empty reply.", 502);
    }

    return reply;
  } catch (err) {
    if (err.name === "AbortError") {
      throw httpError("Groq took too long to respond (timeout).", 504);
    }
    if (err.status) {
      throw err;
    }
    console.error("❌ Network/Fetch error calling AI API:", err);
    throw httpError(`Network error reaching AI API: ${err.message}`, 502);
  } finally {
    clearTimeout(timer);
  }
};