export const SITE_URL = "https://www.nolavinyl.com"

export type BlogFaq = {
  question: string
  answer: string
}

export type BlogPost = {
  slug: string
  title: string
  seoTitle?: string
  description: string
  datePublished: string
  dateModified: string
  heroImage?: {
    src: string
    alt: string
    width: number
    height: number
  }
  faqs: BlogFaq[]
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "eco-mix-vinyl",
    title: "What Is Eco-Mix Vinyl? Recycled Records Explained",
    seoTitle: "What Is Eco-Mix Vinyl? Recycled vs PVC-Free Records",
    description:
      "What eco-mix vinyl is, how it's made and how it sounds, and how it differs from PVC-free records, with Raffi's and The Revivalists' 2026 reissues.",
    datePublished: "2027-01-01",
    dateModified: "2027-01-01",
    faqs: [
      {
        question: "Is eco-mix vinyl still plastic?",
        answer:
          "Yes. Eco-mix is PVC, the same plastic as any vinyl record, reground from scrap and pressed again. It keeps material out of the trash, but it isn't plastic-free. PVC-free records use a different material altogether.",
      },
      {
        question: "Can I choose the exact color of an eco-mix record?",
        answer:
          "No. The color depends on which scrap goes into the mix, so it varies from run to run and from copy to copy. If the disc has to match your artwork, choose a solid or translucent color instead.",
      },
      {
        question: "Is an eco-mix record heavier than a standard record?",
        answer:
          "At NORP, yes. Our standard 12-inch weight is 180 g, and eco-mix runs on our hand-operated Finebilt press at 190 to 200 g. The extra weight comes with the press, not as a sound upgrade.",
      },
    ],
  },
  {
    slug: "gatefold-or-single-jacket",
    title: "Gatefold or Single Jacket? How to Choose Vinyl Packaging",
    seoTitle: "Vinyl Packaging: Gatefold, Single Jacket or Insert?",
    description:
      "How to choose vinyl packaging: single jacket, gatefold, insert or printed sleeve, with Stones Throw's NxWorries Yes Lawd! reissue as the example.",
    datePublished: "2026-12-31",
    dateModified: "2026-12-31",
    faqs: [
      {
        question: "Does the jacket change how a record sounds?",
        answer:
          "No. The jacket doesn't touch the sound. The inner sleeve can affect how the record looks and plays over time: plain paper sleeves can scuff the surface, so a poly-lined sleeve is the safer default.",
      },
      {
        question: "What has to go on the spine?",
        answer:
          "Artist, title and catalog number. Record stores file albums spine-out, so the spine is often the only part a shopper sees. A single LP has a narrow spine, so keep the type short and large enough to read.",
      },
      {
        question: "Can I use my streaming cover art for the jacket?",
        answer:
          "Only if you have the original layered file. A 12-inch jacket printed at 300 DPI needs roughly 3,700 pixels across the front alone, before bleed, so a 3,000-pixel streaming cover falls short. We need layered PSD, AI or PDF at 300 to 600 DPI with fonts outlined.",
      },
    ],
  },
  {
    slug: "single-or-double-lp",
    title: "Single or Double LP? How Long a Vinyl Album Can Be",
    seoTitle: "How Long Can a Vinyl Album Be? Single vs Double LP",
    description:
      "How long can an album be on one vinyl LP? Side-length limits, when to go double, and how to split a long album, with Staind's first LP as the example.",
    datePublished: "2026-12-30",
    dateModified: "2026-12-30",
    faqs: [
      {
        question: "Can a 50-minute album fit on one LP?",
        answer:
          "It can be cut, at about 25 minutes a side, but at a lower level and with less bass. Rare Form Mastering calls 24 minutes the practical max for a pop or rock side. For loud music, a double LP or dropping one song usually sounds better.",
      },
      {
        question: "Does a double LP have to play at 45 RPM?",
        answer:
          "No. Most double LPs play at 33 1/3. 45 is an option when every side is under about 15 minutes, and the faster speed helps treble and detail near the label.",
      },
      {
        question: "What if one side is much longer than the other?",
        answer:
          "If both sides are well under about 18 minutes, it rarely matters. If one side runs long, move a song across or put the quieter songs on the longer side, since quiet, low-bass material takes less groove space.",
      },
    ],
  },
  {
    slug: "7-inch-vs-12-inch",
    title: "7-Inch or 12-Inch: Which Size Fits Your Record?",
    seoTitle: "7 Inch vs 12 Inch Vinyl: Which Should You Press?",
    description:
      "7-inch or 12-inch vinyl? How much music each holds, what to do with a song that's too long, and when a single belongs on a 12-inch.",
    datePublished: "2026-12-29",
    dateModified: "2026-12-29",
    faqs: [
      {
        question: "Can a 7-inch hold two songs per side?",
        answer:
          "Only if together they fit in about 5 minutes at 45 RPM, or 6 to 7 minutes at 33 1/3 with a quieter cut. Two short punk songs, yes. Two pop songs, usually not.",
      },
      {
        question: "Do 7-inch records need an adapter to play?",
        answer:
          "Only if they have a large center hole. A 7-inch with a small hole fits a standard turntable spindle. Large-hole 45s need an adapter, so ask before you order which hole yours will have.",
      },
      {
        question: "Can I release the same songs on a 7-inch and a 12-inch?",
        answer:
          "Yes, but each size needs its own lacquers and stampers, because the groove is cut for one diameter. Budget it as two separate pressings, not one with a second size added.",
      },
    ],
  },
  {
    slug: "33-or-45-rpm",
    title: "33 or 45 RPM: Which Speed Should Your Record Be?",
    seoTitle: "33 vs 45 RPM Vinyl: How to Choose a Speed",
    description:
      "Should your record be 33 or 45 RPM? Side lengths, sound and cost, and when 45 is worth a second disc. From a New Orleans vinyl pressing plant.",
    datePublished: "2026-12-28",
    dateModified: "2026-12-28",
    faqs: [
      {
        question: "Can each side of a record play at a different speed?",
        answer:
          "Yes. Each side is cut on its own lacquer, so one side can be 33 and the other 45. It confuses listeners, though, so print the speed for each side on the label and the jacket.",
      },
      {
        question: "Will a 45 RPM 12-inch play on any turntable?",
        answer:
          "Most turntables play both 33 and 45. Some cheaper or older belt-drive models make you move the belt by hand to change speed, which is worth mentioning on your product page if you sell a 12-inch at 45.",
      },
      {
        question: "Does 45 RPM make a record louder?",
        answer:
          "Not by itself. Cutting level depends mostly on side length and bass. A short side can be cut hotter at either speed; 45 just leaves less time per side to work with.",
      },
    ],
  },
  {
    slug: "splatter-marble-smoke-vinyl",
    title: "Splatter, Marble, Smoke: How Effect Vinyl Is Made",
    seoTitle: "How Splatter, Marble and Smoke Vinyl Are Made",
    description:
      "How splatter, marble and smoke vinyl are made, what each means for consistency and noise, and how to choose. From a New Orleans pressing plant.",
    datePublished: "2026-12-27",
    dateModified: "2026-12-27",
    faqs: [
      {
        question: "Can I choose where the splatter lands on my records?",
        answer:
          "No. You choose the base color and the splatter colors, but the pattern forms as the vinyl flows in the press, so every record comes out different. If you need every copy to look the same, choose a solid or translucent color instead.",
      },
      {
        question: "Will my effect vinyl look like the mock-up?",
        answer:
          "Close, not exact. A mock-up shows what the colors are meant to do. Splatter, marble and smoke vary from copy to copy, and some come out lighter, darker or busier than the image. Approve the effect expecting that range.",
      },
      {
        question: "Should I number a limited color run?",
        answer:
          "If you're calling it limited, state the run size, and numbering by hand makes that count visible. Collectors pay attention to the number; \"limited\" on its own tells them very little.",
      },
    ],
  },
  {
    slug: "vinyl-pre-orders",
    title: "How to Run a Vinyl Pre-Order Without Burning Fans",
    seoTitle: "Vinyl Pre-Orders: How to Fund a Pressing",
    description:
      "When to open a vinyl pre-order, how to set a ship date you can hit, and what US rules say about delays. From a New Orleans pressing plant.",
    datePublished: "2026-12-26",
    dateModified: "2026-12-26",
    faqs: [
      {
        question: "Should I charge pre-order buyers at checkout or when the records ship?",
        answer:
          "Charging at checkout is what actually funds the pressing, so most independent artists do it. Charging later is easier on fans but leaves you paying the plant out of pocket. Under the FTC's mail order rule, the shipping clock starts when you receive a properly completed order, which includes full or partial payment.",
      },
      {
        question: "Can I open a pre-order before my album is mastered?",
        answer:
          "You can take interest, such as an email list or a waitlist, but don't take money with a ship date attached. Mastering, lacquer cutting and artwork proofs can each slip by weeks. Wait until the lacquer is approved, when NORP's 2 to 3 month production clock starts.",
      },
      {
        question: "Should I offer local pickup on a vinyl pre-order?",
        answer:
          "Yes, if you have a release show or a regular venue. Pickup saves buyers the postage, saves you packing time, and brings people to the show. Set the pickup date inside the same ship window as everything else, not on the earliest possible day.",
      },
    ],
  },
  {
    slug: "180-gram-vinyl",
    title: "Does 180 Gram Vinyl Sound Better?",
    seoTitle: "180 Gram Vinyl: Does It Sound Better?",
    description:
      "180 gram vinyl doesn't sound better than 140 g from the same master. What the weight does and doesn't do, and why it's NORP's standard.",
    datePublished: "2026-12-25",
    dateModified: "2026-12-25",
    faqs: [
      {
        question: "Is 200 gram vinyl better than 180 gram?",
        answer:
          "Not for sound. The groove is the same at either weight. At NORP, 190 to 200 g is what our hand-operated Finebilt press produces for splatter, glitter, eco-mix and marble records, so the extra weight comes with the effect rather than as a sound upgrade.",
      },
      {
        question: "Will a 180 gram record still warp in the heat?",
        answer:
          "Yes. A heavier record is stiffer and a little more resistant to flexing, but heat softens vinyl at any weight. Store records upright, out of the sun and out of hot cars, and ship them in mailers sized so they can't slide around.",
      },
      {
        question: "Should I print 180 gram on my jacket or hype sticker?",
        answer:
          "If the records are 180 g, yes. Plenty of buyers look for it, and it costs you nothing to say. Just don't promise it means better sound. Name your mastering and cutting engineer too, because that's what actually shaped the sound.",
      },
    ],
  },
  {
    slug: "what-is-a-lacquer",
    title: "What Is a Lacquer, and Do You Need One?",
    seoTitle: "What Is a Vinyl Lacquer? Do You Need One?",
    description:
      "A vinyl lacquer is the soft master disc your music is cut into before plating. What it is, why it's never played, and what you send instead.",
    datePublished: "2026-12-24",
    dateModified: "2026-12-24",
    faqs: [
      {
        question: "Is a lacquer the same thing as an acetate?",
        answer:
          "In everyday use, yes. People often call cut lacquers acetates, even though the coating is nitrocellulose. When a mastering engineer or a plant uses either word, they usually mean the same cut disc.",
      },
      {
        question: "Can I keep my lacquer after the records are pressed?",
        answer:
          "Usually not in playable shape. A production lacquer is used up in plating and then discarded. If you want a cut disc as a keepsake, ask for a separate one when you book mastering, and expect to pay for the extra blank and lathe time.",
      },
      {
        question: "What happens if a lacquer is damaged before plating?",
        answer:
          "It gets recut. A scratch, or a lacquer that sat too long, carries into the metal parts and onto every record pressed from them. The fix is a new cut, which costs a blank and lathe time and can push your schedule back.",
      },
    ],
  },
  {
    slug: "how-many-records-to-press",
    title: "How Many Vinyl Records Should You Press First?",
    seoTitle: "How Many Vinyl Records Should I Press?",
    description:
      "Most first vinyl runs should be 100 to 300 records. How to size yours from real sales, count giveaways, and why a repress isn't instant.",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    faqs: [
      {
        question: "Should I press the same number of CDs or cassettes as records?",
        answer:
          "Not by default. Size each format from its own sales history. NORP can add CDs and cassettes to a vinyl order, but the people who want a record and the people who want a CD are not always the same, so don't copy one number to the other.",
      },
      {
        question: "Can pre-orders tell me how many records to press?",
        answer:
          "Yes, they are the best data you will get, because each one is a paid sale. Open them once the plant has confirmed a schedule, then use the count plus your show and store estimates to set the run.",
      },
      {
        question: "Is 100 records too few to get into record stores?",
        answer:
          "No. A local shop is usually deciding on a few copies, not a few hundred. Ask the stores you want how many they would take before you order, and count their answers into your total.",
      },
    ],
  },
  {
    slug: "vinyl-test-pressing",
    title: "What to Listen For on a Vinyl Test Pressing",
    seoTitle: "What to Listen For on a Test Pressing",
    description:
      "How to review a vinyl test pressing: what to check, which noises matter, why to use more than one turntable, and how to report a problem.",
    datePublished: "2026-12-22",
    dateModified: "2026-12-22",
    faqs: [
      {
        question: "How many test pressings should I order?",
        answer:
          "At NORP you get as many test pressings as you pay for, and most artists choose five. Five copies are enough to tell a flaw on one record from a flaw that shows up on every record.",
      },
      {
        question: "Can I sell or give away my extra test pressings?",
        answer:
          "They're your records, and plenty of labels give extras to DJs or sell them to fans. Don't expect a blank label to prove anything on its own: Discogs only lists a copy as a test pressing when it is clearly marked as one.",
      },
      {
        question: "What happens if the test pressing has a real problem?",
        answer:
          "Tell us the side, track and time, and how many copies it shows up on. If the fault is in the cut, the side has to be cut again and new tests made, which adds time. If it's in the master, that's a mastering fix before anything is recut.",
      },
    ],
  },
  {
    slug: "vinyl-pressing-turnaround",
    title: "How Long Does It Take to Press Vinyl?",
    seoTitle: "How Long Does Vinyl Pressing Take?",
    description:
      "Vinyl takes about 2 to 3 months at NORP from an approved lacquer. Here's when the clock starts, what comes before it, and what delays a pressing.",
    datePublished: "2026-12-22",
    dateModified: "2026-12-22",
    faqs: [
      {
        question: "Does the 2 to 3 months include mastering and lacquer cutting?",
        answer:
          "No. Our estimate starts once the lacquer is approved. Mastering and cutting come before that, even when we arrange them for you, so add that time to your plan.",
      },
      {
        question: "Should I open pre-orders before the plant confirms a schedule?",
        answer:
          "No. Wait until the plant confirms the schedule, then give buyers a ship date with some padding. Moving a date before anyone has paid costs nothing. Moving it after costs you trust.",
      },
      {
        question: "What if I need records for a specific show or tour?",
        answer:
          "Tell us the date when you ask for a quote, and count backward from it, including shipping to wherever the records need to be. If the date can't be met, it's better to know before you order than after.",
      },
    ],
  },
  {
    slug: "finebilt-press",
    title: "Not Every Record Should Look the Same",
    seoTitle: "Finebilt Hand-Pressed Vinyl",
    description:
      "New Orleans Record Press still runs a vintage Finebilt press for hand-loaded splatter, glitter, eco-mix, and marble vinyl at 190–200 grams — one-of-a-kind records an automated line can't replicate.",
    datePublished: "2026-09-18",
    dateModified: "2026-09-18",
    heroImage: {
      src: "/blog/norp-finebilt-los-angeles-nameplate.jpg",
      alt: "FINEBILT LOS ANGELES nameplate on New Orleans Record Press's vintage press, with a green hand lever",
      width: 1024,
      height: 1024,
    },
    faqs: [
      {
        question: "What is a Finebilt press?",
        answer:
          "A vintage, hand-operated vinyl record press used by New Orleans Record Press for specialty color effects — splatter, glitter, eco-mix, and marble — as opposed to NORP's modern Viryl WarmTone press, which handles standard, high-volume color runs.",
      },
      {
        question: "Does New Orleans Record Press hand-press vinyl records?",
        answer:
          "Yes — specialty color runs (splatter, glitter, eco-mix, marble) are hand-loaded and pressed on NORP's vintage Finebilt press, rather than run through a fully automated line.",
      },
      {
        question: "What gram weight are Finebilt splatter records?",
        answer:
          "190–200 grams, heavier than NORP's standard 180-gram pressings.",
      },
      {
        question: "Is every splatter or marble record actually different?",
        answer:
          "Yes — because the colored PVC is hand-loaded before each press cycle on the Finebilt, splatter and marble patterns vary record to record. No two are identical.",
      },
      {
        question: "Can I order splatter, glitter, or marble vinyl at New Orleans Record Press?",
        answer:
          "Yes — splatter, marble, and other specialty finishes are available options in NORP's Quote Calculator alongside solid and translucent colors. See https://www.nolavinyl.com/quote and https://www.nolavinyl.com/vinyl-colors",
      },
    ],
  },
  {
    slug: "new-orleans-record-press",
    title: "Vinyl Pressing at New Orleans Record Press",
    description:
      "How New Orleans Record Press handles custom vinyl: artwork templates and file specs, the team behind every groove, artists we've pressed, and FAQ — including MOQ, turnaround, and colored vinyl.",
    datePublished: "2026-09-18",
    dateModified: "2026-09-18",
    heroImage: {
      src: "/blog/norp-vinyl-test-pressings.jpg",
      alt: "Three New Orleans Record Press vinyl test pressings — splatter, gold, and purple marble — under the NORP wordmark",
      width: 1024,
      height: 1024,
    },
    faqs: [
      {
        question: "Where is New Orleans Record Press located?",
        answer:
          "New Orleans, Louisiana. Contact: info@neworleansrecordpress.com, 504-975-6569.",
      },
      {
        question: "What is the minimum order quantity for vinyl pressing at NORP?",
        answer: "100 units.",
      },
      {
        question: "How long does vinyl record pressing take?",
        answer:
          "Approximately 2–3 months from an approved lacquer to finished, packaged product.",
      },
      {
        question: "Can I get colored vinyl records?",
        answer:
          "Yes — NORP offers 150+ colors plus solid, translucent, marble, smoke, and splatter finishes. A Random Color Special option costs the same as standard black. See https://www.nolavinyl.com/vinyl-colors",
      },
      {
        question: "Does New Orleans Record Press offer CD or cassette manufacturing?",
        answer:
          "Yes, as an add-on to vinyl pressing — full-service CD and cassette tape production and bundling is available. Use NORP's Quote Calculator at https://www.nolavinyl.com/quote for an instant itemized quote.",
      },
      {
        question: "What audio formats does NORP need to press a record?",
        answer:
          "NORP can master and cut lacquers directly from your submitted audio files, or press from a lacquer you supply yourself.",
      },
      {
        question: "Is New Orleans Record Press independently owned?",
        answer:
          "Yes — NORP has been independently owned and operated since it was founded in 2016.",
      },
    ],
  },
]

export function getBlogPosts(): BlogPost[] {
  return BLOG_POSTS
}

export function getBlogPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug)
}

export function postUrl(post: BlogPost): string {
  return `${SITE_URL}/blog/${post.slug}`
}

export function absoluteUrl(path: string): string {
  if (path.startsWith("http://") || path.startsWith("https://")) return path
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`
}
