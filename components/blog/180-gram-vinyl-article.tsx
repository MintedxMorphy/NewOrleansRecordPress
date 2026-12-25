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

const INTERSCOPE =
  "https://interscope.com/collections/vinyl/products/beck-sea-change-definitive-sound-series-one-step-all-analog"
const MUSIC_UNIVERSE =
  "https://themusicuniverse.com/becks-sea-change-to-receive-analog-one-step-audiophile-vinyl/"
const WHAT_HIFI =
  "https://www.whathifi.com/hi-fi/vinyl/is-180g-vinyl-worth-it-we-asked-several-hi-fi-manufacturers-if-a-records-weight-can-impact-sound-quality"
const WIKITURNTABLE = "https://wikiturntable.org/learn/180-gram-vs-140-gram-vinyl/"
const MAKING_VINYL = "https://makingvinyl.com/180-gram-vinyl-what-are-the-benefits/"
const TNT = "http://www.tnt-audio.com/edcorner/july24_2.html"
const ANALOG_PLANET =
  "https://www.analogplanet.com/content/one-step-dss-aaa-pressing-chronic-town-and-murmur-two-truly-seminal-early-rem-releases"

export function OneEightyGramVinylArticle({ post }: { post: BlogPost }) {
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
          Beck&apos;s new <em>Sea Change</em> pressing lists six things about how it
          was made. The weight is the least important one.
        </p>
        <p className="mt-4 text-sm text-muted-foreground">
          By New Orleans Record Press ·{" "}
          <time dateTime={post.datePublished}>{formatDate(post.datePublished)}</time>
        </p>
      </header>

      <div className="space-y-6 text-lg leading-relaxed text-foreground/85">
        <p>
          No. A 180 gram vinyl record doesn&apos;t sound better than a 140 gram one
          pressed from the same master. The groove is cut the same way at any
          weight. Extra weight makes a record stiffer and feel more substantial.
          At New Orleans Record Press (NORP), a vinyl pressing plant in New
          Orleans, Louisiana, 180 g is our standard 12&quot; weight.
        </p>
      </div>

      <Section id="beck" title="What does Beck's Sea Change reissue say about 180 gram vinyl?">
        <p>
          That weight is a line item, not the story. Interscope-Capitol&apos;s
          Definitive Sound Series is putting out Beck&apos;s 2002 album{" "}
          <em>Sea Change</em> as an all-analog, one-step 2LP, limited to 6,000
          numbered copies at $135, out April 16, 2027 (
          <Ext href={INTERSCOPE}>Interscope</Ext>,{" "}
          <Ext href={MUSIC_UNIVERSE}>The Music Universe</Ext>).
        </p>
        <p>Read the label&apos;s spec sheet and count what it leads with:</p>
        <ul className="space-y-3 border-l-2 border-primary/30 pl-6">
          <li>
            <strong className="text-foreground">Source:</strong> the original
            analog master tapes.
          </li>
          <li>
            <strong className="text-foreground">Cut:</strong> Chris Bellman at
            Bernie Grundman Mastering, cutting the lacquers straight from tape.
          </li>
          <li>
            <strong className="text-foreground">Plating:</strong> one-step, so the
            first metal part made from the lacquer becomes the stamper.
          </li>
          <li>
            <strong className="text-foreground">Compound:</strong> Neotech
            VR900-D2.
          </li>
          <li>
            <strong className="text-foreground">Plant:</strong> Record Technology,
            Inc. (RTI).
          </li>
          <li>
            <strong className="text-foreground">Weight:</strong> 180 g.
          </li>
        </ul>
        <p>
          The first five decide how it sounds. The sixth decides how it feels in
          your hand. If you want the background on lacquers and one-step plating,
          start with{" "}
          <Link href="/blog/what-is-a-lacquer" className={linkClass}>
            what a lacquer is
          </Link>
          .
        </p>
      </Section>

      <Section id="sound" title="Does 180 gram vinyl sound better than 140 gram?">
        <p>
          Not when everything else is equal. The cutting engineer sets the groove,
          and it&apos;s the same groove whether it&apos;s pressed into 140 g or
          180 g of vinyl.
        </p>
        <p>
          When What Hi-Fi asked turntable and cartridge makers, a few argued that
          more mass damps vibration in theory. Others said a 120 g and a 180 g
          record from the same master, made with equal care, can sound identical,
          and that people who hear a difference are usually hearing better
          mastering on a premium reissue (
          <Ext href={WHAT_HIFI}>What Hi-Fi</Ext>). WikiTurntable reaches the same
          conclusion: a flawed 180 g pressing sounds worse than a well-made 140 g
          one (<Ext href={WIKITURNTABLE}>WikiTurntable</Ext>).
        </p>
        <p>
          That&apos;s where the reputation comes from. For years, 180 g was the
          weight that came with the audiophile treatment, the way it does on{" "}
          <em>Sea Change</em>. The weight got the credit for the tapes and the
          cutting engineer.
        </p>
      </Section>

      <Section id="what-it-does" title="What does a heavier record actually do?">
        <p>
          It&apos;s thicker and stiffer, so it flexes less and feels like a
          finished product. That matters more than audiophiles admit.
        </p>
        <ul className="space-y-3 border-l-2 border-primary/30 pl-6">
          <li>
            <strong className="text-foreground">It resists flexing.</strong> A
            stiffer disc is a bit less prone to bending and warping under poor
            storage (<Ext href={WIKITURNTABLE}>WikiTurntable</Ext>). It is not
            heat-proof. A 180 g record left in a hot car still warps.
          </li>
          <li>
            <strong className="text-foreground">It feels premium.</strong> People
            pay for records partly because they&apos;re objects. A record that
            feels solid when a fan pulls it from the sleeve is part of what they
            bought.
          </li>
          <li>
            <strong className="text-foreground">It sits a little higher.</strong>{" "}
            A thicker record raises the stylus slightly. On a carefully set-up
            deck, that can change the tonearm&apos;s vertical tracking angle, for
            better or worse (<Ext href={MAKING_VINYL}>Making Vinyl</Ext>). Most
            people never notice.
          </li>
        </ul>
      </Section>

      <Section id="doesnt" title="What doesn't 180 gram vinyl fix?">
        <p>
          Anything that went wrong before the press. Weight can&apos;t rescue a
          master that wasn&apos;t prepared for vinyl, a side that runs too long, or
          a harsh cut.
        </p>
        <p>
          It also doesn&apos;t make the background quieter on its own. Surface
          noise comes from the compound, the stampers and how the records are
          pressed and cooled. That&apos;s why the <em>Sea Change</em> sheet names
          its compound: TNT Audio describes Neotech&apos;s VR900-D2 as a formula made
          to lower groove noise (<Ext href={TNT}>TNT Audio</Ext>). Analog Planet notes that the Neotech VR900 used on these
          records looks black but is translucent when you hold it up to the light
          (<Ext href={ANALOG_PLANET}>Analog Planet</Ext>). The compound is a
          choice in its own right, separate from the weight.
        </p>
        <p>
          The order to spend in, if sound is the goal: a vinyl-ready master
          first, a good cut second, clean plating and pressing third. Weight comes
          after all of them.
        </p>
      </Section>

      <Section id="norp" title="What weight does NORP press?">
        <p>
          180 g is our standard 12&quot; weight, so you don&apos;t pay extra to
          get it. Effect records on our hand-operated Finebilt press come out
          heavier, at 190 to 200 g.
        </p>
        <p>
          Our main runs go on a Viryl WarmTone press. The vintage{" "}
          <Link href="/blog/finebilt-press" className={linkClass}>
            Finebilt
          </Link>{" "}
          handles splatter, glitter, eco-mix and marble. The extra grams there come
          with the effect, not as an upgrade you have to pick. Browse the{" "}
          <Link href="/vinyl-colors" className={linkClass}>
            150+ vinyl colors
          </Link>
          . Random Color costs the same as black.
        </p>
      </Section>

      <Section id="shipping" title="Does record weight change shipping costs?">
        <p>
          Yes, and it adds up faster than people expect. Every gram in the record
          is a gram you pay to ship, to you and then to every fan.
        </p>
        <p>
          The math is simple. One hundred 12&quot; records at 180 g is 18 kg of
          vinyl before jackets, sleeves or boxes. A 2LP like <em>Sea Change</em>{" "}
          puts 360 g of vinyl in every mailer. At 200 g, a Finebilt splatter 2LP
          is 400 g. Weigh one finished, packed record before you set your shipping
          price on a pre-order. When you&apos;re working out{" "}
          <Link href="/blog/how-many-records-to-press" className={linkClass}>
            how many records to press
          </Link>
          , count the boxes you&apos;ll be carrying too.
        </p>
      </Section>

      <Section id="worth-it" title="Is 180 gram vinyl worth it for an independent artist?">
        <p>
          At NORP it isn&apos;t a decision, because it&apos;s the standard. The
          real decisions are mastering, color and packaging.
        </p>
        <p>
          If you&apos;re comparing quotes from different plants, check what weight
          each one is quoting, so you&apos;re not comparing a 140 g price against a
          180 g price. Then put your money and attention where the{" "}
          <em>Sea Change</em> sheet does: the master and the cut.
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
          Press it at 180 g
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground leading-relaxed">
          Our standard weight is already heavyweight. Price your run in the quote
          calculator, from 100 records. Questions: info@neworleansrecordpress.com
          or 504-975-6569.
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
