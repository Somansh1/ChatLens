// Shown on the landing page and repeated as FAQPage structured data in app/layout.tsx.
// Every answer is checked against lib/process-chat.ts and next.config.mjs; keep it that way.
export const faq = [
  {
    q: "Is there a WhatsApp chat analyzer that doesn't upload my chat?",
    a: "Yes, ChatLens. It reads the export in your browser and keeps it in memory until you close or reload the tab. Nothing is uploaded or stored. The page's Content-Security-Policy sets connect-src 'none', so the browser blocks any network request the page tries to make.",
  },
  {
    q: "How do I export a WhatsApp chat?",
    a: "Open the chat, tap the menu (Android) or the contact name (iPhone), choose Export chat, then Without media. Save or send yourself the .txt file (on iPhone it may arrive as a .zip; unzip it first) and drop it into ChatLens.",
  },
  {
    q: "How do I see who texts more on WhatsApp?",
    a: "Export the chat without media and drop the .txt file into ChatLens. It shows each person's share of messages, words per message and who starts conversations, where a gap of more than four hours counts as a new conversation. In a group chat it compares the two most active people.",
  },
  {
    q: "Does it work with Instagram and Messenger?",
    a: "Yes. Download your information as JSON, then upload every message_*.json file from that chat's folder. ChatLens merges them and also reads call records when the export has them.",
  },
  {
    q: "How is the response time worked out?",
    a: "It averages the gap between messages from different people, counting only gaps under 60 minutes within the first 2,000 messages. Longer gaps count as a new conversation, not a slow reply.",
  },
  {
    q: "How accurate is the sentiment score?",
    a: "It is a list of positive and negative English words, with no sense of sarcasm or context. The scores are for fun, not a measure of a relationship.",
  },
]

// FAQPage structured data, rendered only on the page that shows the FAQ.
export const faqJsonLd = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
}).replace(/</g, "\\u003c")
