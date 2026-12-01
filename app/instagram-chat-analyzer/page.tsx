import type { Metadata } from "next"
import { Article } from "@/components/article"

const title = "Instagram and Messenger chat analyzer"
const description =
  "Analyze an Instagram DM or Messenger chat from your Meta data download: who texts more, busiest hours, streaks and call time. Runs in your browser, nothing uploaded."

export const metadata: Metadata = {
  title: `${title} | ChatLens`,
  description,
  alternates: { canonical: "/instagram-chat-analyzer" },
  openGraph: { title, description, type: "article", siteName: "ChatLens" },
}

export default function Page() {
  return (
    <Article
      eyebrow="Instagram and Messenger"
      title="Analyze an Instagram or Messenger chat"
      intro="Instagram and Messenger have no export button inside a chat. Instead, Meta lets you download a copy of your data, and your DMs come in it as JSON files. ChatLens reads those files and turns one conversation into stats, in your browser."
    >
      <h2>1. Ask Meta for your messages</h2>
      <ol>
        <li>
          In Instagram or Facebook, open <strong>Settings</strong>, then <strong>Accounts Center</strong>, then{" "}
          <strong>Your information and permissions</strong>.
        </li>
        <li>
          Choose <strong>Download your information</strong> (some versions call it <strong>Export your information</strong>
          ) and start a new request for your Instagram or Facebook profile.
        </li>
        <li>
          Select only <strong>Messages</strong>, set the format to <strong>JSON</strong>, and pick a date range. All time
          gives you the whole history.
        </li>
        <li>Meta prepares the file and notifies you when it is ready, which can take anywhere from minutes to a few days. Download the .zip.</li>
      </ol>

      <h2>2. Find the chat</h2>
      <p>
        Unzip the download and open the <code>messages/inbox</code> folder. Each conversation has its own folder, named
        after the person or group. Inside are one or more files called <code>message_1.json</code>,{" "}
        <code>message_2.json</code> and so on. Long chats are split across several of them.
      </p>

      <h2>3. Drop the files in</h2>
      <p>
        Open <a href="/#upload">ChatLens</a>, choose Instagram or Messenger, and add every <code>message_*.json</code> file
        from that chat&rsquo;s folder. You can add them all at once or a few at a time. ChatLens merges them, removes
        duplicates and fixes the garbled emoji and accented letters that Meta&rsquo;s files are known for.
      </p>

      <h2>What you see</h2>
      <ul>
        <li>Who sends more messages and words, and who starts conversations.</li>
        <li>Your busiest hours, longest daily streak and a 26-week activity map.</li>
        <li>Average reply time, signature phrases and top emojis.</li>
        <li>Audio and video calls, when the export includes them: how many and how long.</li>
      </ul>

      <h2>Things to know</h2>
      <ul>
        <li>
          <strong>Encrypted chats.</strong> Meta keeps end-to-end encrypted chats in a separate secure storage, and they
          may not be in the regular download. If a chat is missing, that is the likely reason.
        </li>
        <li>
          <strong>Your password.</strong> Meta asks for it when you request the download. That is between you and Meta;
          ChatLens never sees it.
        </li>
        <li>
          <strong>Two people.</strong> ChatLens compares two people. In a group chat it picks the two most active.
        </li>
        <li>
          <strong>Nothing is uploaded.</strong> The files are read in your browser and gone when you close the tab.{" "}
          <a href="/verify-no-upload">Check it yourself</a>.
        </li>
      </ul>
      <p>
        Using WhatsApp instead? See <a href="/export-whatsapp-chat">how to export a WhatsApp chat</a>.
      </p>
    </Article>
  )
}
