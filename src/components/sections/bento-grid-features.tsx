import React from "react";
import { 
  BarChart3, 
  Settings, 
  Shield, 
  CreditCard, 
  Code, 
  Database, 
  AlertCircle, 
  User, 
  Globe 
} from "lucide-react";

const features = [
  {
    title: "Real-time Metering API",
    description: "Track consumption with idempotent events and threshold alerts for accurate billing.",
    icon: BarChart3,
    className: "md:col-span-2 lg:col-span-2",
  },
  {
    title: "Dynamic Pricing Engine",
    description: "Adapt pricing models dynamically with proration on plan migrations.",
    icon: Settings,
    className: "",
  },
  {
    title: "Entitlement Management",
    description: "Low-latency cached checks under 50ms for seamless user access control.",
    icon: Shield,
    className: "",
  },
  {
    title: "Stripe-Powered Billing",
    description: "Handle failed payments and support multi-currency with VAT/GST compliance.",
    icon: CreditCard,
    className: "",
  },
  {
    title: "Developer SDKs",
    description: "Easy integration with Node.js and Python SDKs for your stack.",
    icon: Code,
    className: "",
  },
];

const FeatureCard = ({
  title,
  description,
  icon: Icon,
  className,
}: {
  title: string;
  description: string;
  icon: React.ElementType;
  className?: string;
}) => {
  const isWide = className?.includes("lg:col-span-2");

  return (
    <div
      className={`bg-card rounded-[24px] p-6 shadow-lg overflow-hidden transition-all duration-300 ease-in-out hover:shadow-xl group ${className ?? ""}`}
    >
      <div className={`flex flex-col justify-between h-full ${isWide ? "md:flex-row md:items-center md:gap-8" : ""}`}>
        <div className={`${isWide ? "max-md:mb-6" : ""} flex-1`}>
          <div className="flex items-center gap-3 mb-4">
            <Icon className="h-8 w-8 text-primary" />
            <h3 className="text-xl font-semibold tracking-tight text-foreground">{title}</h3>
          </div>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
        {isWide && (
          <div className="w-48 h-32 bg-muted rounded-xl flex items-center justify-center">
            <span className="text-muted-foreground text-xs">Feature Visualization</span>
          </div>
        )}
      </div>
    </div>
  );
};

const BentoGridFeatures = () => {
  return (
    <section id="features" className="py-16 md:py-28 lg:py-32 bg-background">
      <div className="container">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight text-balance md:text-4xl lg:text-5xl text-foreground">
            Core Features for Scalable Billing
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            Build robust usage-based billing with our comprehensive platform.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, i) => (
            <FeatureCard
              key={i}
              title={feature.title}
              description={feature.description}
              icon={feature.icon}
              className={feature.className}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default BentoGridFeatures;