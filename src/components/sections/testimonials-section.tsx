import Image from 'next/image';

const testimonialsData = [
  {
    quote: "Streamline has been a game-changer for our team. We're shipping features faster and with more confidence than ever before. It's the backbone of our product development process.",
    author: {
      name: "Amy Chase",
      role: "Product Manager, Retool",
      avatar: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/ba5fbe44-df8f-46e9-80c8-7a4a72ac10c0-streamline-nextjs-template-vercel-app/assets/images/amy-chase-10.webp",
    },
  },
  {
    quote: "The level of detail and polish in Streamline is outstanding. It's clear that it was designed by people who truly understand product development. The UI is clean, fast, and a joy to use.",
    author: {
      name: "Victoria Smith",
      role: "Head of Design, Perplexity",
      avatar: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/ba5fbe44-df8f-46e9-80c8-7a4a72ac10c0-streamline-nextjs-template-vercel-app/assets/images/victoria-smith-11.webp",
    },
  },
  {
    quote: "We've tried every project management tool out there. Streamline is the first one that has actually made our lives easier. It's powerful without being complicated.",
    author: {
      name: "Kevin Yam",
      role: "Engineering Lead, Watershed",
      avatar: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/ba5fbe44-df8f-46e9-80c8-7a4a72ac10c0-streamline-nextjs-template-vercel-app/assets/images/kevin-yam-12.webp",
    },
  },
  {
    quote: "The seamless integration of strategy and execution is what sets Streamline apart. It has helped us align our entire company around our product vision.",
    author: {
      name: "Kundo Marta",
      role: "CEO, Monzo",
      avatar: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/ba5fbe44-df8f-46e9-80c8-7a4a72ac10c0-streamline-nextjs-template-vercel-app/assets/images/kundo-marta-13.webp",
    },
  },
  {
    quote: "From roadmapping to issue tracking, Streamline covers all our needs in one beautifully designed package. Their customer support is also top-notch.",
    author: {
      name: "Jonas Kotara",
      role: "Founder, Arc",
      avatar: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/ba5fbe44-df8f-46e9-80c8-7a4a72ac10c0-streamline-nextjs-template-vercel-app/assets/images/jonas-kotara-14.webp",
    },
  },
  {
    quote: "Streamline strikes the perfect balance between simplicity and power. It's easy enough for anyone to pick up, but has the depth to support complex projects.",
    author: {
      name: "Sarah Johnson",
      role: "CTO, Ramp",
      avatar: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/ba5fbe44-df8f-46e9-80c8-7a4a72ac10c0-streamline-nextjs-template-vercel-app/assets/images/amy-chase-10.webp",
    },
  },
];

const TestimonialsSection = () => {
  return (
    <section id="testimonials" className="bg-background py-16 md:py-28 lg:py-32">
      <div className="container">
        <div className="text-center">
          <h2 className="text-3xl font-semibold tracking-tight text-foreground md:text-4xl lg:text-5xl">
            Trusted by product builders
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg font-medium text-muted-foreground">
            Streamline is built on the habits that make the best product teams
            successful: staying focused, moving quickly, and always aiming for
            high-quality work.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {testimonialsData.map((testimonial, index) => (
            <div
              key={index}
              className="flex flex-col rounded-[24px] border bg-card p-6 text-card-foreground shadow-sm transition-shadow hover:shadow-lg"
            >
              <blockquote className="flex-1 text-base">
                “{testimonial.quote}”
              </blockquote>
              <footer className="mt-6 flex items-center gap-4">
                <Image
                  src={testimonial.author.avatar}
                  alt={`Avatar of ${testimonial.author.name}`}
                  width={48}
                  height={48}
                  className="size-12 rounded-full object-cover"
                />
                <div>
                  <div className="font-semibold">{testimonial.author.name}</div>
                  <div className="text-sm text-muted-foreground">
                    {testimonial.author.role}
                  </div>
                </div>
              </footer>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;