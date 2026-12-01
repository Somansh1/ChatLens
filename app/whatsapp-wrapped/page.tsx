import type { Metadata } from "next"
import { Article } from "@/components/article"

const title = "WhatsApp Wrapped without an app"
const description =
  "Make your own WhatsApp Wrapped from a chat export: who texts more, your busiest hours, longest streak and top emojis. Free, in your browser, nothing uploaded."

export const metadata: Metadata = {
  title: `${title} | ChatLens`,
  description,
  alternates: { canonical: "/whatsapp-wrapped" },
  openGraph: { title, description, type: "article", siteName: "ChatLens" },
}

export default function Page() {
  return (
    <Article
      eyebrow="WhatsApp Wrapped"
      title="Your WhatsApp Wrapped, without installing an app"
      intro="WhatsApp doesn't make a yearly recap, so people turn to Wrapped apps that ask for their chat export. You can get the same kind of summary in your browser in about two minutes, and the chat never leaves your phone or computer."
    >
      <h2>What you get</h2>
      <p>ChatLens reads one chat export and turns it into a dashboard you can screenshot and share:</p>
      <ul>
        <li>
          <strong>Who texts more:</strong> each person&rsquo;s share of the messages and words.
        </li>
        <li>
          <strong>When you talk:</strong> a 24-hour clock of your busiest hours.
        </li>
        <li>
          <strong>Streaks:</strong> your longest run of days talking in a row, and a heatmap of the last 26 weeks.
        </li>
        <li>
          <strong>Who starts it:</strong> who sends the first message after a quiet spell of four hours or more.
        </li>
        <li>
          <strong>Reply speed:</strong> the average time to answer.
        </li>
        <li>
          <strong>Your words:</strong> signature phrases, top emojis and a light-hearted vibe check.
        </li>
      </ul>
      <p>
        It covers the whole chat you export, not only this year, so a chat that goes back to 2019 gives you all of it.
        It compares two people; in a group chat it picks the two most active.
      </p>

      <h2>Make yours in three steps</h2>
      <ol>
        <li>
          <strong>Export the chat.</strong> In WhatsApp, open the chat. On Android tap the three-dot menu, then{" "}
          <strong>More</strong>, then <strong>Export chat</strong>. On iPhone tap the contact or group name at the top,
          then <strong>Export Chat</strong>. Choose <strong>Without media</strong>.
        </li>
        <li>
          <strong>Get the file.</strong> Save it or send it to yourself. On iPhone it arrives as a .zip; open it to get
          the .txt file inside.
        </li>
        <li>
          <strong>Drop it in.</strong> Open <a href="/#upload">ChatLens</a>, keep WhatsApp selected, and drop the .txt
          file. The dashboard appears in a few seconds.
        </li>
      </ol>
      <p>
        Want to see it first? <a href="/?demo">Open the sample</a>, a made-up chat run through the same analysis.
      </p>

      <h2>Why not a Wrapped app?</h2>
      <p>
        Some Wrapped apps and sites send your export to their servers, often to run it through an AI model. That file is
        every message between you and someone else, including the other person, who never agreed to share it.
      </p>
      <p>
        ChatLens does the counting in your browser. The site&rsquo;s security policy stops the page from making any
        network request, so there is nowhere for the chat to go. You don&rsquo;t have to take that on trust:{" "}
        <a href="/verify-no-upload">here is how to check it yourself</a> in under a minute.
      </p>

      <h2>Good to know</h2>
      <ul>
        <li>It reads WhatsApp exports from Android and iPhone, in either date format.</li>
        <li>The sentiment and vibe scores come from an English word list. They are for fun, not a verdict on anyone.</li>
        <li>
          Instagram and Messenger chats work too: download your data as JSON and upload the <code>message_*.json</code>{" "}
          files.
        </li>
        <li>Nothing is saved. Close or reload the tab and the analysis is gone.</li>
      </ul>
    </Article>
  )
}
