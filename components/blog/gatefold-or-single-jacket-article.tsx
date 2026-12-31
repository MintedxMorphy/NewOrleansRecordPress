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

const STONES_THROW =
  "https://www.stonesthrow.com/news/nxworries-yes-lawd-x-anniversary-edition/"
const PAAK_STORE =
  "https://shop.andersonpaak.com/products/yes-lawd-x-anniversary-edition-2lp-vinyl"
const ROUGH_TRADE = "https://www.roughtrade.com/en-gb/about/vinyl-glossary"

export function GatefoldOrSingleJacketArticle({ post }: { post: BlogPost }) {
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
          Start with how many discs you have and what you need to print. The
          jacket follows from those two answers.
        </p>
        <p className="mt-4 text-sm text-muted-foreground">
          By New Orleans Record Press ·{" "}
          <time dateTime={post.datePublished}>{formatDate(post.datePublished)}</time>
        </p>
      </header>

      <div className="space-y-6 text-lg leading-relaxed text-foreground/85">
        <p>
          Choose a single jacket for one record, a gatefold for a double LP or
          for a single LP whose artwork needs an inside spread, and a printed
          insert when all you need is room for lyrics and credits. New Orleans
          Record Press (NORP), a vinyl pressing plant in New Orleans,
          Louisiana, can arrange jackets, inserts and packaging alongside the
          pressing.
        </p>
      </div>

      <Section
        id="culture"
        title="Why is the NxWorries Yes Lawd! reissue a packaging lesson?"
      >
        <p>
          Because the album has been on vinyl for ten years, and the label
          still found a reason for fans to buy it again: the package.
        </p>
        <p>
          <em>Yes Lawd!</em>, the 2016 debut from NxWorries, the duo of
          Anderson .Paak and Knxwledge, is getting an X Anniversary Edition
          from Stones Throw. According to the label, it&apos;s a 2LP on
          &quot;solar system&quot; color vinyl in a gatefold jacket with spot
          varnish and a purple Japanese OBI strip, shipping in January 2027 (
          <Ext href={STONES_THROW}>Stones Throw</Ext>). The artist&apos;s own
          store describes the discs as white/black opaque and clear glitter,
          the jacket as matte with spot varnish, and limits orders to four per
          customer (<Ext href={PAAK_STORE}>Anderson .Paak store</Ext>).
        </p>
        <p>
          Stones Throw still sells the original <em>Yes Lawd!</em> on vinyl.
          Same music, same two discs. The anniversary edition is a different
          object, and every choice on it is one you get to make on your own
          release: how the jacket opens, what finish the board gets, what
          wraps around it.
        </p>
      </Section>

      <Section
        id="difference"
        title="What's the difference between a single jacket and a gatefold?"
      >
        <p>
          A single jacket is one pocket with a front, a back and a spine. A
          gatefold opens like a book, giving you two inside panels and usually
          a second pocket.
        </p>
        <p>
          The single jacket is the default for a single LP, and there&apos;s
          nothing second-rate about it. It&apos;s the simplest job to print
          and assemble, and
          it&apos;s the cheapest way to get your record into a sturdy board
          sleeve.
        </p>
        <p>
          A gatefold costs more because it&apos;s more board, more printing
          and more folding. What you buy is space: the inside spread is a
          roughly 24-inch-wide canvas for a photo, liner notes or a full lyric sheet.
        </p>
      </Section>

      <Section
        id="double"
        title="Does a double LP need a gatefold?"
      >
        <p>
          No, but it&apos;s the usual choice. The alternative is a single
          jacket with a wider spine that holds both discs in one pocket.
        </p>
        <p>
          A wide-spine single jacket is cheaper and works fine. A gatefold
          gives each disc its own pocket, so they don&apos;t rub against each
          other, and it reads as the bigger release that a double LP usually
          is. If you haven&apos;t settled whether your album needs two discs,
          start with our guide to{" "}
          <Link href="/blog/single-or-double-lp" className={linkClass}>
            single or double LP
          </Link>
          . That answer decides the jacket and the artwork template.
        </p>
      </Section>

      <Section
        id="single-gatefold"
        title="Is a gatefold worth it for a single LP?"
      >
        <p>
          Only if you have something worth putting inside. If the inside
          spread would just be a band photo you already used on the back,
          spend the money elsewhere.
        </p>
        <p>
          On a single-LP gatefold, one pocket holds the record and the other
          is glued shut or holds a booklet or poster. It makes sense for
          concept records, photo-heavy releases and albums where the liner
          notes are part of the point. For a first pressing of 100 or 200
          copies, most bands get more from the extra discs or a color upgrade
          than from extra board.
        </p>
      </Section>

      <Section
        id="insert"
        title="Insert, printed inner sleeve or poster: which is best value?"
      >
        <p>
          A printed insert is usually the cheapest way to add lyrics and
          credits. A printed inner sleeve does the same job and protects the
          record, but it needs more care.
        </p>
        <p>
          Plain paper inner sleeves can scuff a record&apos;s surface over
          time. Poly-lined sleeves are gentler. If you want printed artwork
          inside the jacket, a common fix is a plain poly-lined sleeve for the
          record plus a separate printed insert for the words. A poster is a
          nice extra for a merch table, but fans will open it once. Lyrics get
          read for years.
        </p>
      </Section>

      <Section
        id="finishes"
        title="What are spot varnish and OBI strips, and are they worth it?"
      >
        <p>
          Spot varnish is a gloss coat printed on selected parts of the
          artwork, so a logo or title shines against a matte jacket. An OBI is
          a paper strip wrapped around the jacket, carrying the title or other
          information.
        </p>
        <p>
          OBIs come from Japanese releases, and collectors prize them (
          <Ext href={ROUGH_TRADE}>Rough Trade</Ext>). They solve a practical
          problem too: you can put the title, a sticker-style tagline or
          &quot;limited to 200 copies&quot; on the strip and keep the cover art
          clean. Both are finishing touches. They make a strong design look
          deliberate. They won&apos;t rescue a weak one.
        </p>
      </Section>

      <Section
        id="files"
        title="How does the packaging choice change my artwork files?"
      >
        <p>
          Every panel is another file to design and proof, so a gatefold with
          an OBI and an insert means more work and more chances for a mistake.
        </p>
        <p>
          Start from the right template for the jacket you chose, not a square
          image resized. Our{" "}
          <Link href="/resources#templates" className={linkClass}>
            artwork templates
          </Link>{" "}
          cover the formats we print. We need layered PSD, AI or PDF files at
          300 to 600 DPI with fonts outlined. Flattened JPEG, PNG, TIFF or GIF
          files don&apos;t work. A re-proof costs $50, and if you need us to
          fix or lay out the files, design time is $50 an hour with a one-hour
          minimum.
        </p>
        <p>
          Packaging also stacks with the record itself. If you&apos;re pairing
          a gatefold with colored vinyl, see our{" "}
          <Link href="/vinyl-colors" className={linkClass}>
            150+ colors
          </Link>
          . Random Color costs the same as black.
        </p>
      </Section>

      <Section id="norp" title="Can NORP handle the jacket and packaging?">
        <p>
          Yes. Labels, jackets and packaging can be arranged through us, along
          with mastering, lacquer cutting and plating.
        </p>
        <p>
          We press 12&quot; and 7&quot; records from 100 units, at a standard
          12&quot; weight of 180 g, and finished records take about 2 to 3
          months from approved lacquer. Price the record with a single jacket
          first, then add the gatefold or the insert and see what each one
          really costs you per copy.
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
          Price the jacket with the record
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground leading-relaxed">
          Run a single jacket and a gatefold through the quote calculator,
          from 100 records. Packaging questions? Reach us at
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
