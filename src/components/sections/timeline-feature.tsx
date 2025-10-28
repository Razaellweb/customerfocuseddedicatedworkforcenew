import {
  Blend,
  ChartNoAxesColumn,
  CircleDot,
  Diamond,
  type LucideIcon,
} from "lucide-react";

interface TimelineItemProps {
  icon: LucideIcon;
  title: string;
  description: string;
  isLast?: boolean;
}

const timelineItems: Omit<TimelineItemProps, "isLast">[] = [
  {
    icon: CircleDot,
    title: "Tailored workflows",
    description: "Track progress across custom issue flows for your team.",
  },
  {
    icon: Blend,
    title: "Cross-team projects",
    description: "Collaborate across teams and departments.",
  },
  {
    icon: Diamond,
    title: "Milestones",
    description: "Break projects down into concrete phases.",
  },
  {
    icon: ChartNoAxesColumn,
    title: "Progress insights",
    description: "Track scope, velocity, and progress over time.",
  },
];

const TimelineItem = ({
  icon: Icon,
  title,
  description,
  isLast = false,
}: TimelineItemProps) => {
  return (
    <div className={`relative pl-12 ${isLast ? "" : "pb-12"}`}>
      <div className="absolute left-4 top-1 -translate-x-1/2">
        <div className="flex size-8 items-center justify-center rounded-full border bg-background">
          <Icon className="size-4 text-muted-foreground" />
        </div>
      </div>
      <div>
        <h3 className="font-inter text-lg font-semibold">{title}</h3>
        <p className="mt-1 text-sm text-muted-foreground">{description}</p>
      </div>
    </div>
  );
};

const TimelineFeature = () => {
  return (
    <section className="py-16 md:py-28 lg:py-32">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance text-3xl font-semibold tracking-tight md:text-4xl lg:text-5xl">
            Streamline your resource allocation and execution
          </h2>
          <p className="mt-6 text-lg font-medium text-muted-foreground">
            Streamline is built on the habits that make the best product teams
            successful: staying focused, moving quickly, and always aiming for
            high-quality work.
          </p>
        </div>

        <div className="relative mx-auto mt-12 max-w-xl md:mt-20">
          <div className="absolute left-4 top-2 bottom-8 w-px -translate-x-1/2 bg-border"></div>
          <div className="absolute left-4 top-1/4 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-border"></div>
          <div className="absolute left-4 top-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-border"></div>
          <div className="absolute left-4 top-3/4 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-border"></div>

          <div>
            {timelineItems.map((item, index) => (
              <TimelineItem
                key={item.title}
                icon={item.icon}
                title={item.title}
                description={item.description}
                isLast={index === timelineItems.length - 1}
              />
            ))}
          </div>
        </div>
        <h4 className="mt-8 text-center text-sm font-medium text-muted-foreground">
          Issue tracking with more noise.
        </h4>
      </div>
    </section>
  );
};

export default TimelineFeature;