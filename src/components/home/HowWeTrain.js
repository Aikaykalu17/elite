import Image from "next/image";

import { ButtonLink } from "@/components/ui/Button";

// The same five focus areas listed on the Programs page, in the same words.
const pillars = [
  {
    title: "Technical skills",
    text: "Ball control, passing, shooting and more.",
  },
  {
    title: "Physical development",
    text: "Speed, strength, agility and endurance.",
  },
  {
    title: "Mental toughness",
    text: "Confidence, focus and resilience.",
  },
  {
    title: "Emotional intelligence",
    text: "Understanding the game and making smart decisions.",
  },
  {
    title: "Character and values",
    text: "Discipline, respect, teamwork and leadership.",
  },
];

// Facts already published elsewhere on the site (About and Programs pages).
const facts = [
  { label: "Founded", value: "2018" },
  { label: "Age groups", value: "U-13 to Senior" },
  { label: "Trials", value: "Every month" },
  { label: "Home ground", value: "Turf Arena, Wuse" },
];

export default function HowWeTrain() {
  return (
    <section aria-labelledby="train-title" className="pb-20 md:pb-28">
      <div className="page-wrap">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="relative pb-10 lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-surface-2">
              <Image
                src="/images/coneWork.webp"
                alt="Elite FC players in black and gold training kit run a cone and ladder drill on the grass pitch."
                fill
                sizes="(min-width: 1024px) 34rem, 100vw"
                className="object-cover"
              />
            </div>
            <div className="absolute bottom-0 left-4 w-[46%] overflow-hidden rounded-2xl border-4 border-bg bg-surface-2 sm:left-6">
              <div className="relative aspect-[4/3]">
                <Image
                  src="/images/listening.webp"
                  alt="A coach talks to a huddle of Elite FC players during a break in training."
                  fill
                  sizes="(min-width: 1024px) 16rem, 46vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <h2 id="train-title" className="font-display text-h2 text-fg">
              How we train
            </h2>
            <p className="mt-4 max-w-md text-lg text-muted">
              Every session builds the whole player, not just the footballer.
            </p>

            <ol className="mt-8">
              {pillars.map(({ title, text }, index) => (
                <li
                  key={title}
                  className="grid grid-cols-[3.25rem_1fr] items-baseline gap-x-2 border-t border-line py-5 last:border-b"
                >
                  <span
                    aria-hidden="true"
                    className="font-display text-3xl leading-none font-bold text-accent-ink"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-display text-h3 text-fg">{title}</h3>
                    <p className="mt-1 text-muted">{text}</p>
                  </div>
                </li>
              ))}
            </ol>

            <ButtonLink
              href="/programs"
              variant="outline"
              className="mt-8"
            >
              Programs and training
            </ButtonLink>
          </div>
        </div>

        <dl className="mt-16 grid grid-cols-2 gap-x-6 gap-y-6 border-t-2 border-accent pt-6 md:grid-cols-4">
          {facts.map(({ label, value }) => (
            <div key={label}>
              <dt className="text-sm text-muted">{label}</dt>
              <dd className="mt-0.5 font-display text-2xl leading-tight font-bold text-fg">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
