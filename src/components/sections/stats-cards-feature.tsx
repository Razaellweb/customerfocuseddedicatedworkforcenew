import { Shield, Clock, Users, DollarSign, Database, Zap } from "lucide-react";
import type { LucideProps } from "lucide-react";

interface StatCardProps {
  icon: React.ComponentType<LucideProps>;
  stat: string;
  label: string;
}

const stats: StatCardProps[] = [
  {
    icon: Clock,
    stat: "<50ms",
    label: "Entitlement Checks",
  },
  {
    icon: Shield,
    stat: "99.99%",
    label: "Uptime Guarantee",
  },
  {
    icon: Zap,
    stat: "Real-time",
    label: "Metering API",
  },
  {
    icon: Database,
    stat: "TB Scale",
    label: "Data Handling",
  },
  {
    icon: DollarSign,
    stat: "Multi-currency",
    label: "Global Billing",
  },
  {
    icon: Users,
    stat: "1000+",
    label: "Companies Trust Us",
  },
];

const StatsCardsFeature = () => {
  return (
    <section className="py-16 md:py-28 lg:py-32 bg-muted/50">
      <div className="container">
        <div className="flex flex-col gap-3 md:flex-row">
          <h2 className="flex-1 text-3xl font-semibold leading-tight tracking-tight text-balance md:text-4xl lg:text-5xl text-foreground">
            Performance You Can Rely On
          </h2>
          <p className="flex-1 text-lg font-medium text-muted-foreground md:max-w-md md:self-end">
            metrixx is engineered for high-volume, low-latency operations to support your growing business without compromise.
          </p>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 md:mt-12 lg:mt-20 lg:grid-cols-3">
          {stats.map((card, index) => {
            const Icon = card.icon;
            return (
              <div
                key={index}
                className="relative flex flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-b from-background to-primary/10 [aspect-ratio:3.5/2.6] transition-transform duration-300 ease-in-out hover:scale-105 md:[aspect-ratio:3.8/4] border border-border/50"
              >
                <div className="p-8 pb-2">
                  <Icon className="size-10 text-primary" />
                </div>
                <div className="p-6">
                  <div className="text-4xl font-semibold tracking-tight text-foreground">
                    {card.stat}
                  </div>
                  <div className="text-xl font-semibold tracking-tight text-muted-foreground">
                    {card.label}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default StatsCardsFeature;