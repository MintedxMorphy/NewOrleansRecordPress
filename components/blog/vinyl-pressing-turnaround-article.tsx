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

export function VinylPressingTurnaroundArticle({ post }: { post: BlogPost }) {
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
          When the clock starts, what comes before it, and what actually holds a
          record up.
        </p>
        <p className="mt-4 text-sm text-muted-foreground">
          By New Orleans Record Press ·{" "}
          <time dateTime={post.datePublished}>{formatDate(post.datePublished)}</time>
        </p>
      </header>

      <div className="space-y-6 text-lg leading-relaxed text-foreground/85">
        <p>
          At New Orleans Record Press, a vinyl run takes about 2 to 3 months from
          an approved lacquer to finished records. Before that clock starts, you
          still need a vinyl master, a cut and approved lacquer, and approved
          artwork. Most delays happen in those early steps, and you can head off
          most of them before your order ever reaches a press.
        </p>
        <p>
          The rest of this page covers how to compare turnaround quotes, what
          slows a record down, and how far ahead to book if you have a release
          date.
        </p>
      </div>

      <Section id="clock-start" title="When does the clock actually start?">
        <p>
          Every plant quotes a turnaround, but they don&apos;t all start counting
          at the same point. Ours starts at an approved lacquer. Some plants count
          from the day they have your complete audio and artwork (Precision
          Record Pressing, per{" "}
          <Ext href="https://upsound.org/en/guides/how-much-does-it-cost-to-press-vinyl/">
            UpSound
          </Ext>
          ). Others count from the day materials and payment arrive (Belu Music
          Press, per{" "}
          <Ext href="https://thevinylmap.com/pressing-plants/">The Vinyl Map</Ext>
          ). Disc Makers lists separate times for orders with and without test
          pressings (
          <Ext href="https://support.discmakers.com/hc/en-us/articles/209637777-Vinyl-Production-Turn-Times">
            Disc Makers
          </Ext>
          ).
        </p>
        <p>
          So two quotes can look weeks apart and turn out to be nearly the same,
          or the reverse. When you compare plants, ask three things:
        </p>
        <ul className="space-y-3 border-l-2 border-primary/30 pl-6">
          <li>What has to be finished and approved before the clock starts?</li>
          <li>Does the estimate include test pressings, jackets and packing?</li>
          <li>Does it include shipping to you, or end when the boxes are sealed?</li>
        </ul>
      </Section>

      <Section id="before-pressing" title="What happens before the 2 to 3 months?">
        <p>Three things have to be done before your records go into the queue:</p>
        <ul className="space-y-3 border-l-2 border-primary/30 pl-6">
          <li>
            <strong className="text-foreground">A vinyl master.</strong> Final
            mixes, track order and the gaps between songs. If you don&apos;t have
            a mastering engineer, we can arrange mastering.
          </li>
          <li>
            <strong className="text-foreground">An approved lacquer.</strong>{" "}
            Your master gets cut into a lacquer, and our estimate starts once
            it&apos;s approved. We can arrange the cutting too.
          </li>
          <li>
            <strong className="text-foreground">Approved artwork.</strong> Labels
            and jackets go through proofing. Start from our{" "}
            <Link href="/resources#templates" className={linkClass}>
              artwork templates
            </Link>{" "}
            so the sizes are right the first time.
          </li>
        </ul>
        <p>
          How long these take depends on you and your engineer more than on us. A
          band with finished, sequenced masters and print-ready files is weeks
          ahead of a band still arguing about the track order.
        </p>
      </Section>

      <Section id="delays" title="What causes delays?">
        <p>
          <strong className="text-foreground">Artwork that isn&apos;t print-ready.</strong>{" "}
          We need layered PSD, AI or PDF files at 300 to 600 DPI with fonts
          outlined. A flattened JPEG, PNG, TIFF or GIF gets sent back. Each extra
          round of proofs costs a $50 re-proof fee, plus the days it takes to fix
          and resend. If you&apos;d rather we build or fix the files, design is
          $50 an hour with a one-hour minimum.
        </p>
        <p>
          <strong className="text-foreground">Changing the audio after the cut.</strong>{" "}
          A lacquer is a physical groove. A new sequence, a new mix or a fixed
          fade means a new cut. Lock the track order before anything gets cut.
        </p>
        <p>
          <strong className="text-foreground">Sides that run too long.</strong> A
          12&quot; side at 33⅓ RPM tops out around 23 minutes, and sounds best at
          up to about 18 (Atomic Disc, per{" "}
          <Ext href="https://artistuncut.com/vinyl-for-indie-artists-2026-pressing-costs-timelines/">
            ArtistUncut
          </Ext>
          ). If your album doesn&apos;t fit, you&apos;re choosing between cuts and
          a double LP. Make that call before mastering, not after.
        </p>
        <p>
          <strong className="text-foreground">Slow approvals.</strong> Every proof
          and every lacquer approval waits on a yes. Pick one person who can sign
          off for the whole band. If that person is on tour without a turntable,
          sort it out before the order goes in.
        </p>
        <p>
          <strong className="text-foreground">Variants and upgrades.</strong> Some
          plants say heavier vinyl, color effects and gatefold jackets add time (
          <Ext href="https://support.discmakers.com/hc/en-us/articles/209637777-Vinyl-Production-Turn-Times">
            Disc Makers
          </Ext>
          ), and that several color variants in one order can add more (
          <Ext href="https://www.gottagrooverecords.com/release-date-planning/">
            Gotta Groove Records
          </Ext>
          ). If you&apos;re picking from our{" "}
          <Link href="/vinyl-colors" className={linkClass}>
            vinyl colors
          </Link>{" "}
          or planning more than one variant, ask how it changes your estimate
          before you set a date.
        </p>
        <p>
          <strong className="text-foreground">Busy seasons.</strong> Record Store
          Day and the run-up to the holidays push queues back across the industry
          (
          <Ext href="https://music.loop.fans/learn/how-to-press-vinyl-records-independent-artist">
            Loop Fans
          </Ext>
          ). In the UK and Europe, the fourth quarter is the peak and January and
          February are usually the quickest months (
          <Ext href="https://music.co.uk/get-heard/uk-releasing-marketing/releasing-on-vinyl-in-2026-uk-pressing-plants-compared-16729.html">
            music.co.uk
          </Ext>
          ).
        </p>
      </Section>

      <Section id="how-far-ahead" title="How far ahead should you book for a release date?">
        <p>Count backward from the date:</p>
        <ol className="list-decimal space-y-3 pl-6">
          <li>Your release or show date.</li>
          <li>
            Minus shipping time to you, and on to your distributor or pre-order
            buyers.
          </li>
          <li>Minus about 2 to 3 months for pressing at NORP.</li>
          <li>
            Minus the time to master, cut and approve the lacquer, and finish the
            artwork.
          </li>
          <li>Minus a few weeks of slack for the delays above.</li>
        </ol>
        <p>
          If your masters aren&apos;t done yet, that usually lands about four to
          six months out, which is the same window{" "}
          <Ext href="https://music.loop.fans/learn/how-to-press-vinyl-records-independent-artist">
            Loop Fans
          </Ext>{" "}
          recommends for booking a plant. Don&apos;t announce a date or open
          pre-orders until the plant has confirmed the schedule.
        </p>
        <p>
          Short on time? Put the digital release out on schedule and ship the
          vinyl when it&apos;s ready. Many UK indie artists already release vinyl
          6 to 12 weeks after streaming (
          <Ext href="https://music.co.uk/get-heard/uk-releasing-marketing/releasing-on-vinyl-in-2026-uk-pressing-plants-compared-16729.html">
            music.co.uk
          </Ext>
          ). A later vinyl date beats a missed one.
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
          Have a date in mind?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground leading-relaxed">
          Get an itemized quote, then tell us your target date. We&apos;ll tell
          you whether it works. Questions: info@neworleansrecordpress.com or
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
