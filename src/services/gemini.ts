import type { ChatMessage } from "../types.ts";

export async function chatWithPrinceAI(messages: ChatMessage[]) {
  try {
    const last = (messages[messages.length - 1]?.content || "").toLowerCase();

    if (
      last.includes("github") ||
      last.includes("contact") ||
      last.includes("email")
    ) {
      return "You can find Prince on GitHub: github.com/princzshukla";
    }

    if (last.includes("projects") || last.includes("project")) {
      return "Prince has built MERN e-commerce, a YouTube-like backend, an expense tracker, backend APIs, and a Fastag frontend. Check his GitHub for details.";
    }

    if (
      last.includes("skills") ||
      last.includes("tech") ||
      last.includes("stack")
    ) {
      return "Prince specializes in the MERN stack and TypeScript, with experience in Tailwind, Redux, Cloudinary, and PostgreSQL.";
    }

    return "Thanks for asking — Prince is a Fullstack (MERN + TypeScript) developer. For more, visit github.com/princzshukla";
  } catch (err) {
    console.error("Local AI stub error", err);
    return "I am having a bit of trouble connecting to my brain! Please try again later.";
  }
}
