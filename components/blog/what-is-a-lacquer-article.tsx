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

const REVOX =
  "https://revox.com/en-us/products/pink-floyd-animals-limited-edition-master-record"
const REVOX_STD = "https://revox.com/en-us/products/pink-floyd-animals-master-record"
const STEREONET =
  "https://www.stereonet.com/news/pigs-on-the-reel-revox-goes-back-to-pink-floyds-animals-masters"
const PURE_ANALOGUE = "https://pure-analogue.com/the-lacquer-disc/"
const VRMA =
  "https://americansongwriter.com/songwriter-u-how-vinyl-is-made-from-the-vinyl-record-manufacturers-association/"
const DISCARDED =
  "https://sites.google.com/view/myvinyldiscography/vinyl-research/lacquers-dmm"
const BILLBOARD = "https://www.billboard.com/pro/what-apollo-masters-fire-means-for-vinyl-market/"
const STEREOPHILE =
  "https://www.stereophile.com/content/analog-corner-297-van-den-hul-grail-se-phono-preamplifier-saec-we-4700-tonearm"
const CRAFT =
  "https://craftrecordings.com/blogs/news/originaljazzclassicsmilesdavisjohncoltranevinceguaraldi"

export function WhatIsALacquerArticle({ post }: { post: BlogPost }) {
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
          Revox is selling one for $698. Yours gets used up in plating.
        </p>
        <p className="mt-4 text-sm text-muted-foreground">
          By New Orleans Record Press ·{" "}
          <time dateTime={post.datePublished}>{formatDate(post.datePublished)}</time>
        </p>
      </header>

      <div className="space-y-6 text-lg leading-relaxed text-foreground/85">
        <p>
          A vinyl lacquer is the first physical copy of your record: an aluminum
          disc coated in soft nitrocellulose that a cutting engineer carves your
          music into on a lathe. Most pressed records start as one. At New Orleans
          Record Press (NORP), a vinyl pressing plant in New Orleans, Louisiana, we
          arrange the cut, so you send audio files, not a lacquer.
        </p>
      </div>

      <Section id="revox" title="Why is Revox selling a Pink Floyd lacquer?">
        <p>
          Because almost nobody outside a cutting room or plating shop ever hears
          one. For the 50th anniversary of Pink Floyd&apos;s <em>Animals</em>, the
          German hi-fi company Revox is selling the album cut straight onto
          lacquer instead of pressed on vinyl.
        </p>
        <p>
          Each Master Record is cut in real time onto a Japanese MDC lacquer, from
          an analog copy of the original 1976 tapes played on a Studer A80 and cut
          on a Neumann lathe. The standard version is $698 (
          <Ext href={REVOX_STD}>Revox</Ext>). A $1,698 limited edition of 100 puts
          side A and side B on two separate blanks, because one face of every blank
          is slightly better than the other and is marked with a notch at the
          factory (<Ext href={REVOX}>Revox</Ext>,{" "}
          <Ext href={STEREONET}>StereoNET</Ext>). They ship January 22, 2027.
        </p>
        <p>
          As Revox puts it, these discs are normally only a &quot;mother&quot; for
          pressed records and never end up on a turntable. That is a collector&apos;s
          curiosity for Pink Floyd. For your record it&apos;s simply step one.
        </p>
      </Section>

      <Section id="made-of" title="What is a vinyl lacquer made of?">
        <p>
          Polished aluminum with a coat of nitrocellulose lacquer. LPs are cut on
          14-inch blanks, EPs on 10-inch, and singles on smaller ones (
          <Ext href={PURE_ANALOGUE}>Pure Analogue</Ext>).
        </p>
        <p>
          The lathe engraves the groove into the coating with a sapphire or diamond
          stylus, according to the Vinyl Record Manufacturers Association (
          <Ext href={VRMA}>VRMA, via American Songwriter</Ext>). Blank makers only
          guarantee a flawless surface on one face, so each side of your record
          normally gets its own blank (<Ext href={PURE_ANALOGUE}>Pure Analogue</Ext>
          ). That is the notch Revox is talking about.
        </p>
      </Section>

      <Section id="after-cut" title="What happens to the lacquer after it's cut?">
        <p>
          It goes to plating and doesn&apos;t come back. The metal parts made from
          it are what actually press your records.
        </p>
        <p>
          The plater cleans the lacquer, sprays it with silver and grows a layer of
          nickel on it in an electrified bath. Peeled off, that nickel is a mirror
          image of the lacquer with raised ridges instead of grooves (
          <Ext href={VRMA}>VRMA</Ext>). After plating, the lacquer itself is
          usually discarded because it&apos;s too fragile to reuse (
          <Ext href={DISCARDED}>My Vinyl Discography</Ext>).
        </p>
        <p>
          How many generations of metal follow depends on the job:
        </p>
        <ul className="space-y-3 border-l-2 border-primary/30 pl-6">
          <li>
            <strong className="text-foreground">One-step.</strong> That first
            nickel part becomes the stamper. It&apos;s cheaper for short runs, but if
            the stamper is damaged or sounds wrong, the lacquer has to be recut and
            plated again.
          </li>
          <li>
            <strong className="text-foreground">Two-step.</strong> A
            &quot;mother&quot; is made from the first part, and the mother can make
            more stampers.
          </li>
          <li>
            <strong className="text-foreground">Three-step.</strong> The first part
            is kept as a &quot;father&quot; that can make several mothers. It&apos;s
            usually used for very large runs.
          </li>
        </ul>
        <p>
          The VRMA puts a stamper&apos;s life at roughly 1,000 press cycles. For a
          run of a few hundred, ask your plant which process your job uses and what
          happens if a part fails.
        </p>
      </Section>

      <Section id="play" title="Can you play a vinyl lacquer?">
        <p>
          A few times, and it wears out fast. That&apos;s why production lacquers
          are never played.
        </p>
        <p>
          The coating is soft enough that each play does real damage, so a lacquer
          can only be listened to a couple of times (
          <Ext href={PURE_ANALOGUE}>Pure Analogue</Ext>). The disc Revox is selling
          is a fragile object, not a better LP. Your checkpoint for hearing the cut
          is the{" "}
          <Link href="/blog/vinyl-test-pressing" className={linkClass}>
            test pressing
          </Link>
          , pressed from the real metal parts, which you can play as often as you
          like.
        </p>
      </Section>

      <Section id="days" title="Why does a lacquer have to be plated within days?">
        <p>
          Because the coating slowly springs back and reacts to temperature, so a
          cut lacquer has to be plated within a few days (
          <Ext href={PURE_ANALOGUE}>Pure Analogue</Ext>).
        </p>
        <p>
          It is also easy to damage, and any flaw carries into the metal and onto
          every record pressed from it. In practice, the cut gets scheduled for when
          plating is ready for it. Don&apos;t ask an engineer to cut lacquers
          &quot;so they&apos;re ready&quot; weeks before your plant can take them. A
          lacquer that sits gets recut.
        </p>
      </Section>

      <Section id="who-makes" title="Who makes lacquer blanks?">
        <p>
          Very few companies. The blanks under Revox&apos;s <em>Animals</em> come
          from MDC in Japan.
        </p>
        <p>
          In February 2020, a fire destroyed the Apollo Masters factory in Banning,
          California, which Billboard described as the only lacquer manufacturer in
          the U.S. (<Ext href={BILLBOARD}>Billboard</Ext>). Stereophile reported
          that this left MDC as the world&apos;s only remaining lacquer maker (
          <Ext href={STEREOPHILE}>Stereophile</Ext>). The same report noted the one
          way around lacquer: direct metal mastering (DMM), which cuts straight into
          metal. DMM has its own trade-offs, and it deserves its own post.
        </p>
        <p>
          The practical point: a blank is a scarce, single-use part. A ruined cut
          costs a blank, lathe time and days on your schedule.
        </p>
      </Section>

      <Section id="need-one" title="Do I need to order a lacquer myself?">
        <p>
          No. You deliver a vinyl-ready master, and the lacquer is cut from it.
        </p>
        <p>
          Through NORP you can arrange mastering, lacquer cutting and plating along
          with the pressing, so you don&apos;t have to coordinate three shops. We
          press 12&quot; and 7&quot; records, and our turnaround is about 2 to 3
          months from approved lacquer to finished product. Here&apos;s{" "}
          <Link href="/blog/vinyl-pressing-turnaround" className={linkClass}>
            how long it takes to press vinyl
          </Link>{" "}
          and where the time goes.
        </p>
        <p>
          The parts you control come before and after the cut: deliver final,
          vinyl-specific audio once, and review your test pressings promptly when
          they arrive.
        </p>
      </Section>

      <Section id="credits" title="What do lacquer cutting credits tell you?">
        <p>
          Who shaped the sound of the record you&apos;re holding. Collectors read
          them closely.
        </p>
        <p>
          The new Original Jazz Classics edition of Vince Guaraldi&apos;s{" "}
          <em>A Charlie Brown Christmas</em>, out this season, lists all-analog
          mastering from the original tapes and a cut by Matthew Lutthans at The
          Mastering Lab (<Ext href={CRAFT}>Craft Recordings</Ext>). Sixty-one
          years in, the cutting engineer is still part of the pitch.
        </p>
        <p>
          Put your cutting engineer on your jacket too. Someone carved your record
          into a lacquer by hand, and the people who buy records notice.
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
          Ready to get cut?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground leading-relaxed">
          Price your record in the quote calculator, and tell us if you want
          lacquer cutting and plating arranged too. Questions: info@neworleansrecordpress.com or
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
