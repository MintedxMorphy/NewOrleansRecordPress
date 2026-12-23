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

const HERITAGE =
  "https://entertainment.ha.com/itm/music-memorabilia/recordings/bob-ludwig-personally-owned-led-zeppelin-ii-hot-mix-stereo-test-pressing-lp-vinyl-record-atlantic-sd/a/7383-26423.s"
const LZNEWS =
  "https://ledzepnews.com/2024/12/04/bob-ludwigs-led-zeppelin-ii-hot-mix-test-pressing-sold-for-35000/"
const RECORDZ = "https://recordz.app/learn/what-is-a-test-pressing"
const DISCOGS =
  "https://support.discogs.com/hc/en-us/articles/360005006654-Database-Guidelines-6-Format"

export function VinylTestPressingArticle({ post }: { post: BlogPost }) {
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
          The last chance to catch a problem before hundreds of copies exist.
        </p>
        <p className="mt-4 text-sm text-muted-foreground">
          By New Orleans Record Press ·{" "}
          <time dateTime={post.datePublished}>{formatDate(post.datePublished)}</time>
        </p>
      </header>

      <div className="space-y-6 text-lg leading-relaxed text-foreground/85">
        <p>
          On a vinyl test pressing, check the track order, side splits and runout
          etching, play every side on more than one turntable, including a cheap
          one, and flag any noise that repeats in the same spot on every copy. At
          New Orleans Record Press (NORP), a vinyl pressing plant in New Orleans,
          Louisiana, most artists order five and review them in two to three days.
        </p>
      </div>

      <Section id="ludwig" title="Why does a test pressing matter that much?">
        <p>
          Because it is the last point where fixing a record costs days instead of
          a whole run. The most famous example is Led Zeppelin II.
        </p>
        <p>
          In 1969 mastering engineer Bob Ludwig cut the album hot. According to{" "}
          <Ext href={HERITAGE}>Heritage Auctions</Ext>, that cut was pulled
          because of its levels: on an inexpensive turntable it could cause
          playback errors. The album was recut with less dynamic range, and early
          copies of the original cut became one of the most hunted pressings in
          rock (<Ext href={LZNEWS}>Led Zeppelin News</Ext>).
        </p>
        <p>
          Ludwig&apos;s own test pressing, on blank white labels and in a sleeve
          with handwritten notes, sold at Heritage on December 3, 2024 for
          $35,000. Fourteen people bid on it.
        </p>
        <p>
          Two lessons for anyone pressing a record now. First, a test pressing
          played only on good gear can hide a problem your fans will find on
          theirs. Second, the test pressing is part of your record&apos;s story.
          Keep a couple.
        </p>
      </Section>

      <Section id="what-is" title="What is a test pressing?">
        <p>
          It is a small batch of records pressed from your new stampers before the
          full run, so you can approve them. Nothing goes into production until
          you say yes.
        </p>
        <p>
          The test pressings come from the same metal parts that will press your
          whole order. That makes them a check on the cut, the plating and the
          pressing. They are not a chance to remix or remaster: the audio should be
          final before it is cut (<Ext href={RECORDZ}>Recordz</Ext>).
        </p>
      </Section>

      <Section id="before-playing" title="What should I check before I play it?">
        <p>
          Look before you listen. Have your final track list and master files next
          to you.
        </p>
        <ul className="space-y-3 border-l-2 border-primary/30 pl-6">
          <li>
            <strong className="text-foreground">Runout etching.</strong> The
            catalog number and side letters in the dead wax should match what you
            sent. If you asked for a custom message, check the spelling.
          </li>
          <li>
            <strong className="text-foreground">Side splits.</strong> Side A
            songs on side A, side B songs on side B.
          </li>
          <li>
            <strong className="text-foreground">Track gaps.</strong> You can see
            the bands between songs. Count them against your track list.
          </li>
        </ul>
      </Section>

      <Section id="listen" title="What should I listen for on a test pressing?">
        <p>
          Noise or distortion that shows up in the same place on every copy. That
          points to the cut or the metal parts, and it will be on every record in
          the run.
        </p>
        <p>
          Play one copy all the way through, both sides, without skipping ahead.
          Every time something bothers you, write down the side, track and time.
          Then cue the other copies to those exact spots. If a click is on one copy
          only, it belongs to that copy, not the stamper (
          <Ext href={RECORDZ}>Recordz</Ext>). That&apos;s the reason to order
          several.
        </p>
        <p>Things worth flagging:</p>
        <ul className="space-y-3 border-l-2 border-primary/30 pl-6">
          <li>A pop, tick or burst of noise at the same time on every copy.</li>
          <li>
            Harsh, splashy &quot;s&quot; sounds or distortion on loud passages,
            especially in the last song of a side, where the groove runs slowest.
          </li>
          <li>A skip or a jump in the same place on more than one copy.</li>
          <li>The wrong version of a song, a missing fade or a clipped ending.</li>
          <li>
            Anything that sounds clearly different from the master you approved.
          </li>
        </ul>
        <p>
          Things that usually aren&apos;t a fault: a little surface noise, and a
          single click on one copy. Ask us before you reject a test over either.
        </p>
      </Section>

      <Section id="turntables" title="Do I need more than one turntable?">
        <p>
          Yes. Play your tests on at least two setups, and make one of them the
          kind of player your fans actually own.
        </p>
        <p>
          A hot cut that tracks fine on a heavy, well-set-up deck can jump on a
          lightweight suitcase player. That is the Led Zeppelin II problem. If a
          loud passage skips on the cheap deck but not the good one, tell us, and
          talk to your mastering engineer about whether to give up a little level.
        </p>
        <p>
          It works the other way too. A worn stylus or a tracking force set too
          light will make a good record sound broken. Before you report
          distortion, play the same spot on the other turntable.
        </p>
      </Section>

      <Section id="how-long" title="How long should a test pressing review take?">
        <p>
          Two to three days. You can take longer, but your whole order waits
          until you answer.
        </p>
        <p>
          Our 2 to 3 month estimate is measured from an approved lacquer, and test
          approval is one of the yeses inside it. A test pressing that sits in a
          tour van for three weeks moves your finished records back by three
          weeks. See{" "}
          <Link href="/blog/vinyl-pressing-turnaround" className={linkClass}>
            how long it takes to press vinyl
          </Link>{" "}
          for the rest of the timeline.
        </p>
        <p>
          Pick one person to sign off for the band or label, and give them the
          tests, the master and a deadline. Five people with five opinions is how
          a three-day review turns into a month.
        </p>
      </Section>

      <Section id="report" title="How do I report a problem?">
        <p>
          In writing, with locations. &quot;Side B, track 2, at 1:47, a loud pop on
          all five copies, on two turntables&quot; gets fixed. &quot;Side B sounds
          off&quot; starts a long email thread.
        </p>
        <p>
          For each issue, include the side, track, time, how many copies have it
          and which turntables you used. If the master already has the problem,
          the fix is in mastering, not at the press, so compare against your files
          first.
        </p>
      </Section>

      <Section id="keep" title="Should I keep my test pressings?">
        <p>
          Keep at least one. A test pressing documents the moment the record was
          approved, and collectors pay for that kind of story. Ludwig&apos;s sold
          with the sleeve he wrote on.
        </p>
        <p>
          If you plan to give extras to DJs or sell them to fans, write the date,
          the catalog number and a signature on the sleeve. A blank label proves
          nothing on its own: Discogs lists a copy as a test pressing only when it
          is clearly marked as one (<Ext href={DISCOGS}>Discogs</Ext>). Your notes
          are what make it more than a plain white record.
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
          Ready to hear your record on wax?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground leading-relaxed">
          Get an itemized quote and tell us how many test pressings you want.
          Curious who&apos;s doing the pressing? Read{" "}
          <Link href="/story" className={linkClass}>
            our story
          </Link>
          . Questions: info@neworleansrecordpress.com or 504-975-6569.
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
