import Link from "next/link"
import type { ReactNode } from "react"
import type { BlogPost } from "@/lib/blog"

const linkClass =
  "text-primary underline underline-offset-4 decoration-primary/40 hover:decoration-primary transition-colors"

function formatDate(iso: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "America/Chicago",
  }).format(new Date(`${iso}T12:00:00`))
}

function Ext({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} className={linkClass} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  )
}

function Section({
  id,
  title,
  children,
}: {
  id: string
  title: string
  children: ReactNode
}) {
  return (
    <section className="mt-16" aria-labelledby={id}>
      <h2
        id={id}
        className="text-3xl font-bold tracking-[-0.02em] text-foreground sm:text-4xl"
      >
        {title}
      </h2>
      <div className="mt-6 space-y-6 text-lg leading-relaxed text-foreground/85">
        {children}
      </div>
    </section>
  )
}

const CLEOPATRA = "https://cleorecs.com/products/rainbow-chicago-1979-vinyl-lp"
const ALPER =
  "https://www.thatericalper.com/2026/12/23/ritchie-blackmores-rainbow-reissue-chicago-79-on-limited-edition-red-and-orange-vinyl/"
const ULTERIUM =
  "https://heavensmetalmagazine.com/index.php/2026/12/24/ulterium-records-20th-anniversary-editions/"
const ULTERIUM_STORE =
  "https://ulteriumstore.com/collections/theocracy/products/theocracy-theocracy-2lp-splatter-vinyl-pre-order"
const SJELF = "https://sjelfmusic.nl/en/blogs/the-manual/gekleurd-vinyl"
const SONVIDEO =
  "https://blog.son-video.com/en/2022/02/why-do-some-vinyl-records-have-a-different-color-or-shape/"

export function SplatterMarbleSmokeVinylArticle({ post }: { post: BlogPost }) {
  return (
    <article className="mx-auto max-w-3xl px-6 lg:px-10">
      <header className="mb-10">
        <p className="mb-6 text-[13px] font-semibold uppercase tracking-[0.35em] text-primary">
          <Link href="/blog" className="hover:text-primary/80">
            NORP Blog
          </Link>
        </p>
        <h1 className="text-[2.15rem] font-bold leading-[1.08] tracking-[-0.02em] text-foreground sm:text-5xl">
          {post.title}
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
          Same music, same stampers. The difference is what goes into the press
          before it closes.
        </p>
        <p className="mt-4 text-sm text-muted-foreground">
          By New Orleans Record Press ·{" "}
          <time dateTime={post.datePublished}>{formatDate(post.datePublished)}</time>
        </p>
      </header>

      <div className="space-y-6 text-lg leading-relaxed text-foreground/85">
        <p>
          Splatter vinyl is made by adding bits of a second color onto the base
          vinyl just before the press closes. Marble and smoke come from colors
          that only partly mix as they melt and flow. At New Orleans Record Press
          (NORP), a vinyl pressing plant in New Orleans, Louisiana, splatter and
          marble are hand-pressed, so no two records match.
        </p>
      </div>

      <Section
        id="culture"
        title="Why are labels still pressing tiny numbered color runs?"
      >
        <p>
          Because a stated run size turns a record into an event. Two releases
          from the last few weeks show how small those runs can be.
        </p>
        <p>
          Cleopatra Records is reissuing Ritchie Blackmore&apos;s Rainbow&apos;s{" "}
          <em>Chicago &apos;79</em> in two colors, red and tequila sunrise orange,
          with 85 hand-numbered copies of each and a limit of two per color per
          customer: 170 records worldwide (<Ext href={ALPER}>That Eric Alper</Ext>,{" "}
          <Ext href={CLEOPATRA}>Cleopatra</Ext>). The label lists a March 12, 2027
          release.
        </p>
        <p>
          Swedish label Ulterium Records marked its 20th year on December 4 with
          double-LP splatter editions of Theocracy&apos;s <em>Theocracy</em> and
          Darkwater&apos;s <em>Human</em>, each limited to 200 copies (
          <Ext href={ULTERIUM}>Heaven&apos;s Metal</Ext>,{" "}
          <Ext href={ULTERIUM_STORE}>Ulterium</Ext>).
        </p>
        <p>
          Neither is a big number. That&apos;s the point. Collectors care about
          the count: as Dutch record shop SJELF puts it, &quot;limited&quot;
          without a run size tells a buyer very little (
          <Ext href={SJELF}>SJELF</Ext>). An effect color plus a real number is
          something a band can do too, and our minimum is 100 records.
        </p>
      </Section>

      <Section id="splatter" title="How is splatter vinyl made?">
        <p>
          A base puck of one color goes into the press, and small amounts of a
          second color are placed on or around it by hand before the press
          closes.
        </p>
        <p>
          The press squeezes everything out to the edge, and the added color
          streaks wherever the vinyl flows (<Ext href={SONVIDEO}>Son-Vidéo</Ext>,{" "}
          <Ext href={SJELF}>SJELF</Ext>). You choose the colors. Nobody chooses
          where they land. At NORP, splatter runs on our vintage hand-operated
          Finebilt press at 190 to 200 g; our{" "}
          <Link href="/blog/finebilt-press" className={linkClass}>
            Finebilt post
          </Link>{" "}
          covers that machine.
        </p>
      </Section>

      <Section id="marble" title="How is marble vinyl made?">
        <p>
          Two or three colors of vinyl are combined in one puck and only partly
          mix as they melt, leaving swirls instead of a new blended color.
        </p>
        <p>
          The ratio between the colors decides how the record looks (
          <Ext href={SONVIDEO}>Son-Vidéo</Ext>). Heat, pressure and how the
          material sits in the press shift the pattern from copy to copy (
          <Ext href={SJELF}>SJELF</Ext>). Marble is also one of our Finebilt
          effects.
        </p>
      </Section>

      <Section id="smoke" title="What is smoke vinyl?">
        <p>
          Smoke is a translucent or light base with darker, cloudy wisps running
          through it.
        </p>
        <p>
          Like marble, it comes from colors flowing together during pressing
          without fully blending (<Ext href={SJELF}>SJELF</Ext>). It reads best
          held up to a light, which is worth knowing if you&apos;re picturing it
          on a shelf.
        </p>
      </Section>

      <Section id="pick" title="Which effect should you pick for your record?">
        <p>
          Pick the one that suits the artwork and the music, and accept that the
          finished record won&apos;t match the mock-up exactly.
        </p>
        <ul className="space-y-3 border-l-2 border-primary/30 pl-6">
          <li>
            <strong className="text-foreground">You want every copy identical:</strong>{" "}
            choose a solid or translucent color. Effects vary by design.
          </li>
          <li>
            <strong className="text-foreground">The record is quiet:</strong>{" "}
            solo piano, ambient, sparse acoustic. Some effects are more prone to
            surface noise (<Ext href={SJELF}>SJELF</Ext>), so a solid color is the
            safer call.
          </li>
          <li>
            <strong className="text-foreground">You want each copy to be one of a kind:</strong>{" "}
            splatter or marble. Say so on the product page; buyers like knowing
            theirs is unique.
          </li>
          <li>
            <strong className="text-foreground">You&apos;re splitting a run:</strong>{" "}
            an effect color for early buyers and a solid color for the rest is a
            common way to do it. Our guide to{" "}
            <Link href="/blog/how-many-records-to-press" className={linkClass}>
              how many records to press
            </Link>{" "}
            helps size each part.
          </li>
        </ul>
        <p>
          Browse the real options on our{" "}
          <Link href="/vinyl-colors" className={linkClass}>
            vinyl colors page
          </Link>
          , and treat every image there as a guide, not a promise.
        </p>
      </Section>

      <Section id="norp" title="What effect vinyl can NORP press?">
        <p>
          Solid, translucent, marble, smoke and splatter, from more than 150
          colors, on 12&quot; and 7&quot; records from 100 units.
        </p>
        <p>
          Main runs go on our Viryl WarmTone press. Splatter, glitter, eco-mix and
          marble go on the hand-operated Finebilt at 190 to 200 g, heavier than
          our 180 g standard 12&quot;. If you don&apos;t mind surprises, Random
          Color costs the same as black. Finished records take about 2 to 3
          months from approved lacquer.
        </p>
      </Section>

      <section className="mt-16" aria-labelledby="faq-heading">
        <h2
          id="faq-heading"
          className="text-3xl font-bold tracking-[-0.02em] text-foreground sm:text-4xl"
        >
          FAQ
        </h2>
        <div className="mt-8 divide-y divide-border border-y border-border">
          {post.faqs.map((faq) => (
            <div key={faq.question} className="py-6">
              <h3 className="text-xl font-bold text-foreground">{faq.question}</h3>
              <p className="mt-3 text-lg leading-relaxed text-foreground/85">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </section>

      <aside className="mt-16 rounded-2xl bg-card px-6 py-10 text-center sm:px-10">
        <h2 className="text-2xl font-bold tracking-[-0.02em] text-foreground">
          Price your color run
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground leading-relaxed">
          Pick a color or effect in the quote calculator, from 100 records.
          Questions: info@neworleansrecordpress.com or 504-975-6569.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/quote"
            className="inline-flex rounded-full bg-primary px-8 py-4 text-sm font-semibold uppercase tracking-wider text-primary-foreground transition-transform hover:scale-[1.03]"
          >
            Get a quote
          </Link>
        </div>
      </aside>
    </article>
  )
}
