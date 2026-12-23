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

const CONSEQUENCE =
  "https://consequence.net/2026/12/olivia-rodrigo-live-at-third-man-records-vinyl/"
const DETROIT =
  "https://www.detroitnews.com/story/entertainment/music/2026/12/17/olivia-rodrigos-third-man-records-live-set-to-be-released-on-vinyl-detroit/93284463007/"
const LUMINATE =
  "https://luminatedata.com/blog/nitrous-sweeps-physical-vinyl-and-cd-charts-as-holiday-sales-climb-5-1/"
const VINYL_ALLIANCE =
  "https://vinylalliance.org/resources/pressed-for-success-how-to-release-on-vinyl/"
const MIX =
  "https://www.mixonline.com/technology/news-products/phonocut-teenage-engineering-collaborate-on-apc-2-record-cutter"

export function HowManyRecordsToPressArticle({ post }: { post: BlogPost }) {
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
          A small run is a choice, not a consolation prize.
        </p>
        <p className="mt-4 text-sm text-muted-foreground">
          By New Orleans Record Press ·{" "}
          <time dateTime={post.datePublished}>{formatDate(post.datePublished)}</time>
        </p>
      </header>

      <div className="space-y-6 text-lg leading-relaxed text-foreground/85">
        <p>
          For most bands, a first vinyl pressing should be 100 to 300 records,
          sized from what you have actually sold, not from follower counts. At New
          Orleans Record Press (NORP), a vinyl pressing plant in New Orleans,
          Louisiana, the minimum order is 100. Press what you can sell before a
          repress could arrive, and no more.
        </p>
      </div>

      <Section id="rodrigo" title="What did Olivia Rodrigo's 300-copy record show?">
        <p>
          That a small run can be the point. One of the biggest-selling artists in
          the country just released a record in batches of 300.
        </p>
        <p>
          On November 22, Rodrigo played an invitation-only show in the Blue Room
          at Third Man Records in Nashville, recorded live straight to acetate. On
          December 18 it came out on vinyl: 300 copies at each of Third
          Man&apos;s stores in Nashville, Detroit and London, plus a limited number
          online, one per customer (<Ext href={CONSEQUENCE}>Consequence</Ext>,{" "}
          <Ext href={DETROIT}>The Detroit News</Ext>).
        </p>
        <p>
          That same month her studio album sat at No. 2 on the U.S. vinyl chart,
          with 19,209 vinyl copies sold in a single week, according to{" "}
          <Ext href={LUMINATE}>Luminate</Ext>. She could have sold far more of the
          live record. The small number tells you what the record is: a document
          of one night, scarce on purpose.
        </p>
        <p>
          Your first pressing works the same way. It doesn&apos;t need to be big to
          matter. It needs to sell through.
        </p>
      </Section>

      <Section id="how-many" title="How many vinyl records should you press for a first release?">
        <p>
          100 if you have never sold merch before. 200 to 300 if you sell at
          shows regularly and have an email list that buys things.
        </p>
        <p>
          Every pressing has setup costs before the first record exists:
          lacquers, plating and test pressings. Spread over 300 records, those
          costs make each record cheaper than spread over 100. That&apos;s real,
          but a lower price per record doesn&apos;t help if 150 of them sit in a
          closet. Compare totals for 100, 200 and 300 in our quote calculator
          before you decide.
        </p>
      </Section>

      <Section id="work-it-out" title="How do I work out my number?">
        <p>
          Add up places you can name, where you have sold something before. Leave
          out followers and streams.
        </p>
        <ul className="space-y-3 border-l-2 border-primary/30 pl-6">
          <li>
            <strong className="text-foreground">Shows.</strong> Count the gigs
            booked for the next three or four months, and use what you sold per
            night last time, in shirts or CDs. John Newton of the UK band JOHN
            suggests 10 to 20 records per show as a rough allocation (
            <Ext href={VINYL_ALLIANCE}>Vinyl Alliance</Ext>).
          </li>
          <li>
            <strong className="text-foreground">Your own store.</strong> Paid
            Bandcamp sales and past pre-orders count. Likes do not.
          </li>
          <li>
            <strong className="text-foreground">Local shops.</strong> Ask the
            stores you want to be in how many they would take, and write down
            their answer, not your hope.
          </li>
          <li>
            <strong className="text-foreground">Copies you give away.</strong>{" "}
            See the next section.
          </li>
        </ul>
        <p>
          Round the total to the nearest hundred. If it comes out under 100,
          wait, or read the last section.
        </p>
      </Section>

      <Section id="giveaways" title="How many copies will I give away?">
        <p>
          More than you expect. Make the list by name before you order.
        </p>
        <p>
          Band members, family, the engineer and producer, writers and radio
          hosts you want to reach, the venue that gave you a release show, and a
          few spares for records damaged in the mail. Every name on that list is a
          record you won&apos;t sell, so subtract it from the run, not from your
          sales estimate.
        </p>
      </Section>

      <Section id="too-few-too-many" title="Is it worse to press too few or too many?">
        <p>
          Too many. Selling out is a good problem. A pile of unsold records is
          money you already spent.
        </p>
        <p>
          The catch with pressing too few is time. A new order at NORP takes about
          2 to 3 months from approved lacquer to finished records (here&apos;s{" "}
          <Link href="/blog/vinyl-pressing-turnaround" className={linkClass}>
            how long it takes to press vinyl
          </Link>
          ). A repress can skip mastering and cutting when the metal parts already
          exist, but it still needs a slot on a press schedule. Ask any plant how
          long it keeps your parts and how long a repress takes before you count
          on one.
        </p>
        <p>
          Too many has a physical cost too. One hundred 180 g records is 18 kg of
          vinyl before jackets and boxes, and records don&apos;t like heat. A hot
          garage or storage unit in a Gulf Coast summer is a bad place to keep a
          surplus.
        </p>
      </Section>

      <Section id="limited" title="Should a small run be numbered or a special color?">
        <p>
          If the scarcity is real, say so. A hand-numbered 1 of 100 on the jacket
          costs you a pen and an afternoon, and it tells buyers the run won&apos;t
          be repeated in the same form.
        </p>
        <p>
          Color helps too. We offer 150+{" "}
          <Link href="/vinyl-colors" className={linkClass}>
            vinyl colors
          </Link>
          , and Random Color costs the same as black. Splatter and marble records
          pressed by hand on our vintage Finebilt come out at 190 to 200 g, and no
          two look alike. Before you approve the run, review your{" "}
          <Link href="/blog/vinyl-test-pressing" className={linkClass}>
            test pressing
          </Link>{" "}
          as carefully as you would a big one. A small run has no copies to spare.
        </p>
      </Section>

      <Section id="where-sell" title="Where do vinyl records actually sell?">
        <p>
          For an independent band, mostly at the merch table and in local shops.
          Nationally, independent record stores sold 31.6% of all U.S. physical
          albums in 2026 through December 10, according to{" "}
          <Ext href={LUMINATE}>Luminate</Ext>.
        </p>
        <p>
          Luminate also counted 1.1 million physical albums sold at venues over
          the same period, up 18% on 2025. That is a small slice of the national
          total, but for a band that tours it is often the biggest one. Plan the
          run around your gig calendar.
        </p>
      </Section>

      <Section id="under-100" title="What if I only need 20 or 50 records?">
        <p>
          Then a pressing plant isn&apos;t the right fit, us included. Our minimum
          is 100, because the setup costs barely change below that.
        </p>
        <p>
          For a handful of copies, look at lathe-cut records, which are cut one at
          a time instead of pressed. The tools keep improving: in December,
          Phonocut announced the APC-2, a machine built with Teenage Engineering
          that cuts music into a blank disc in real time, one record at a time (
          <Ext href={MIX}>Mix</Ext>). When your 20 turn into 100, come back to us.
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
          Got your number?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground leading-relaxed">
          Price 100, 200 and 300 side by side in the quote calculator and see
          where the total lands. Questions: info@neworleansrecordpress.com or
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
