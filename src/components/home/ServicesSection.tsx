import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Bone, Scissors, Ear, Activity, Sparkles, ArrowRight } from "lucide-react";

const services = [
  {
    icon: Bone,
    title: "Orthopaedics & Trauma",
    description:
      "Joint replacements, arthroscopy, trauma fixation, and sports injuries.",
  },
  {
    icon: Scissors,
    title: "General & Laparoscopic Surgery",
    description:
      "Hernia, gallbladder, appendix, and advanced minimally invasive procedures.",
  },
  {
    icon: Ear,
    title: "ENT Surgery",
    description:
      "Sinus, tonsil, ear procedures, and voice disorder treatments.",
  },
  {
    icon: Activity,
    title: "Surgical Oncology",
    description:
      "Tumor resections, breast conservation, and GI oncology procedures.",
  },
  {
    icon: Sparkles,
    title: "Plastic & Reconstructive",
    description:
      "Trauma reconstruction, burns, post-oncology reconstruction, and corrections.",
  },
];

const ServicesSection = () => {
  const colors = [
    { from: "from-blue-500", to: "to-blue-600", bg: "bg-blue-500/10", hover: "group-hover:bg-blue-500/20" },
    { from: "from-teal-500", to: "to-teal-600", bg: "bg-teal-500/10", hover: "group-hover:bg-teal-500/20" },
    { from: "from-purple-500", to: "to-purple-600", bg: "bg-purple-500/10", hover: "group-hover:bg-purple-500/20" },
    { from: "from-red-500", to: "to-red-600", bg: "bg-red-500/10", hover: "group-hover:bg-red-500/20" },
    { from: "from-pink-500", to: "to-pink-600", bg: "bg-pink-500/10", hover: "group-hover:bg-pink-500/20" },
  ];

  return (
    <section className="relative bg-background-soft py-section-mobile md:py-section-desktop overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="mb-12 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-4 py-2 mb-4">
            <Sparkles className="h-4 w-4 text-accent" />
            <span className="text-sm font-semibold text-accent">Our Specialties</span>
          </div>
          <h2 className="mb-4 font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-text-headline">
            Comprehensive Surgical Care
          </h2>
          <p className="mx-auto max-w-2xl text-base md:text-lg text-text-light">
            Five integrated specialties delivered by experienced surgical consultants
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative rounded-3xl bg-card border border-border/50 overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:border-accent/30"
            >
              {/* Gradient top bar */}
              <div className={`h-1.5 bg-gradient-to-r ${colors[index].from} ${colors[index].to}`} />
              
              {/* Card content */}
              <div className="p-6 md:p-8">
                {/* Icon with animated background */}
                <div className="relative mb-6">
                  <div className={`absolute inset-0 ${colors[index].bg} ${colors[index].hover} rounded-2xl blur-xl transition-all duration-300`} />
                  <div className={`relative inline-flex rounded-2xl bg-gradient-to-br ${colors[index].from} ${colors[index].to} p-4 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 shadow-lg`}>
                    <service.icon className="h-7 w-7 text-white" />
                  </div>
                </div>
                
                {/* Title */}
                <h3 className="mb-3 font-heading text-xl md:text-2xl font-bold text-card-foreground transition-colors group-hover:text-accent">
                  {service.title}
                </h3>
                
                {/* Description */}
                <p className="mb-6 text-sm md:text-base text-text-muted leading-relaxed">
                  {service.description}
                </p>
                
                {/* CTA Button */}
                <Button
                  variant="ghost"
                  size="sm"
                  className="group/btn text-accent hover:text-accent/80 hover:bg-accent/5 p-0 h-auto font-semibold"
                  asChild
                >
                  <Link to="/services" className="inline-flex items-center">
                    View Details
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                  </Link>
                </Button>
              </div>
              
              {/* Animated gradient overlay on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${colors[index].from} ${colors[index].to} opacity-0 group-hover:opacity-5 transition-opacity duration-500 pointer-events-none`} />
              
              {/* Bottom accent line animation */}
              <div className={`absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r ${colors[index].from} ${colors[index].to} transition-all duration-500 group-hover:w-full`} />
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <p className="text-text-muted mb-4">Need help choosing the right specialty?</p>
          <Button variant="outline" size="lg" asChild className="group">
            <Link to="/contact">
              Talk to Our Team
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
