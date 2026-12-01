import type React from "react"
import { Logo } from "@/components/panel"
import { pages } from "@/lib/pages"

// Shell for the content pages: same header, colours and type as the app, with a readable text column.
export function Article({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string
  title: string
  intro: string
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="px-4 py-5 sm:px-8">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
          <a href="/" aria-label="ChatLens home" className="flex min-h-11 items-center">
            <Logo />
          </a>
          <a
            href="/#upload"
            className="inline-flex h-11 items-center rounded-full bg-yellow px-5 text-[15px] font-semibold text-ink transition hover:bg-cream"
          >
            Analyze a chat
          </a>
        </div>
      </header>

      <main className="flex-1 px-4 pb-16 sm:px-8">
        <article className="mx-auto max-w-3xl">
          <p className="eyebrow mt-8 text-muted-foreground">{eyebrow}</p>
          <h1 className="display mt-4 text-balance text-5xl sm:text-6xl">{title}</h1>
          <p className="mt-6 text-pretty text-lg text-muted-foreground">{intro}</p>
          <div className="article-body mt-10">{children}</div>

          <div className="tone-cream block-surface mt-14 p-6 sm:p-8">
            <p className="display text-3xl">Try it on your own chat</p>
            <p className="mt-3 text-muted-foreground">
              Free, no account, and the file stays in your browser. Or start with a made-up sample chat.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a href="/#upload" className="inline-flex h-12 items-center rounded-full bg-ink px-6 font-semibold text-cream">
                Analyze a chat
              </a>
              <a href="/?demo" className="font-semibold underline decoration-2 underline-offset-4">
                See the sample
              </a>
            </div>
          </div>
        </article>
      </main>

      <footer className="border-t border-line px-6 py-6 text-sm text-muted-foreground">
        <nav aria-label="Guides" className="mx-auto flex max-w-3xl flex-wrap gap-x-6 gap-y-2">
          <a href="/" className="hover:text-cream">
            ChatLens home
          </a>
          {pages.map((p) => (
            <a key={p.href} href={p.href} className="hover:text-cream">
              {p.title}
            </a>
          ))}
        </nav>
      </footer>
    </div>
  )
}
