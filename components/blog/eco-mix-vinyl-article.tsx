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

const POP_BREAK =
  "https://thepopbreak.com/2026/12/30/the-best-vinyl-reissues-of-2026-hole-miles-davis-loretta-lynn-more-lps/"
const RAFFI =
  "https://raffinews.com/store/childrens-music/50th-anniversary-edition-singable-songs-for-the-very-young-eco-lp/"
const CRAFT =
  "https://craftrecordings.com/products/raffi-singable-songs-for-the-very-young-eco-friendly-orange-lp"
const REVIVALISTS_RETAIL =
  "https://www.maplecitymusic.com/products/the-revivalists-men-amongst-mountains-2-vinyl-lp-album-limited-edition-indie-exclusive-lavender-blend-eco-mix-vinyl-gatefold-2026-concord-music-group-cre03538"
const REVIVALISTS_RETAIL_2 = "https://www.yellowdogdiscs.com/products/the-revivalists-12"
const GLASSNOTE =
  "https://shop.glassnotemusic.com/products/not-to-disappear-limted-edition-eco-lavender-vinyl"
const CBC =
  "https://www.cbc.ca/news/politics/vinyl-records-lp-environment-recycling-1.7066945"
const WMG =
  "https://www.wmg.com/news/warner-music-group-and-gz-media-show-unsold-records-can-be-recycled-without-compromising-sound"
const IOM3 = "https://www.iom3.org/resource/broken-records-get-a-second-spin.html"
const MBW =
  "https://www.musicbusinessworldwide.com/warner-music-partners-with-gz-media-to-show-unsold-vinyl-records-can-be-recycled-without-compromising-sound"
const FTC = "https://www.ftc.gov/news-events/topics/truth-advertising/green-guides"

export function EcoMixVinylArticle({ post }: { post: BlogPost }) {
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
          &quot;Eco&quot; on a record sticker can mean three different
          materials. Know which one you&apos;re buying before you print it on
          your release.
        </p>
        <p className="mt-4 text-sm text-muted-foreground">
          By New Orleans Record Press ·{" "}
          <time dateTime={post.datePublished}>{formatDate(post.datePublished)}</time>
        </p>
      </header>

      <div className="space-y-6 text-lg leading-relaxed text-foreground/85">
        <p>
          Eco-mix vinyl is a record pressed from reground PVC: the trimmed
          edges, rejected discs and leftover colors from earlier runs, melted
          down and pressed again. The colors blend, so every copy looks
          different. Made from clean production scrap, it plays like any
          other record. New Orleans Record Press (NORP), a vinyl pressing
          plant in New Orleans, Louisiana, presses eco-mix on our Finebilt
          press.
        </p>
      </div>

      <Section
        id="culture"
        title="Why did so many 2026 reissues come out on eco vinyl?"
      >
        <p>
          Because labels found that the material itself can be the reason to
          buy a record again. Three 2026 reissues show it, and each one means
          something different by &quot;eco.&quot;
        </p>
        <p>
          Raffi&apos;s 1976 debut, <em>Singable Songs for the Very Young</em>,
          came back for its 50th anniversary on November 13, its first pressing
          in 40 years. According to Raffi&apos;s own site, he partnered with
          Good Neighbor, a manufacturer whose non-toxic, 100% recyclable
          alternative to vinyl is made without PVC (
          <Ext href={RAFFI}>RaffiNews</Ext>,{" "}
          <Ext href={CRAFT}>Craft Recordings</Ext>). It made The Pop
          Break&apos;s list of the best reissues of 2026 on December 30 (
          <Ext href={POP_BREAK}>The Pop Break</Ext>).
        </p>
        <p>
          Closer to home, New Orleans band The Revivalists reissued{" "}
          <em>Men Amongst Mountains</em> on September 11 as an indie-store
          exclusive 2LP on &quot;Eco-friendly Lavender Blend&quot; vinyl in a
          gatefold. Retail listings describe it as eco-mix, with natural
          variation in color from copy to copy (
          <Ext href={REVIVALISTS_RETAIL}>Maple City Music</Ext>,{" "}
          <Ext href={REVIVALISTS_RETAIL_2}>Yellow Dog Discs</Ext>). And
          Glassnote put Daughter&apos;s <em>Not to Disappear</em> out for its
          10th anniversary on &quot;Eco Lavender&quot; vinyl (
          <Ext href={GLASSNOTE}>Glassnote</Ext>).
        </p>
        <p>
          The Revivalists&apos; record is recycled PVC. Raffi&apos;s isn&apos;t
          PVC at all. Both say eco. If you&apos;re planning your own release,
          that difference matters for how it&apos;s made, how it looks and
          what you can honestly claim on the sticker.
        </p>
      </Section>

      <Section id="meanings" title="What does eco vinyl actually mean?">
        <p>
          Usually one of three things: eco-mix made from a plant&apos;s own
          scrap, PVC recycled from unsold records, or a material that
          isn&apos;t PVC.
        </p>
        <p>
          <strong>Eco-mix.</strong> The most common. Plants have always
          produced scrap: the flash trimmed off the edge of every record, and
          discs that fail inspection. Eco-mix grinds that scrap up and presses
          it into new records. CBC describes the process as rejected records
          ground up along with shavings from manufacturing, then pressed again
          (<Ext href={CBC}>CBC News</Ext>).
        </p>
        <p>
          <strong>Recycled PVC from finished records.</strong> Unsold stock,
          shredded and blended back in. This is newer and harder, because the
          records come from different plants with different compounds. More on
          that below.
        </p>
        <p>
          <strong>PVC-free.</strong> A different plastic altogether, like the
          one used for the Raffi reissue. It isn&apos;t vinyl, strictly
          speaking, and it&apos;s a separate decision from eco-mix.
        </p>
      </Section>

      <Section id="look" title="What does an eco-mix record look like?">
        <p>
          Unpredictable. Expect marbled or blended color, and expect no two
          copies to match.
        </p>
        <p>
          Scrap from a week of red, blue and clear runs doesn&apos;t melt into
          a tidy purple. Some plants sort scrap by color family so the result
          lands in a rough range, which is why you see names like
          &quot;lavender blend&quot;. Even then, nobody can promise an exact
          shade. If you like that look, our guide to{" "}
          <Link href="/blog/splatter-marble-smoke-vinyl" className={linkClass}>
            splatter, marble and smoke
          </Link>{" "}
          covers the other effects where every copy comes out different.
        </p>
      </Section>

      <Section id="sound" title="Does recycled vinyl sound worse?">
        <p>
          Not when it&apos;s made well. The best evidence so far says modest
          amounts of recycled material are hard to hear, and 100% mixed-origin
          material is where trouble starts.
        </p>
        <p>
          In 2026, Warner Music Group ran a pilot that shredded about 10,000
          unsold records from several plants and pressed new records with 10%
          to 100% recycled content. A panel of seven engineers, in blind
          listening tests coordinated with Abbey Road Studios, rated them (<Ext href={WMG}>WMG</Ext>).
          The 25% recycled blend scored highest, even above the all-virgin
          control, and the 100% recycled version scored lowest (
          <Ext href={MBW}>Music Business Worldwide</Ext>,{" "}
          <Ext href={IOM3}>IOM3</Ext>). All variants landed within about half
          a point of each other on a ten-point scale.
        </p>
        <p>
          The pilot also included eco-mix made from clean production scrap as
          a comparison (<Ext href={IOM3}>IOM3</Ext>). The lesson for artists:
          scrap that never left the plant is a known material. A mix of other
          people&apos;s records is not. Either way, the mastering, the cut and
          the test pressing still decide how your record sounds. Listen to the
          tests the same way you would for black vinyl; our{" "}
          <Link href="/blog/vinyl-test-pressing" className={linkClass}>
            test pressing guide
          </Link>{" "}
          covers what to check.
        </p>
      </Section>

      <Section id="fit" title="Who should choose eco-mix, and who shouldn't?">
        <p>
          Choose it if one-of-a-kind copies suit the release. Skip it if every
          record has to match a mockup.
        </p>
        <p>
          It fits short runs, merch-table records, bands whose audience cares
          about waste, and anniversary reissues that need a reason to exist,
          which is exactly how The Revivalists and Daughter used it. It
          doesn&apos;t fit a release where the disc color is part of the
          branding, or product photos that promise one exact look.
        </p>
        <p>
          And if PVC-free is the whole point of your release, eco-mix
          isn&apos;t it. Eco-mix is still PVC. It&apos;s reused PVC.
        </p>
      </Section>

      <Section id="claims" title="What can you say about an eco-mix record?">
        <p>
          Say what it is, in specific words, and nothing more.
        </p>
        <p>
          &quot;Pressed on recycled vinyl; every copy is unique&quot; is
          accurate for eco-mix. &quot;Plastic-free&quot; is not. Don&apos;t
          write &quot;100% recycled&quot; unless the plant confirms it. The US
          Federal Trade Commission&apos;s Green Guides warn against broad,
          unqualified environmental claims like &quot;eco-friendly&quot; on
          its own (<Ext href={FTC}>FTC</Ext>). Show two or three different
          copies in your store photos, so buyers know the color will vary.
        </p>
      </Section>

      <Section id="norp" title="Can NORP press eco-mix vinyl?">
        <p>
          Yes. Eco-mix runs on our vintage, hand-operated{" "}
          <Link href="/blog/finebilt-press" className={linkClass}>
            Finebilt press
          </Link>
          , along with splatter, glitter and marble, at 190 to 200 g.
        </p>
        <p>
          Our minimum order is 100 records, in 12&quot; or 7&quot;, and
          finished records take about 2 to 3 months from approved lacquer. If
          you&apos;d rather pick an exact color, we have{" "}
          <Link href="/vinyl-colors" className={linkClass}>
            150+ solid, translucent, marble, smoke and splatter colors
          </Link>
          .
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
          Price an eco-mix run
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground leading-relaxed">
          Get a quote for your record from 100 copies. Questions about eco-mix?
          Reach us at info@neworleansrecordpress.com or 504-975-6569.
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
