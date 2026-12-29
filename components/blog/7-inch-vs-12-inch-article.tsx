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

const LEGACY =
  "https://www.legacyrecordings.com/2026/12/19/queen-deliver-a-stunning-remake-of-their-christmas-classic-thank-god-its-christmas-again/"
const OFFICIAL_CHARTS =
  "https://www.officialcharts.com/charts/vinyl-singles-chart/20261225/897/"
const RARE_FORM = "https://www.rareformmastering.com/mixing-vinyl"
const TRUTONE =
  "http://www.trutonemastering.com/vinyl-mastering/preparing-your-project-for-cutting-vinyl/"

export function SevenInchVsTwelveInchArticle({ post }: { post: BlogPost }) {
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
          The longest side decides the size. Then decide what kind of object you
          want fans to hold.
        </p>
        <p className="mt-4 text-sm text-muted-foreground">
          By New Orleans Record Press ·{" "}
          <time dateTime={post.datePublished}>{formatDate(post.datePublished)}</time>
        </p>
      </header>

      <div className="space-y-6 text-lg leading-relaxed text-foreground/85">
        <p>
          Choose a 7-inch vinyl record at 45 RPM when each side is one song of
          about 5 minutes or less. Choose a 12-inch when any side runs longer,
          when the record needs to play loud, or when you want a full-size
          jacket. New Orleans Record Press (NORP), a vinyl pressing plant in New
          Orleans, Louisiana, presses both sizes from 100 units.
        </p>
      </div>

      <Section id="culture" title="Why did a Queen 7-inch top the UK vinyl chart at Christmas?">
        <p>
          Because a small, limited single sold as an event still moves people to
          buy a record, even when the song has been streaming for 40 years.
        </p>
        <p>
          Queen&apos;s Roger Taylor and Brian May reworked their 1984 single
          &quot;Thank God It&apos;s Christmas&quot; this year, adding real drums,
          guitars and backing vocals around Freddie Mercury&apos;s original
          vocal. Sony released it digitally in November, then issued a strictly
          limited 7&quot; on December 18, sold only through the official Queen
          store, with an edit of the track on one side and the full-length
          version on the other (<Ext href={LEGACY}>Legacy Recordings</Ext>).
        </p>
        <p>
          That 7&quot; went straight in at No. 1 on the UK&apos;s Official Vinyl
          Singles Chart for Christmas week, ahead of Wham!&apos;s &quot;Last
          Christmas&quot; (<Ext href={OFFICIAL_CHARTS}>Official Charts</Ext>).
        </p>
        <p>
          Two things in that release are worth copying at any scale. The 7&quot;
          was sold direct, as a limited object, not as the main way to hear the
          song. And the edit-plus-full-version layout solves the most common
          7&quot; problem: a song that runs a little too long.
        </p>
      </Section>

      <Section id="side-length" title="How much music fits on a 7-inch vs a 12-inch?">
        <p>
          About 5 minutes a side on a 7&quot; at 45 RPM, and about 18 minutes a
          side on a 12&quot; at 33⅓, at a standard cutting level.
        </p>
        <p>
          Those figures come from{" "}
          <Ext href={RARE_FORM}>Rare Form Mastering&apos;s side-length guide</Ext>
          . The full ranges:
        </p>
        <ul className="space-y-3 border-l-2 border-primary/30 pl-6">
          <li>
            <strong className="text-foreground">7&quot; at 45:</strong> hot
            level up to about 4 minutes, standard up to about 5, somewhat lower
            up to about 6.
          </li>
          <li>
            <strong className="text-foreground">7&quot; at 33⅓:</strong>{" "}
            standard up to about 6 minutes, low level up to about 7.
          </li>
          <li>
            <strong className="text-foreground">12&quot; at 45:</strong> hot up
            to about 9 minutes, standard up to about 15.
          </li>
          <li>
            <strong className="text-foreground">12&quot; at 33⅓:</strong> single
            or DJ level up to about 6 minutes, standard up to about 18, lower
            levels up to about 22.
          </li>
        </ul>
        <p>
          Time the longest side, including the gaps between songs. That number
          decides the size more than the song count does. For the speed half of
          the decision, see{" "}
          <Link href="/blog/33-or-45-rpm" className={linkClass}>
            33 or 45 RPM
          </Link>
          .
        </p>
      </Section>

      <Section id="too-long" title="What if my song is too long for a 7-inch?">
        <p>
          You have three options: cut an edit, drop the 7&quot; to 33⅓ and
          accept a quieter cut, or move the release to a 12&quot;.
        </p>
        <ul className="space-y-3 border-l-2 border-primary/30 pl-6">
          <li>
            <strong className="text-foreground">An edit on Side A:</strong> the
            Queen layout. A tight edit on the A-side, and the full version on
            the B-side if it fits, or on the download card if it doesn&apos;t.
          </li>
          <li>
            <strong className="text-foreground">33⅓ on a 7&quot;:</strong> buys
            you a minute or two, but the groove moves slower and the cut is
            quieter. Fine for a quiet acoustic song, a poor fit for a loud one.
          </li>
          <li>
            <strong className="text-foreground">A 12&quot; at 45:</strong> a
            6- to 9-minute side fits at a hot level. TruTone Mastering
            recommends 45 for 12&quot; dance records of 9 minutes or less a side
            (<Ext href={TRUTONE}>TruTone Mastering</Ext>).
          </li>
        </ul>
        <p>
          What doesn&apos;t work is squeezing a 7-minute rock song onto a 7&quot;
          at 45 and hoping. It gets cut quiet, or it distorts near the label.
        </p>
      </Section>

      <Section id="twelve-single" title="When should a single go on a 12-inch?">
        <p>
          When it has to play loud with heavy bass, as with dance, hip-hop and
          DJ records, or when the artwork matters as much as the song.
        </p>
        <p>
          A short side on a big disc leaves the cutting engineer room for wide,
          loud grooves. That&apos;s why Rare Form lists a separate single or DJ
          level for 12&quot; sides of about 6 minutes (
          <Ext href={RARE_FORM}>Rare Form Mastering</Ext>), shorter than
          its hot-level limit of about 12.
        </p>
        <p>
          A 12&quot; jacket is also 12 by 12 inches, nearly three times the area
          of a 7&quot; sleeve. If your release is really an art piece with a
          song attached, the bigger canvas can be worth it.
        </p>
      </Section>

      <Section id="seven-best" title="When is a 7-inch the better choice?">
        <p>
          For a two-song single, a split with another band, or a limited record
          for the merch table or your own store.
        </p>
        <p>
          A 7&quot; is small, light and easy to mail. It works as a teaser
          before an album, or as a limited run sold direct, the way Queen sold
          theirs. It also asks less of a fan: one song a side, and a lower price
          than an LP.
        </p>
        <p>
          If you&apos;re unsure how many to make, our guide to{" "}
          <Link href="/blog/how-many-records-to-press" className={linkClass}>
            how many records to press first
          </Link>{" "}
          applies to 7&quot; runs too.
        </p>
      </Section>

      <Section id="cost" title="Is a 7-inch cheaper to press than a 12-inch?">
        <p>
          Per copy, usually, because it uses less vinyl and smaller packaging.
          On a short run the gap is smaller than people expect.
        </p>
        <p>
          Both sizes still need a lacquer and stampers for each side, plus test
          pressings and labels. On a run of 100, those setup steps are a large
          share of the bill whatever the size. Price both formats side by side
          before you decide on cost alone.
        </p>
      </Section>

      <Section id="norp" title="What sizes does NORP press?">
        <p>
          12&quot; and 7&quot; records, from 100 units. Our standard 12&quot;
          weight is 180 g.
        </p>
        <p>
          Mastering, lacquer cutting, plating, labels, jackets and packaging can
          be arranged through us. Finished records take about 2 to 3 months from
          approved lacquer. Artwork templates are on our{" "}
          <Link href="/resources#templates" className={linkClass}>
            resources page
          </Link>
          ; send layered PSD, AI or PDF files at 300 to 600 DPI with fonts
          outlined.
        </p>
        <p>
          We don&apos;t list a 10&quot;. If your release has to be a 10-inch,
          we&apos;re not the plant for it.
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
          Price a 7-inch and a 12-inch
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground leading-relaxed">
          Run both sizes through the quote calculator, from 100 records. Questions
          about side length? Reach us at info@neworleansrecordpress.com or
          504-975-6569.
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
