type HeroSection = {
  model: string;
  eyebrow: string;
  image: string;
  href: string;
};

const heroSections: HeroSection[] = [
  {
    model: "NEW iX",
    eyebrow: "The",
    image:
      "https://bmw.scene7.com/is/image/BMW/iX:3to1?fmt=webp&wid=2560&hei=853",
    href: "/ix.html",
  },
  {
    model: "NEW X5",
    eyebrow: "The",
    image:
      "https://bmw.scene7.com/is/image/BMW/X5-7:3to1?fmt=webp&wid=2560&hei=853",
    href: "/models.html",
  },
  {
    model: "NEW X3",
    eyebrow: "The",
    image:
      "https://bmw.scene7.com/is/image/BMW/x3-mobile-banner-image-1:3to1?fmt=webp&wid=2560&hei=853",
    href: "/models.html",
  },
  {
    model: "7 Series",
    eyebrow: "The all-new",
    image:
      "https://bmw.scene7.com/is/image/BMW/DI21_000048047_3000_3000:3to1?fmt=webp&wid=2560&hei=853",
    href: "/x7.html",
  },
];

const quickLinks = [
  { title: "BMW electric", href: "/electric.html", symbol: "ϟ" },
  { title: "Take a test drive", href: "/testdrive.html", symbol: "↗" },
  { title: "Build your own", href: "/config.html", symbol: "⚙" },
];

function ModelHero({ section }: { section: HeroSection }) {
  return (
    <section className="relative isolate flex w-full flex-col overflow-hidden text-white md:aspect-[3/1] md:justify-end">
      <img
        src={section.image}
        alt=""
        aria-hidden="true"
        className="block aspect-[3/1] w-full object-cover object-center md:absolute md:inset-0 md:-z-20 md:h-full"
      />
      <div className="absolute inset-0 -z-10 hidden md:block bg-gradient-to-r from-black/60 via-black/15 to-transparent" />

      <div className="w-full max-w-2xl px-6 py-6 sm:px-10 lg:px-16 lg:pb-14">
        <p className="text-base font-light sm:text-xl">{section.eyebrow}</p>
        <h1 className="mt-1 text-3xl font-semibold tracking-wide sm:text-4xl lg:text-6xl">
          {section.model}
        </h1>
        <a
          href={section.href}
          className="mt-5 inline-flex min-w-32 items-center justify-center bg-[#1c69d4] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0653a5]"
        >
          Discover
        </a>
      </div>
    </section>
  );
}

function ModelSeparator() {
  return (
    <div
      aria-hidden="true"
      className="h-5 w-full bg-gradient-to-r from-white via-neutral-300 to-white sm:h-7"
    />
  );
}

function QuickLinks() {
  return (
    <section className="bg-white px-5 py-7 text-black sm:px-8 sm:py-9">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center text-2xl font-semibold sm:text-3xl">
          Find your BMW
        </h2>

        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          {quickLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group flex min-h-20 items-center justify-center gap-3 border border-gray-200 px-4 py-4 text-center transition hover:border-[#1c69d4]"
            >
              <span
                aria-hidden="true"
                className="text-2xl text-[#1c69d4]"
              >
                {link.symbol}
              </span>
              <span className="text-sm font-semibold group-hover:text-[#1c69d4] sm:text-base">
                {link.title}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-black">

      <main className="w-full">
        <ModelHero section={heroSections[0]} />
        {/* <ModelSeparator /> */}

        <QuickLinks />
        {/* <ModelSeparator /> */}

        {heroSections.slice(1).map((section) => (
          <div key={section.model}>
            <ModelHero section={section} />
            <ModelSeparator />
          </div>
        ))}
      </main>

    </div>
  );
}