"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const valueProps = [
  "Real-time usage metering for accurate consumption tracking",
  "Dynamic pricing engine to adapt to business needs",
  "Seamless entitlement management with low-latency checks",
  "Stripe-powered billing with multi-currency and vat/gst support"
];

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden pt-16 md:pt-24 lg:pt-32 bg-background">
      <div className="relative container space-y-8 lg:space-y-12">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl lg:text-6xl text-foreground">
            metrixx
          </h1>
          <p className="text-muted-foreground mt-3 text-3xl font-medium leading-[1.3] md:text-4xl lg:text-5xl">
            Modern usage-based billing & entitlement management for saas, ai, and api businesses
          </p>
          <p className="mt-4 text-xl text-muted-foreground max-w-2xl">
            metrixx empowers saas, ai, and api-driven companies with real-time metering, dynamic pricing, entitlement management, and seamless stripe billing. built for scalability with developer sdks, intuitive dashboards, and global compliance.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 max-w-2xl">
          {valueProps.map((prop, index) => (
            <div key={index} className="flex gap-2.5">
              <div className="mt-1 size-4 shrink-0">
                <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <p className="font-semibold text-foreground">{prop}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <Button asChild size="lg">
            <a href="https://metrixx.com/signup">
              Get started free <ArrowRight className="ml-2 size-4" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
