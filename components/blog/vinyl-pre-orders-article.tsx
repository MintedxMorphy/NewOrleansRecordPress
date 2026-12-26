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

const LUMINATE =
  "https://luminatedata.com/blog/nitrous-sweeps-physical-vinyl-and-cd-charts-as-holiday-sales-climb-5-1/"
const MUSICPROMO =
  "https://musicpromotoday.com/holiday-vinyl-sales-direct-store-channels-campaign/"
const FTC =
  "https://www.ftc.gov/business-guidance/resources/business-guide-ftcs-mail-internet-or-telephone-order-merchandise-rule"

export function VinylPreOrdersArticle({ post }: { post: BlogPost }) {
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
          Fans will wait three months for a record. They won&apos;t forgive a
          date you never could have hit.
        </p>
        <p className="mt-4 text-sm text-muted-foreground">
          By New Orleans Record Press ·{" "}
          <time dateTime={post.datePublished}>{formatDate(post.datePublished)}</time>
        </p>
      </header>

      <div className="space-y-6 text-lg leading-relaxed text-foreground/85">
        <p>
          Open a vinyl pre-order only once your master and artwork are final and
          your lacquer is approved, then promise a ship window, not a day. At New
          Orleans Record Press (NORP), a vinyl pressing plant in New Orleans,
          Louisiana, finished records take about 2 to 3 months from approved
          lacquer. Quote the long end, add time to mail, and update buyers before
          they have to ask.
        </p>
      </div>

      <Section
        id="data"
        title="What does 2026's sales data say about selling records yourself?"
      >
        <p>
          Selling direct is still a real channel, and selling at shows is
          growing. Both matter for how you run a pre-order.
        </p>
        <p>
          According to Luminate&apos;s year-to-date figures through December 10,
          2026, artists&apos; and labels&apos; own stores (direct to consumer) moved
          7.8 million physical albums in the US, 10.5% of the market. That was
          down 25.2%, which Luminate puts down to comparison with Taylor
          Swift&apos;s 2025 release cycle. Venue sales rose 18%, to 1.1 million
          units from 889,000 (<Ext href={LUMINATE}>Luminate</Ext>,{" "}
          <Ext href={MUSICPROMO}>MusicPromoToday</Ext>).
        </p>
        <p>
          Read that the useful way. Your web store and your merch table are the
          two places you keep the whole margin and own the customer. A pre-order
          is how you get both working before the boxes arrive: online orders pay
          for the pressing, and a release show gives local buyers a reason to
          pick up in person.
        </p>
      </Section>

      <Section id="when" title="When should you open a vinyl pre-order?">
        <p>
          After the lacquer is approved, at the earliest. Before that, you don&apos;t
          have a date you can defend.
        </p>
        <p>
          Everything before the lacquer can slip by weeks: mixes, a master that
          isn&apos;t ready for vinyl, artwork that needs another proof. Once the
          lacquer is approved, our 2 to 3 month clock starts, and you can count
          forward from a fixed point.
        </p>
        <p>
          The safest time is after you approve your test pressings. By then the
          sound is locked and only production and shipping are left. The
          trade-off is less time to sell before release day, so most artists
          open at lacquer approval and tighten the date after the tests.
        </p>
      </Section>

      <Section id="ship-date" title="How do you set a ship date you can actually hit?">
        <p>
          Count forward from approved lacquer, use the long end of the
          plant&apos;s estimate, then add your own packing and mailing time.
        </p>
        <ul className="space-y-3 border-l-2 border-primary/30 pl-6">
          <li>
            <strong className="text-foreground">Production:</strong> about 2 to 3
            months at NORP from approved lacquer to finished product. Plan on 3.
            Our{" "}
            <Link href="/blog/vinyl-pressing-turnaround" className={linkClass}>
              turnaround guide
            </Link>{" "}
            covers what moves that number.
          </li>
          <li>
            <strong className="text-foreground">Your approvals:</strong>{" "}
            reviewing test pressings should take you 2 to 3 days. A slow review
            holds up the whole job, and it&apos;s the delay artists cause
            themselves most often. See{" "}
            <Link href="/blog/vinyl-test-pressing" className={linkClass}>
              what to listen for on a test pressing
            </Link>
            .
          </li>
          <li>
            <strong className="text-foreground">Fulfillment:</strong> the records
            land at your place, not your fans&apos;. Count the evenings it takes
            to pack 100 or 300 mailers, and the days in the post.
          </li>
        </ul>
        <p>
          Write the window in plain words on the product page: &quot;Ships in
          March&quot; beats &quot;Ships March 3&quot;. Tie the release show to
          the same window, never to the earliest possible day.
        </p>
      </Section>

      <Section id="law" title="What are the rules for pre-order ship dates in the US?">
        <p>
          The FTC&apos;s Mail, Internet, or Telephone Order Merchandise Rule
          applies to most online orders, and most pre-order guides skip it. This
          is general information, not legal advice.
        </p>
        <p>
          Under the rule, you need a reasonable basis for any ship date you state.
          If you state none, you need a reasonable basis to ship within 30 days.
          If you learn you can&apos;t ship on time, you must ask the buyer to
          consent to the delay and offer a full, prompt refund if they&apos;d
          rather cancel. The clock starts when you receive a properly completed
          order, meaning payment plus the details you need to fill it (
          <Ext href={FTC}>FTC</Ext>).
        </p>
        <p>
          In practice: a vinyl pre-order with no ship date is the worst option,
          because the default is 30 days and no pressing plant works that fast.
          State a window you can back up, and keep your plant&apos;s dates in
          writing.
        </p>
      </Section>

      <Section id="how-many" title="How many pre-orders do you need before you press?">
        <p>
          Decide the number before you open, and decide what happens if you
          miss it. Our minimum is 100 records.
        </p>
        <p>
          If 60 people order, will you press 100 and sell the rest at shows, or
          refund everyone? Both are fair. Choosing after the fact isn&apos;t. Put
          the answer on the product page. For sizing the run itself, see{" "}
          <Link href="/blog/how-many-records-to-press" className={linkClass}>
            how many records to press
          </Link>
          .
        </p>
        <p>
          Don&apos;t sell every copy you ordered. Keep some back for shows,
          stores and the copy that arrives cracked.
        </p>
      </Section>

      <Section id="price" title="How should you price a vinyl pre-order?">
        <p>
          Price the record and the postage separately, and know both before you
          open.
        </p>
        <p>
          Weigh a packed record in its mailer to set shipping. A 2LP or a
          heavyweight record costs more to send than a single LP, and the
          difference repeats on every order. A local pickup option at the release
          show saves your buyers the postage and puts people in the room.
        </p>
      </Section>

      <Section id="delays" title="What should you do when the date slips?">
        <p>
          Tell buyers the day you know, with a new window and an easy way to
          cancel.
        </p>
        <p>
          That&apos;s good manners and, for US online orders, what the FTC rule
          expects. Say what happened in a sentence, give the new window, and
          offer the refund. People who pre-order a record usually wait. People
          who hear nothing ask for their money back.
        </p>
      </Section>

      <Section id="norp" title="How do pre-orders work with NORP?">
        <p>
          We press the records. You run the store. Our part is giving you dates
          you can build a pre-order on.
        </p>
        <p>
          We press 12&quot; and 7&quot; from 100 units, with 180 g as our standard
          12&quot; weight. Mastering, lacquer cutting, plating, labels, jackets and
          packaging can all be arranged through us, which means one schedule
          instead of four. If you want a limited color for early buyers, we have
          150+ to choose from, and Random Color costs the same as black.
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
          Get a date you can sell against
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground leading-relaxed">
          Price your run in the quote calculator, from 100 records. Questions:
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
