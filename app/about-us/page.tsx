import Image from 'next/image';
import type { Metadata } from 'next';
import React from 'react';
import Reveal from '@/components/Reveal';

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about the origins of Eden's Pharm, our mission to restore wellness through clean formulations, and the values that guide our craft.",
};

/**
 * About Us page.
 *
 * This page tells the story of how Eden's Pharm came to be, in letters from
 * its two founders: Joe's story of the home experiment with electrolytes that
 * grew into a full line of products rooted in ancestral wisdom, then Brandon's
 * on where the idea and the name came from. The content is drawn from the original static site
 * and has been structured with semantic HTML and Tailwind CSS for
 * accessibility and clarity. Only approved images are used.
 */
export default function AboutUsPage() {
  return (
    <article className="space-y-12">
      {/* Hero section */}
      <section className="relative h-64 w-full overflow-hidden rounded">
        <Image
          src="/images/banner.png"
          alt="Eden's Pharm hero banner with flower reflection"
          fill
          sizes="100vw"
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <h1 className="text-4xl md:text-5xl font-cursive text-sand drop-shadow-lg">
            About Us
          </h1>
        </div>
      </section>
      {/* Joe's letter */}
      <Reveal as="section" className="mx-auto max-w-3xl space-y-6 rounded-xl border border-highlight/70 p-6 md:p-10">
        <p className="text-sm uppercase tracking-[0.3em] text-sand/70">A Letter from Our Founders</p>
        <h2 className="text-3xl font-bold font-cursive text-accent">
          A Return to the Garden. A Leap Forward in Wellness.
        </h2>
        <p className="leading-relaxed">
          Eden’s Pharm began the way many good stories do—with a problem and a
          question.
        </p>
        <h3 className="text-2xl font-semibold mt-4">From Kitchen Counter to Clinical Craft: Our Origin Story</h3>
        <p className="leading-relaxed">
          It started when I began following a ketovore diet. I quickly
          realised I needed a clean electrolyte supplement—but everything on the
          market was either packed with sugar, filled with cheap fillers, or
          had ingredients that interfered with each other. The few that almost
          got it right were prohibitively expensive.
        </p>
        <p className="leading-relaxed">
          So I decided to make my own. I went down a rabbit hole of research,
          testing and daily use until I landed on the Hydrasal: Raw
          formula—a simple, clean electrolyte blend that I still drink every
          day. It became the cornerstone of an entire hydration line.
        </p>
        <p className="leading-relaxed">
          But I couldn’t do it alone. I reached out to my friend—and now
          business partner—Brandon, and together we began formulating
          flavoured versions. Our first attempt? Let’s just say it was a noble
          failure. It tasted okay, but it didn’t meet our standards.
        </p>
        <p className="leading-relaxed">
          We had started off using a commercial sweetener blend that included
          stevia—which led to another rabbit hole. I learned that while stevia
          is generally safe for men, it’s a hormone disruptor for women and has
          even been used traditionally as a contraceptive in the Amazon. That
          wasn’t acceptable.
        </p>
        <p className="leading-relaxed">
          So I created our own: <strong>BeneDulce™</strong>, a clean, functional
          sweetener with a 1:1 sugar replacement ratio—powered by allulose,
          monk fruit, erythritol, xylitol and collagen.
        </p>
        <p className="leading-relaxed">
          Once that door opened, I couldn’t stop. I began reading every
          label—from supplements to seasonings—and was shocked at how many
          “health” products were hiding unnecessary or harmful ingredients. That
          realisation gave birth to our <strong>Elation™</strong> line of
          functional adaptogenic supplements and clean culinary blends.
        </p>
        <p className="leading-relaxed">
          Then one day, my sister asked if I could make her a face balm from
          tallow. Challenge accepted. Another rabbit hole. Another revelation.
          The result was our hero skincare product: Renew Balm—and eventually
          the launch of our <strong>Sanctus Unā</strong> line, a reverent return
          to ancestral skincare using grass‑fed tallow and botanicals.
        </p>
        <p className="italic leading-relaxed">
          I never set out to build a wellness company. But now that we have,
          we’re going to do it the right way.
        </p>
        <p className="font-semibold">— Joseph Schwiebert, Founder, Co‑CEO &amp; Chief Formulator, Eden’s Pharm</p>
      </Reveal>
      {/* Brandon's letter */}
      <Reveal as="section" className="mx-auto max-w-3xl space-y-5 rounded-xl border border-highlight/70 p-6 md:p-10">
        <p className="text-sm uppercase tracking-[0.3em] text-sand/70">A Letter from Our Founders</p>
        <h2 className="text-3xl font-bold font-cursive text-accent">Where It Began</h2>
        <p className="leading-relaxed">
          In 2021 my brother Bryce finally came to me, after I had discussed years earlier bringing
          a tremendous idea to life. He told me he finally was ready to get involved in this space.
          After discussing together a few structured products, he asked me what we should call
          them. After about 30 seconds I said ‘Elation’. He responded, ‘Oh man. That’s good.’ We
          both agreed that we should expand into any and all things that help people.
        </p>
        <p className="leading-relaxed">
          Bryce died March 29th, 2022, at the young age of 30. We were never able to pursue this
          together.
        </p>
        <p className="leading-relaxed">
          About six months later, I discussed the opportunity with my friend Andrew, all while
          moving forward with what Bryce and I were trying to pursue.
        </p>
        <p className="leading-relaxed">
          One day, while heading up into Briarcliff in Kansas City, Missouri, to check out some
          all‑natural products, Andrew asked me what the company would be called. Again it hit me
          immediately. I said ‘Edens Farm.’ He said to me… ‘Buddy, you shouldn’t do that, you may
          end up in hell.’ I thought that was funny.
        </p>
        <p className="leading-relaxed">
          Over the next few months, I began to talk with Joe, a good friend and now business
          partner. He has always been very ambitious, and I really loved that about him. We spoke
          for almost a year and a half about the direction of the newfound company. He ended up
          wanting to change the company name to Eden’s Pharm, which in my mind would be considered
          Eden’s pharmacy! (Especially because Edens Farm was taken online and was being sold for, I
          think, $5,000.) I thought it was perfect!
        </p>
        <p className="leading-relaxed">
          After a long time of discussion, figuring out the entire company’s direction, we decided
          the original idea was the best solution:
        </p>
        <ul className="space-y-2 border-l-2 border-accent/60 pl-4 italic">
          <li>All‑natural products for people who are like‑minded in health.</li>
          <li>Raw, natural ingredients from the earth.</li>
          <li>And a solid direction we all need to be headed in to begin with.</li>
        </ul>
        <p className="font-semibold">— Brandon Wilkerson, Founder, Co‑CEO &amp; COO, Eden’s Pharm</p>
      </Reveal>
      {/* Nature meets design */}
      <section className="space-y-6">
        <h3 className="text-2xl font-semibold">Where Nature Meets Design</h3>
        <p className="leading-relaxed">
          We don’t just make products. We make tools for daily restoration.
        </p>
        <p className="leading-relaxed">
          Whether it’s Hydrasal™ electrolytes engineered for functional
          hydration at home and in the field; Elation™ adaptogenic supplements
          designed for hormonal, neurological and energy support; Sanctus Unā
          skincare powered by grass‑fed tallow and regenerative botanicals; or
          our proprietary sweetener BeneDulce™, formulated to delight while
          enhancing metabolic health—every product begins with a problem worth
          solving and ends with a formulation worth trusting.
        </p>
      </section>
      {/* Our craft */}
      <section className="space-y-4">
        <h3 className="text-2xl font-semibold">Our Craft</h3>
        <p className="leading-relaxed">
          Our process is rigorous but simple:
        </p>
        <ul className="list-disc list-inside space-y-2">
          <li>Use only ingredients that serve a purpose.</li>
          <li>Avoid anything that doesn’t.</li>
          <li>Design formulations that synergise rather than compete.</li>
          <li>Prioritise transparency, sustainability and scientific grounding.</li>
        </ul>
        <p className="leading-relaxed">
          We honour clinical insight, ancestral wisdom and the elegance of
          restraint.
        </p>
      </section>
      {/* Our foundation */}
      <section className="space-y-4">
        <h3 className="text-2xl font-semibold">Our Foundation</h3>
        <p className="leading-relaxed">
          Eden’s Pharm is grounded in stewardship. Faith is not just part of
          our story—it’s the root of it. We believe that business is a form
          of ministry, and our responsibility is to serve, not just sell.
        </p>
        <p className="leading-relaxed">
          That means putting people over profit, purpose over trends and
          truth over convenience. We embrace clean design, regenerative
          sourcing and honest communication—because the best medicine is trust.
        </p>
      </section>
      {/* Our community */}
      <section className="space-y-4 mb-8">
        <h3 className="text-2xl font-semibold">Our Community</h3>
        <p className="leading-relaxed">We build for:</p>
        <ul className="list-disc list-inside space-y-2">
          <li>Mothers and fathers seeking clean tools for their family’s health</li>
          <li>Homesteaders and healers reclaiming ancestral wisdom</li>
          <li>Athletes, workers and professionals demanding performance without compromise</li>
          <li>Faith‑led consumers who want values and products to align</li>
        </ul>
        <p className="leading-relaxed">
          Eden’s Pharm is not for everyone. But if you’ve ever longed for
          wellness that’s elegant, effective and ethical… you just found home.
        </p>
      </section>
    </article>
  );
}