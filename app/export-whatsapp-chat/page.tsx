import type { Metadata } from "next"
import { Article } from "@/components/article"

const title = "How to export a WhatsApp chat on Android and iPhone"
const description =
  "Step-by-step: export a WhatsApp chat as a .txt file on Android or iPhone, with or without media, and what to do when the export is too big or blocked."

export const metadata: Metadata = {
  title: `${title} | ChatLens`,
  description,
  alternates: { canonical: "/export-whatsapp-chat" },
  openGraph: { title, description, type: "article", siteName: "ChatLens" },
}

export default function Page() {
  return (
    <Article
      eyebrow="WhatsApp"
      title="How to export a WhatsApp chat"
      intro="WhatsApp can save any one-to-one or group chat as a plain text file. It takes about a minute on Android or iPhone. Here is how, plus the few things that trip people up."
    >
      <h2>On Android</h2>
      <ol>
        <li>Open WhatsApp and go into the chat you want.</li>
        <li>
          Tap the three-dot menu at the top right, then <strong>More</strong>, then <strong>Export chat</strong>.
        </li>
        <li>
          Choose <strong>Without media</strong>. You get a .txt file; with media you get a much larger .zip.
        </li>
        <li>Pick where it goes: Google Drive, email to yourself, or save it to Files.</li>
      </ol>

      <h2>On iPhone</h2>
      <ol>
        <li>Open the chat and tap the contact or group name at the top.</li>
        <li>
          Scroll down and tap <strong>Export Chat</strong>.
        </li>
        <li>
          Choose <strong>Without Media</strong>.
        </li>
        <li>
          Save it to Files or AirDrop it to your computer. iPhone exports arrive as a .zip; open it to get the{" "}
          <code>_chat.txt</code> file inside.
        </li>
      </ol>

      <h2>With or without media?</h2>
      <p>
        For reading or analysing the conversation, choose without media. The text file has every message with its date,
        time and sender. Photos, voice notes and stickers show up as a short placeholder line instead of the file itself,
        which keeps the export small and quick to send.
      </p>

      <h2>When it doesn&rsquo;t work</h2>
      <ul>
        <li>
          <strong>No Export option.</strong> If someone in the chat turned on <strong>Advanced chat privacy</strong>,
          WhatsApp blocks exporting that chat for everyone in it. Only a member can turn the setting off again.
        </li>
        <li>
          <strong>Very long chats.</strong> Exports are widely reported to stop at around the most recent 40,000 messages
          without media, and far fewer with media. Older messages beyond that are left out.
        </li>
        <li>
          <strong>Weird characters.</strong> The file is plain UTF-8 text. If it looks garbled in a basic text editor,
          the file is fine; the editor is guessing the encoding wrong.
        </li>
      </ul>

      <h2>What to do with the file</h2>
      <p>
        The .txt file opens in any text editor. To turn it into stats, drop it into <a href="/#upload">ChatLens</a>: you
        see who texts more, your busiest hours, your longest streak, reply times and top emojis. It reads both the
        Android and iPhone formats, and the file never leaves your device.{" "}
        <a href="/verify-no-upload">Here is how to check that</a>.
      </p>
      <p>
        Want a yearly-recap style summary? See <a href="/whatsapp-wrapped">WhatsApp Wrapped without an app</a>.
      </p>
    </Article>
  )
}
