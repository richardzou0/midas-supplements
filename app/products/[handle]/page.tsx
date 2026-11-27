import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BuyBox } from "@/components/BuyBox";
import { ProductGallery } from "@/components/ProductGallery";
import { Reveal } from "@/components/Reveal";
import { BenefitList, FaqList, IronWarning, Reviews, SupplementFacts } from "@/components/sections";
import { Eyebrow } from "@/components/ui";
import { reviews, type Faq } from "@/lib/content";
import { getProduct, perDay, products, type Product } from "@/lib/products";

export function generateStaticParams() {
  return products.map((p) => ({ handle: p.handle }));
}

export async function generateMetadata({ params }: { params: Promise<{ handle: string }> }): Promise<Metadata> {
  const p = getProduct((await params).handle);
  return p ? { title: p.name, description: p.tagline } : {};
}

// Extra gallery shots per product (the hero shot comes from lib/products.ts)
const extraImages: Record<string, { src: string; alt: string }[]> = {
  "daily-pair": [{ src: "/images/sun.jpg", alt: "Midas Sun pack with gold softgels in morning light" }],
  sun: [{ src: "/images/water-light.jpg", alt: "A glass of water on a sunlit table" }],
  iron: [{ src: "/images/hand-mug.jpg", alt: "A hand holding a mug at a desk" }],
  "starter-kit": [{ src: "/images/pair-hero.jpg", alt: "The Daily Pair pack with one gold and one copper capsule" }],
};

// The Pair page uses the benefit lines from the product mockup. Each still gets a <Star /> to the FDA disclaimer.
const benefitsFor = (p: Product) =>
  p.handle === "daily-pair"
    ? ["Supports energy levels.", "Supports healthy iron and vitamin D levels.", "Gentle iron that won't upset your stomach."]
    : p.benefits;

const eyebrowFor = (p: Product) => (p.handle === "daily-pair" ? "Sun + Iron · AM / PM" : p.short);

const productFaqs: Faq[] = [
  {
    group: "Taking it",
    q: "Will the iron upset my stomach?",
    a: "Midas Iron uses iron bisglycinate, a chelated form that is generally gentler than ferrous sulfate. Take it at night, away from coffee and calcium.",
  },
  {
    group: "Taking it",
    q: "When will I notice a difference?",
    a: "Give it weeks, not days. Levels build gradually; we suggest retesting after about 12 weeks.",
  },
  {
    group: "Taking it",
    q: "Can I take both together?",
    a: "They are split on purpose: vitamin D with food in the morning, iron at night away from calcium and coffee, which can reduce iron absorption.",
  },
  {
    group: "Is it for me?",
    q: "Is iron right for me if I am 50+ or post-menopausal?",
    a: "Not always. Start with the Starter Kit test or ask your doctor first. Midas Sun on its own may be the better fit.",
    link: { href: "/products/sun", label: "See Midas Sun" },
  },
];

function CapsuleIcon({ tone }: { tone: "gold" | "ember" }) {
  const bg =
    tone === "gold"
      ? "linear-gradient(110deg, #F2CF7E, #C8962E 50%, #9E711C)"
      : "linear-gradient(110deg, #B8774F, #8A4B2A 50%, #66351C)";
  return <span aria-hidden="true" className="block h-[50px] w-[22px] rounded-full" style={{ background: bg }} />;
}

export default async function ProductPage({ params }: { params: Promise<{ handle: string }> }) {
  const product = getProduct((await params).handle);
  if (!product) notFound();

  const sun = getProduct("sun")!;
  const iron = getProduct("iron")!;
  const pair = getProduct("daily-pair")!;
  const isBundle = product.handle === "daily-pair" || product.handle === "starter-kit";
  const images = [{ src: product.image, alt: `${product.name} pack` }, ...(extraImages[product.handle] ?? [])];
  const faqItems = product.hasIron ? productFaqs : productFaqs.filter((f) => !f.q.includes("upset my stomach"));

  // How much the Pair saves per day over buying Sun and Iron separately (90-day subscription)
  const pairSaving = perDay(sun.subscribe[90] + iron.subscribe[90] - pair.subscribe[90], 90);

  // One Supplement Facts panel per capsule
  const panels =
    product.handle === "sun"
      ? [{ p: sun, serving: "Midas Sun · Serving size 1 softgel (AM)" }]
      : product.handle === "iron"
        ? [{ p: iron, serving: "Midas Iron · Serving size 1 capsule (PM)" }]
        : [
            { p: sun, serving: "Midas Sun · Serving size 1 softgel (AM)" },
            { p: iron, serving: "Midas Iron · Serving size 1 capsule (PM)" },
          ];

  // When-to-take cards
  const timing = [
    ...(product.handle !== "iron"
      ? [{ label: "AM · Sun", tone: "text-gold-deep", text: isBundle ? "With breakfast. D3 is fat-soluble." : sun.timingDetail }]
      : []),
    ...(product.handle !== "sun"
      ? [{ label: "PM · Iron", tone: "text-ember", text: isBundle ? "Before bed. Avoid coffee, tea, calcium and dairy within 2 hours." : iron.timingDetail }]
      : []),
  ];

  // Cross-sell: Sun and Iron pages point at the Pair; the Pair page keeps the mockup's wording
  const crossSell =
    product.handle === "starter-kit"
      ? null
      : product.handle === "sun"
        ? { tone: "gold" as const, own: "Midas Sun", other: "Midas Iron", href: "/products/daily-pair" }
        : { tone: "ember" as const, own: "Midas Iron", other: "Midas Sun", href: product.handle === "daily-pair" ? "#buy" : "/products/daily-pair" };

  return (
    <div className="site-wrap flex flex-col gap-24 pb-24 pt-24 lg:pt-28">
      <div>
        <nav aria-label="Breadcrumb" className="text-sm text-ink-soft">
          <Link href="/shop" className="text-gold-deep underline underline-offset-2 hover:text-ink">Shop</Link> / {product.name}
        </nav>

        <div className="mt-8 grid items-start gap-14 lg:grid-cols-[1.1fr_1fr]">
          <div className="min-w-0 lg:sticky lg:top-24">
            <ProductGallery images={images} name={product.name} facts={<SupplementFacts product={product} />} />
          </div>

          <div id="buy" className="flex min-w-0 scroll-mt-28 flex-col gap-7">
            <div className="flex flex-col gap-2.5">
              <Eyebrow>{eyebrowFor(product)}</Eyebrow>
              <h1 className="font-display text-5xl leading-none sm:text-[64px]">{product.name}</h1>
              <a href="#reviews" className="text-sm text-ink-soft hover:text-ink">
                <span className="text-gold-deep" aria-hidden="true">★★★★★</span>
                <span className="sr-only">Rated 5 out of 5</span> · {reviews.length} reviews
              </a>
            </div>

            <BenefitList benefits={benefitsFor(product)} />

            <BuyBox product={product} />

            <div className={`grid gap-3 ${timing.length > 1 ? "sm:grid-cols-2" : ""}`}>
              {timing.map((t) => (
                <div key={t.label} className="flex flex-col gap-1.5 rounded-2xl bg-sand p-[18px]">
                  <p className={`text-xs font-semibold uppercase tracking-[0.14em] ${t.tone}`}>{t.label}</p>
                  <p className="text-[15px]">{t.text}</p>
                </div>
              ))}
              {!isBundle && (
                <div className="flex flex-col gap-1.5 rounded-2xl border border-line p-[18px]">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ember">Avoid alongside</p>
                  <ul className="space-y-1 text-[15px]">
                    {product.avoid.map((a) => (
                      <li key={a}>— {a}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {product.hasIron && product.handle !== "starter-kit" && (
              <p className="text-sm text-ink-soft">
                Post-menopausal, or not sure you need iron?{" "}
                <Link href="/quiz" className="text-gold-deep underline underline-offset-2 hover:text-ink">Take the test first</Link> or ask your doctor.
              </p>
            )}
          </div>
        </div>
      </div>

      {crossSell && (
        <Reveal className="flex flex-wrap items-center gap-6 rounded-[20px] border border-ink/15 px-8 py-7">
          <CapsuleIcon tone={crossSell.tone} />
          <p className="min-w-0 flex-[1_1_360px]">
            <strong>Only {crossSell.own} in the cart?</strong> Add {crossSell.other} and switch to the Pair for {pairSaving}/day less than
            buying both.
          </p>
          <Link href={crossSell.href} className="inline-flex min-h-12 items-center rounded-full border border-ink px-[22px] font-medium transition hover:bg-ink hover:text-cream">
            Upgrade to the Pair
          </Link>
        </Reveal>
      )}

      <section aria-labelledby="facts" className="grid items-start gap-14 lg:grid-cols-[1fr_1.3fr]">
        <Reveal className="flex flex-col gap-4">
          <h2 id="facts" className="font-display text-4xl leading-[1.05] sm:text-5xl">Exactly what&apos;s inside. Nothing to decode.</h2>
          <p className="text-ink-soft">
            Plain forms, plain doses.{" "}
            <Link href="/whats-inside" className="text-gold-deep underline underline-offset-2 hover:text-ink">Why these forms →</Link>
          </p>
        </Reveal>
        <div className={`grid gap-5 ${panels.length > 1 ? "sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2" : ""}`}>
          {panels.map(({ p, serving }) => (
            <SupplementFacts key={p.handle} product={p} serving={serving} />
          ))}
        </div>
      </section>

      {product.hasIron && <IronWarning />}

      <section id="reviews" aria-labelledby="rev" className="flex scroll-mt-28 flex-col gap-6">
        <h2 id="rev" className="font-display text-4xl sm:text-[44px]">Reviews</h2>
        <Reviews variant="row" limit={3} />
      </section>

      <section aria-labelledby="pfaq" className="flex flex-col gap-4">
        <h2 id="pfaq" className="font-display mb-2 text-4xl sm:text-[44px]">Questions</h2>
        <FaqList items={faqItems} name="product-faq" openFirst />
      </section>
    </div>
  );
}
