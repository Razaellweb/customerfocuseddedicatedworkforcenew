import Image from "next/image";

const logos = [
  {
    href: "https://mercury.com",
    src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/ba5fbe44-df8f-46e9-80c8-7a4a72ac10c0-streamline-nextjs-template-vercel-app/assets/svgs/mercury-2.svg",
    alt: "Mercury",
    width: 143,
    height: 26,
  },
  {
    href: "https://watershed.com",
    src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/ba5fbe44-df8f-46e9-80c8-7a4a72ac10c0-streamline-nextjs-template-vercel-app/assets/svgs/watershed-3.svg",
    alt: "Watershed",
    width: 154,
    height: 31,
  },
  {
    href: "https://retool.com",
    src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/ba5fbe44-df8f-46e9-80c8-7a4a72ac10c0-streamline-nextjs-template-vercel-app/assets/svgs/retool-4.svg",
    alt: "Retool",
    width: 113,
    height: 22,
  },
  {
    href: "https://descript.com",
    src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/ba5fbe44-df8f-46e9-80c8-7a4a72ac10c0-streamline-nextjs-template-vercel-app/assets/svgs/descript-5.svg",
    alt: "Descript",
    width: 112,
    height: 27,
  },
  {
    href: "https://perplexity.ai",
    src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/ba5fbe44-df8f-46e9-80c8-7a4a72ac10c0-streamline-nextjs-template-vercel-app/assets/svgs/perplexity-6.svg",
    alt: "Perplexity",
    width: 141,
    height: 32,
  },
  {
    href: "https://monzo.com",
    src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/ba5fbe44-df8f-46e9-80c8-7a4a72ac10c0-streamline-nextjs-template-vercel-app/assets/svgs/monzo-7.svg",
    alt: "Monzo",
    width: 104,
    height: 18,
  },
  {
    href: "https://ramp.com",
    src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/ba5fbe44-df8f-46e9-80c8-7a4a72ac10c0-streamline-nextjs-template-vercel-app/assets/svgs/ramp-8.svg",
    alt: "Ramp",
    width: 105,
    height: 28,
  },
  {
    href: "https://raycast.com",
    src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/ba5fbe44-df8f-46e9-80c8-7a4a72ac10c0-streamline-nextjs-template-vercel-app/assets/svgs/raycast-9.svg",
    alt: "Raycast",
    width: 128,
    height: 33,
  },
  {
    href: "https://arc.com",
    src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/ba5fbe44-df8f-46e9-80c8-7a4a72ac10c0-streamline-nextjs-template-vercel-app/assets/svgs/arc-10.svg",
    alt: "Arc",
    width: 90,
    height: 28,
  },
];

const LogoMarquee = () => {
  return (
    <section className="bg-sand-100 overflow-hidden py-12 md:py-20 lg:py-24">
      <div className="container text-center">
        <h2 className="text-xl font-semibold tracking-tight text-balance lg:text-3xl">
          Powering the world's best product teams.
          <br />
          <span className="text-muted-foreground">
            From next-gen startups to established enterprises.
          </span>
        </h2>
      </div>
      <div className="relative mt-10">
        <div className="flex w-full">
          <div className="animate-marquee flex shrink-0 items-center gap-12">
            {logos.map((logo) => (
              <a key={logo.alt} href={logo.href} className="p-6">
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  width={logo.width}
                  height={logo.height}
                  className="object-contain transition-opacity hover:opacity-70"
                />
              </a>
            ))}
          </div>
          <div
            className="animate-marquee flex shrink-0 items-center gap-12"
            aria-hidden="true"
          >
            {logos.map((logo) => (
              <a key={`${logo.alt}-duplicate`} href={logo.href} className="p-6">
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  width={logo.width}
                  height={logo.height}
                  className="object-contain transition-opacity hover:opacity-70"
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LogoMarquee;