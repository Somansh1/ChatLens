import type { Metadata } from "next"
import { Article } from "@/components/article"

const title = "How to check a chat analyzer doesn't upload your chat"
const description =
  "Four checks that take under a minute: go offline, watch the Network tab, read the Content-Security-Policy header, and try a request from the console."

export const metadata: Metadata = {
  title: `${title} | ChatLens`,
  description,
  alternates: { canonical: "/verify-no-upload" },
  openGraph: { title, description, type: "article", siteName: "ChatLens" },
}

export default function Page() {
  return (
    <Article
      eyebrow="Privacy"
      title="Check that your chat is never uploaded"
      intro="Plenty of chat analyzers say your file is private. Very few let you prove it. Here are four checks you can run on ChatLens, or on any other tool, in under a minute, with nothing but your browser."
    >
      <p>
        A chat export holds years of private messages, so it is worth checking before you hand it to a website. You
        don&rsquo;t need to read any code. Each test below looks at what your own browser does, not at what the site
        says.
      </p>

      <h2>1. Go offline, then analyze</h2>
      <p>
        Open <a href="/">ChatLens</a> and wait for the page to load. Then turn off Wi-Fi or switch on airplane mode, and
        drop in your chat file. The analysis runs and the dashboard appears as normal.
      </p>
      <p>
        If a tool still works with no connection, the work is happening on your device. A tool that sends your file to
        a server will fail or hang at this point.
      </p>

      <h2>2. Watch the Network tab</h2>
      <ol>
        <li>
          Open your browser&rsquo;s developer tools (<code>F12</code>, or <code>Cmd+Option+I</code> on a Mac) and choose
          the <strong>Network</strong> tab.
        </li>
        <li>Clear the list, then upload a chat and let the analysis finish.</li>
        <li>Look at the list. On ChatLens it stays empty: no request carries your file anywhere.</li>
      </ol>
      <p>
        On a tool that uploads, you would see a request (usually a <code>POST</code>) whose size is roughly the size of
        your file.
      </p>

      <h2>3. Read the security policy</h2>
      <p>
        In the same Network tab, reload the page and click the first request (the page itself). Under{" "}
        <strong>Response Headers</strong>, find <code>content-security-policy</code>. On ChatLens it contains{" "}
        <code>connect-src &apos;none&apos;</code>.
      </p>
      <p>
        That rule tells your browser to refuse every connection the page&rsquo;s own scripts try to open: fetch,
        XMLHttpRequest, WebSocket and beacons, even to ChatLens&rsquo;s own address. The browser enforces it, so the
        page could not send your chat out even if its code tried to.
      </p>

      <h2>4. Try to send something yourself</h2>
      <p>
        Open the <strong>Console</strong> tab in developer tools and paste:
      </p>
      <p>
        <code>fetch(&quot;https://example.com&quot;)</code>
      </p>
      <p>
        The browser blocks it and prints an error saying the request violates the Content Security Policy directive{" "}
        <code>connect-src &apos;none&apos;</code>. That is the same wall any hidden upload would hit.
      </p>

      <h2>What these checks don&rsquo;t cover</h2>
      <ul>
        <li>
          The site is hosted on Vercel, which serves the page files and, like any host, sees that your browser asked for
          them. It never receives your chat.
        </li>
        <li>
          ChatLens sets no cookies and saves nothing in the browser. Your analysis lives in the tab&rsquo;s memory and is
          gone when you close or reload it.
        </li>
        <li>
          Browser extensions can read any page you open. If you have extensions you don&rsquo;t trust, use a private
          window with them turned off.
        </li>
        <li>
          The full source is on{" "}
          <a href="https://github.com/Somansh1/ChatLens" rel="noreferrer">
            GitHub
          </a>{" "}
          if you want to read it.
        </li>
      </ul>
    </Article>
  )
}
