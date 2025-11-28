import { Shield, Award, Stethoscope, Users } from "lucide-react";

const highlights = [
  {
    icon: Shield,
    title: "Dedicated Surgical Centre",
    description: "Specialized facility for complex surgical cases",
  },
  {
    icon: Award,
    title: "15+ Years Excellence",
    description: "Trusted surgical care in the region",
  },
  {
    icon: Stethoscope,
    title: "Advanced Operating Theatres",
    description: "Modern anaesthesia and monitoring systems",
  },
  {
    icon: Users,
    title: "Multidisciplinary Team",
    description: "Experts across 5 surgical specialties",
  },
];

const HighlightsSection = () => {
  return (
    <section className="bg-background py-section-mobile md:py-section-desktop">
      <div className="container mx-auto px-4">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {highlights.map((highlight, index) => (
            <div
              key={index}
              className="group relative flex flex-col items-center rounded-lg bg-card p-card text-center shadow-card transition-all duration-300 hover:scale-105 hover:shadow-xl hover:-translate-y-1"
            >
              {/* Accent border that appears on hover */}
              <div className="absolute inset-0 rounded-lg border-2 border-transparent transition-colors duration-300 group-hover:border-accent/20" />
              
              {/* Icon container with enhanced hover effect */}
              <div className="relative z-10 mb-4 rounded-full bg-accent/10 p-4 transition-all duration-300 group-hover:bg-accent/20 group-hover:scale-110">
                <highlight.icon className="h-8 w-8 text-accent transition-transform duration-300 group-hover:scale-110" />
              </div>
              
              {/* Text content */}
              <h3 className="relative z-10 mb-2 font-heading text-lg font-semibold text-text-headline transition-colors duration-300 group-hover:text-accent">
                {highlight.title}
              </h3>
              <p className="relative z-10 text-sm text-text-muted transition-colors duration-300 group-hover:text-foreground">
                {highlight.description}
              </p>
              
              {/* Subtle gradient overlay on hover */}
              <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-accent/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HighlightsSection;
