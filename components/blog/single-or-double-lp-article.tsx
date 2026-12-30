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

const RHINO = "https://media.rhino.com/press-release/break-cycle"
const APPLE = "https://music.apple.com/us/album/break-the-cycle/263065030"
const WIKI = "https://en.wikipedia.org/wiki/Break_the_Cycle"
const RARE_FORM = "https://www.rareformmastering.com/mixing-vinyl"
const STOCKHOLM = "https://www.stockholmmastering.se/mastering-for-vinyl/"
const MYSTERY_ROOM =
  "https://www.mysteryroommastering.com/vinyl-mastering-timing-guidelines/"

export function SingleOrDoubleLpArticle({ post }: { post: BlogPost }) {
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
          Add up the vinyl track list, not the streaming one. Then decide how
          much level and bass you&apos;re willing to trade for one disc.
        </p>
        <p className="mt-4 text-sm text-muted-foreground">
          By New Orleans Record Press ·{" "}
          <time dateTime={post.datePublished}>{formatDate(post.datePublished)}</time>
        </p>
      </header>

      <div className="space-y-6 text-lg leading-relaxed text-foreground/85">
        <p>
          A vinyl album fits on one 12-inch LP at 33⅓ RPM if it runs up to
          about 36 minutes for a full-level cut, or about 44 minutes with a
          quieter one. Past that, the record gives up level and bass, so a long
          or loud album belongs on a double LP. New Orleans Record Press (NORP),
          a vinyl pressing plant in New Orleans, Louisiana, presses both.
        </p>
      </div>

      <Section
        id="culture"
        title="Why is Staind's Break the Cycle news for anyone planning an LP?"
      >
        <p>
          Because a 7x platinum album is getting its first vinyl pressing 25
          years late, and the label chose one disc for a record that runs well
          over 50 minutes.
        </p>
        <p>
          Rhino announced that <em>Break the Cycle</em>, Staind&apos;s 2001
          album, comes out on LP for the first time on January 29, 2027: a
          single LP on 140 g black vinyl in a single-pocket jacket with a
          two-page insert. Side one carries seven songs. Side two carries the
          other six plus a live version of &quot;Outside&quot; (
          <Ext href={RHINO}>Rhino</Ext>). Rhino says the push came from fans,
          including a younger audience that found the band through TikTok.
        </p>
        <p>
          Here&apos;s the side math. Using the album&apos;s published track
          lengths (<Ext href={APPLE}>Apple Music</Ext>), side one runs about 26
          minutes 20 seconds. Side two&apos;s six studio songs come to about 24
          and a half minutes, and the live &quot;Outside&quot; was 5:40 on
          earlier international editions (<Ext href={WIKI}>Wikipedia</Ext>).
          That puts side two near 30 minutes.
        </p>
        <p>
          We haven&apos;t heard the pressing, and it isn&apos;t out yet. The
          point isn&apos;t whether Rhino got it right. It&apos;s that every
          long album hits the same choice: one disc at a lower level, or two
          discs at full level. A major label with a 7x platinum record had to
          make that call. So will you.
        </p>
      </Section>

      <Section
        id="how-long"
        title="How long can a vinyl album be on one LP?"
      >
        <p>
          About 36 minutes at full level, about 44 at a reduced level, and a
          little more if the music is quiet or light on bass.
        </p>
        <p>
          Those totals are two sides of the per-side figures that mastering
          engineers publish for a 12&quot; at 33⅓.{" "}
          <Ext href={RARE_FORM}>Rare Form Mastering</Ext> says a pop or rock
          side sounds great up to about 18 to 20 minutes, that 22 is pushing
          it, and that 24 is really the max. Longer sides can be cut, but at a
          lower level and with less bass.{" "}
          <Ext href={STOCKHOLM}>Stockholm Mastering</Ext> gives 18 minutes as
          optimal and 22 to 23 as usually possible with compromises.{" "}
          <Ext href={MYSTERY_ROOM}>Mystery Room Mastering</Ext> rates 22 to 24
          minutes as fair and anything over 24 as not recommended.
        </p>
        <p>
          The reason is physical. A side has a fixed amount of space. More
          minutes means grooves packed closer together, and closer grooves
          can&apos;t swing as wide, so the cut has to be quieter and carry less
          low end.
        </p>
      </Section>

      <Section
        id="decide"
        title="Should my album be a single LP or a double LP?"
      >
        <p>
          Go by the total running time of the vinyl version, then adjust for
          how loud and bass-heavy the music is.
        </p>
        <ul className="space-y-3 border-l-2 border-primary/30 pl-6">
          <li>
            <strong className="text-foreground">Up to about 36 minutes:</strong>{" "}
            single LP, no real compromise. Sides of 18 minutes or less leave
            the cutting engineer room for level and bass.
          </li>
          <li>
            <strong className="text-foreground">About 36 to 44 minutes:</strong>{" "}
            single LP, slightly quieter. Fine for most rock, folk, jazz and
            singer-songwriter records. Keep the two sides close in length.
          </li>
          <li>
            <strong className="text-foreground">About 44 to 48 minutes:</strong>{" "}
            a judgment call. Quiet or acoustic material can still go on one
            disc. A loud, bass-heavy record will sound noticeably thinner.
          </li>
          <li>
            <strong className="text-foreground">Over about 48 minutes:</strong>{" "}
            double LP, or take a song off the vinyl and put it on the download
            card.
          </li>
        </ul>
        <p>
          Hip-hop, electronic and heavy music need the most groove space, so
          move them down a bracket. A 40-minute record built on sub-bass may
          be better as a double than a 46-minute acoustic one.
        </p>
      </Section>

      <Section
        id="bonus"
        title="Do bonus tracks and gaps count toward side length?"
      >
        <p>
          Yes. Everything from the first groove to the last song counts,
          including silence between songs, hidden tracks and anything added for
          the vinyl edition.
        </p>
        <p>
          This is where long albums usually go over. The streaming version
          runs 44 minutes, then a bonus track or a live cut goes on the end of
          side two, and that side jumps past 25 minutes. <em>Break the
          Cycle</em> is the example: the 13 studio songs come to about 51
          minutes, and the live track adds almost 6 more to the side that was
          already the shorter one.
        </p>
        <p>
          Time the vinyl track list in your session or editor, gaps included,
          before you ask for a quote. That number decides whether you&apos;re
          pricing one disc or two.
        </p>
      </Section>

      <Section
        id="sequence"
        title="How do you split a long album across two sides?"
      >
        <p>
          Make the sides as even as you can, open each side with the loudest
          or most important songs, and put quieter songs near the label.
        </p>
        <p>
          Rare Form notes that the outer part of a record sounds best, and that
          distortion rises and treble falls as the groove nears the center (
          <Ext href={RARE_FORM}>Rare Form Mastering</Ext>). A ballad can
          live there. Your loudest single shouldn&apos;t.
        </p>
        <p>
          Stockholm Mastering says uneven sides are usually fine if both are
          under the recommended length, but long sides should both be kept as
          short as possible (<Ext href={STOCKHOLM}>Stockholm Mastering</Ext>).
          If your digital running order puts the split in an awkward place,
          you can change the order for the vinyl edition. Plenty of albums do.
        </p>
      </Section>

      <Section
        id="double-cost"
        title="What does a double LP change besides the price?"
      >
        <p>
          Twice the setup, twice the vinyl per copy, a bigger jacket, and four
          sides to sequence instead of two.
        </p>
        <p>
          Each side needs its own lacquer and stamper, so a double LP means
          four of each and a test pressing with two discs. At our standard
          180 g, each copy carries 360 g of vinyl. The jacket usually becomes a
          gatefold or a wider spine, which changes the artwork template too.
        </p>
        <p>
          The upside is room. Four sides of 12 to 14 minutes cut at full level
          with full bass, and a double LP can even play at 45 RPM if each side
          stays under about 15 minutes. Our guide to{" "}
          <Link href="/blog/33-or-45-rpm" className={linkClass}>
            33 or 45 RPM
          </Link>{" "}
          covers that trade. If your release is shorter than an album, see{" "}
          <Link href="/blog/7-inch-vs-12-inch" className={linkClass}>
            7-inch or 12-inch
          </Link>
          .
        </p>
      </Section>

      <Section id="norp" title="Does NORP press single and double LPs?">
        <p>
          Yes. We press 12&quot; records from 100 units, at a standard weight of
          180 g, and finished records take about 2 to 3 months from approved
          lacquer.
        </p>
        <p>
          Mastering and lacquer cutting can be arranged through us, which
          matters most on a long album, because the cutting engineer is the one
          who decides how far a side can stretch. Price a single LP and a
          double LP side by side before you commit to either.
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
          Price one disc and two
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground leading-relaxed">
          Run a single LP and a double LP through the quote calculator, from 100
          records. Questions about side length? Reach us at
          info@neworleansrecordpress.com or 504-975-6569.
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
