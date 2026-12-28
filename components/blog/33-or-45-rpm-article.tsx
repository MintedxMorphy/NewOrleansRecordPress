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

const ALPER_CARS =
  "https://www.thatericalper.com/2026/12/21/the-cars-classic-1978-debut-gets-limited-edition-180-gram-audiophile-vinyl-box-set/"
const DAILY_LOCAL =
  "https://www.dailylocal.com/2026/12/26/rock-music-menu-vinyl-from-2026-you-might-have-missed/"
const KILLERS_STORE =
  "https://shop.thekillersmusic.com/products/sam-s-town-20th-anniversary-2lp-45-rpm-audiophile-edition"
const UDISCOVER = "https://www.udiscovermusic.com/news/the-killers-sams-town-reissues/"
const RARE_FORM = "https://www.rareformmastering.com/mixing-vinyl"
const TRUTONE =
  "http://www.trutonemastering.com/vinyl-mastering/preparing-your-project-for-cutting-vinyl/"

export function ThirtyThreeOrFortyFiveRpmArticle({ post }: { post: BlogPost }) {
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
          Speed is a sound decision, a running-time decision and a budget
          decision. Make it before the lacquer is cut.
        </p>
        <p className="mt-4 text-sm text-muted-foreground">
          By New Orleans Record Press ·{" "}
          <time dateTime={post.datePublished}>{formatDate(post.datePublished)}</time>
        </p>
      </header>

      <div className="space-y-6 text-lg leading-relaxed text-foreground/85">
        <p>
          Choose 33⅓ RPM for a 12&quot; album and 45 RPM for a 7&quot; single or
          a short 12&quot; where sound matters more than running time. At 45 the
          groove moves 35% faster, which helps detail, but each side holds about
          a quarter less music. New Orleans Record Press (NORP), a vinyl pressing
          plant in New Orleans, Louisiana, presses 12&quot; and 7&quot; records.
        </p>
      </div>

      <Section id="culture" title="Why are big reissues coming out at 45 RPM?">
        <p>
          Because labels sell 45 as the premium version. Two releases from the
          last two weeks show how that works.
        </p>
        <p>
          Mobile Fidelity has reissued The Cars&apos; 1978 debut as a 180-gram,
          45 RPM double LP limited to 4,000 numbered copies (
          <Ext href={ALPER_CARS}>That Eric Alper</Ext>,{" "}
          <Ext href={DAILY_LOCAL}>Daily Local</Ext>). That&apos;s a nine-song
          album that fit on one record in 1978, now spread across four sides.
        </p>
        <p>
          The Killers did it both ways for the 20th anniversary of{" "}
          <em>Sam&apos;s Town</em>: a numbered 45 RPM 2LP audiophile edition
          limited to 4,000 copies, and a Red Smoke 33 RPM edition, both cut by
          Ryan Smith at Sterling Sound (<Ext href={KILLERS_STORE}>The Killers</Ext>,{" "}
          <Ext href={UDISCOVER}>uDiscover Music</Ext>). The 45 RPM edition is
          listed as sold out on the band&apos;s own store.
        </p>
        <p>
          The lesson for a band isn&apos;t &quot;press everything at 45.&quot;
          It&apos;s that speed is part of what you&apos;re selling, and a
          standard edition next to a deluxe one is a format any artist can use.
        </p>
      </Section>

      <Section id="side-length" title="How much music fits on a side at 33 and 45 RPM?">
        <p>
          On a 12&quot;, about 18 minutes a side at 33⅓ and about 15 at 45, at a
          standard cutting level. On a 7&quot; at 45, about 5 minutes a side.
        </p>
        <p>
          Those figures come from the side-length guide published by{" "}
          <Ext href={RARE_FORM}>Rare Form Mastering</Ext>, which also gives the
          trade-offs either side of them:
        </p>
        <ul className="space-y-3 border-l-2 border-primary/30 pl-6">
          <li>
            <strong className="text-foreground">12&quot; at 33⅓:</strong> hot
            level up to about 12 minutes, standard up to about 18, lower levels
            up to about 22.
          </li>
          <li>
            <strong className="text-foreground">12&quot; at 45:</strong> hot
            level up to about 9 minutes, standard up to about 15.
          </li>
          <li>
            <strong className="text-foreground">7&quot; at 45:</strong> hot up
            to about 4 minutes, standard up to about 5, somewhat lower up to
            about 6.
          </li>
          <li>
            <strong className="text-foreground">7&quot; at 33⅓:</strong>{" "}
            standard up to about 6 minutes, low level up to about 7.
          </li>
        </ul>
        <p>
          Length, level and bass trade against each other. Heavy, wide bass
          eats groove space, so a bass-heavy record runs shorter than a quiet
          acoustic one at the same level.
        </p>
      </Section>

      <Section id="sound" title="Does 45 RPM really sound better than 33?">
        <p>
          Often a little cleaner, and the gain shows most on the last song of
          each side. It won&apos;t rescue a weak master.
        </p>
        <p>
          At any point on the record, a 45 passes 35% more groove under the
          needle each second (45 ÷ 33⅓ = 1.35). That extra length gives high
          frequencies and fast transients more room. It matters most near the
          label, where{" "}
          <Ext href={RARE_FORM}>Rare Form Mastering</Ext> notes that distortion
          rises and treble drops as the groove gets closer to the center.
        </p>
        <p>
          So if your closing track is a quiet ballad with a lot of top end, 45
          helps. If the record is mostly mid-range rock at a sensible length,
          a well-cut 33 will make most listeners just as happy.
        </p>
      </Section>

      <Section id="cost" title="What does choosing 45 RPM cost you?">
        <p>
          On a full album, usually a second disc, which means more vinyl, more
          sides to cut and plate, a bigger jacket and a higher price for fans.
        </p>
        <p>
          A 40-minute album fits on one 12&quot; at 33⅓ as two sides of 20
          minutes. At 45 it needs four sides of about 10 minutes, so it becomes
          a double LP: four lacquers instead of two, twice the records per copy,
          and usually a gatefold or a wider jacket. It also means getting up
          every 10 minutes to flip.
        </p>
        <p>
          For a short run, that difference is a real share of the budget. Get
          prices for a single LP and a double LP before you commit; our guide
          to{" "}
          <Link href="/blog/how-many-records-to-press" className={linkClass}>
            how many records to press
          </Link>{" "}
          helps with the quantity half of that sum.
        </p>
      </Section>

      <Section id="seven-inch" title="Should a 7-inch single be 33 or 45 RPM?">
        <p>45, almost always.</p>
        <p>
          The small diameter means the groove is already near the center for
          most of the side, so the faster speed matters more. TruTone Mastering
          calls 45 the speed of choice for 7&quot; records for sound quality (
          <Ext href={TRUTONE}>TruTone Mastering</Ext>). Use 33⅓ on a 7&quot;
          only when you need about 6 or 7 minutes a side and accept a quieter
          cut.
        </p>
      </Section>

      <Section id="when" title="When is 45 RPM the right call for a 12-inch?">
        <p>
          When each side is short, or when you&apos;re selling a deluxe edition
          alongside a standard one.
        </p>
        <ul className="space-y-3 border-l-2 border-primary/30 pl-6">
          <li>
            <strong className="text-foreground">EPs and singles:</strong> if
            each side is under about 12 to 15 minutes, 45 costs you nothing in
            disc count.
          </li>
          <li>
            <strong className="text-foreground">Dance and DJ records:</strong>{" "}
            TruTone recommends 45 for a 12&quot; dance record of 9 minutes or
            less a side (<Ext href={TRUTONE}>TruTone Mastering</Ext>).
          </li>
          <li>
            <strong className="text-foreground">A deluxe edition:</strong> the
            Killers model. A 33 for most buyers, a numbered 45 double LP for the
            fans who want the best version.
          </li>
        </ul>
        <p>
          Skip 45 when it would turn a one-disc album into a double on a tight
          budget, or when your fans mostly want the record and the money is
          better spent on color or packaging.
        </p>
      </Section>

      <Section id="decide" title="When do you have to decide the speed?">
        <p>
          Before mastering for vinyl, because speed is set when the lacquer is
          cut and can&apos;t be changed after.
        </p>
        <p>
          Send your mastering engineer the final sequence, the side breaks and
          the speed together. If you&apos;re not sure what a lacquer is or why
          it matters, start with{" "}
          <Link href="/blog/what-is-a-lacquer" className={linkClass}>
            what a lacquer is
          </Link>
          . Then check the speed on your{" "}
          <Link href="/blog/vinyl-test-pressing" className={linkClass}>
            test pressing
          </Link>{" "}
          and print it clearly on the center label and the jacket. A record
          with no speed marked gets played wrong.
        </p>
      </Section>

      <Section id="norp" title="What can NORP press?">
        <p>
          12&quot; and 7&quot; records from 100 units, with a 180 g standard
          12&quot;.
        </p>
        <p>
          Mastering and lacquer cutting can be arranged through us, along with
          plating, labels, jackets and packaging. Finished records take about 2
          to 3 months from approved lacquer, so leave room for the speed and
          side-length conversation before that clock starts.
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
          Price your record
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground leading-relaxed">
          Start in the quote calculator, from 100 records. For a double LP or a
          speed question, reach us at info@neworleansrecordpress.com or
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
