"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqData = [
  {
    question: "What is Streamline?",
    answer:
      "Streamline is a fit-for-purpose tool for planning and building modern software products. It's built on the habits that make the best product teams successful: staying focused, moving quickly, and always aiming for high-quality work.",
  },
  {
    question: "How is Streamline different Linear and Jira?",
    answer:
      "Unlike general-purpose tools like Linear and Jira, Streamline is specifically tailored for post-modern product teams. It simplifies workflows, integrates progress tracking, and focuses on collaboration without the clutter of features you don't need.",
  },
  {
    question: "How do I update my account ?",
    answer:
      "You can update your account information, including your email, password, and billing details, from the 'Account Settings' page. Simply log in and navigate to the settings section from your user dashboard.",
  },
  {
    question: "Is support free, or do I need to Google everything?",
    answer:
      "All our plans, including the free tier, come with access to our community support channels. Paid plans include dedicated email support to ensure you get the help you need quickly and efficiently.",
  },
  {
    question: "Are you going to be subsumed by AI?",
    answer:
      "We are actively integrating AI to enhance Streamline's capabilities, such as smart instructions and cycle analysis. Our goal is to leverage AI to make product teams more effective, not to be replaced by it. Our focus remains on human-centric collaboration.",
  },
  {
    question: "Are you going to be subsumed by AI?",
    answer:
      "We are actively integrating AI to enhance Streamline's capabilities, such as smart instructions and cycle analysis. Our goal is to leverage AI to make product teams more effective, not to be replaced by it. Our focus remains on human-centric collaboration.",
  },
  {
    question: "How do I update my account?",
    answer:
      "You can update your account information, including your email, password, and billing details, from the 'Account Settings' page. Simply log in and navigate to the settings section from your user dashboard.",
  },
  {
    question: "What if I break my laptop using this app?",
    answer:
      "Streamline is a web-based application and is highly unlikely to cause any damage to your hardware. If you encounter any technical issues, please contact our support team. We are not liable for hardware failures unrelated to our software's direct operation.",
  },
  {
    question: "What is the best metaphor for using LLMs?",
    answer:
      "A great metaphor for using Large Language Models (LLMs) is having an incredibly knowledgeable, fast, but sometimes literal-minded intern. You need to provide clear, precise instructions to get high-quality output, and it's always wise to review their work.",
  },
];

const FaqSection = () => {
  return (
    <section className="py-16 md:py-28 lg:py-32">
      <div className="container">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-center text-3xl font-semibold tracking-tight md:text-4xl lg:text-5xl">
            Frequently Asked Questions
          </h2>
          <Accordion type="single" collapsible className="mt-12 w-full">
            {faqData.map((faq, index) => (
              <AccordionItem value={`item-${index + 1}`} key={index}>
                <AccordionTrigger className="py-6 text-left text-lg font-medium hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="pb-6 text-base text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FaqSection;