import { Shield, Award, Users, Heart, Stethoscope, Clock, Building2, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import surgicalImage from "@/assets/surgical-excellence.jpg";

const reasons = [
  {
    icon: Shield,
    title: "Dedicated Surgery-First Centre",
    description: "Specialized facility with focused expertise across five surgical disciplines"
  },
  {
    icon: Building2,
    title: "Advanced OT Infrastructure",
    description: "State-of-the-art operating theatres with strict infection control protocols"
  },
  {
    icon: Users,
    title: "Multidisciplinary Team",
    description: "Expert surgeons collaborating for complex cases and optimal outcomes"
  },
  {
    icon: Heart,
    title: "Continuity of Care",
    description: "Comprehensive support from pre-operative assessment to post-operative recovery"
  },
  {
    icon: Stethoscope,
    title: "Minimally Invasive Options",
    description: "Day-care and laparoscopic procedures for faster recovery times"
  },
  {
    icon: Star,
    title: "Legacy of Excellence",
    description: "15+ years of trusted surgical care serving our community"
  },
];

const WhyChooseSection = () => {
  return (
    <section className="relative bg-background py-section-mobile md:py-section-desktop overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          {/* Left: Feature cards */}
          <div>
            <div className="mb-10">
              <div className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-4 py-2 mb-4">
                <Award className="h-4 w-4 text-accent" />
                <span className="text-sm font-semibold text-accent">Why Choose Us</span>
              </div>
              <h2 className="mb-4 font-heading text-h2 text-text-headline">
                Excellence in Surgical Care
              </h2>
              <p className="text-body-lg text-text-light">
                We combine advanced surgical expertise with compassionate care to
                deliver exceptional outcomes.
              </p>
            </div>
            
            <div className="grid gap-4 grid-cols-1 sm:grid-cols-2">
              {reasons.map((reason, index) => (
                <div
                  key={index}
                  className="group relative rounded-xl border border-border/50 bg-card p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-accent/30"
                >
                  {/* Icon with gradient background */}
                  <div className="mb-3 inline-flex rounded-lg bg-gradient-to-br from-accent/20 to-primary/10 p-2.5 transition-transform group-hover:scale-110">
                    <reason.icon className="h-5 w-5 text-accent" />
                  </div>
                  
                  <h3 className="mb-2 font-semibold text-foreground text-base">
                    {reason.title}
                  </h3>
                  <p className="text-sm text-text-muted leading-relaxed">
                    {reason.description}
                  </p>
                  
                  {/* Hover accent line */}
                  <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-accent to-primary transition-all duration-300 group-hover:w-full rounded-b-xl" />
                </div>
              ))}
            </div>
            
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Button variant="premium" size="lg" asChild className="group">
                <Link to="/about">
                  Learn More About Us
                  <Award className="ml-2 h-5 w-5 transition-transform group-hover:scale-110" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild className="group">
                <Link to="/contact">
                  Book Consultation
                  <Clock className="ml-2 h-5 w-5 transition-transform group-hover:rotate-12" />
                </Link>
              </Button>
            </div>
          </div>

          {/* Right: Image with enhanced styling */}
          <div className="relative mt-8 lg:mt-0">
            {/* Decorative elements */}
            <div className="absolute -right-8 -top-8 h-72 w-72 rounded-full bg-gradient-to-br from-accent/20 to-primary/10 blur-3xl" />
            <div className="absolute -left-8 -bottom-8 h-64 w-64 rounded-full bg-gradient-to-tr from-primary/20 to-accent/10 blur-3xl" />
            
            {/* Main image container */}
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl shadow-2xl transform transition-transform duration-500 hover:scale-[1.02]">
              {/* Gradient overlay */}
              <div className="absolute inset-0 z-10 bg-gradient-to-br from-primary/10 via-transparent to-accent/10 pointer-events-none" />
              
              <img 
                src={surgicalImage} 
                alt="Surgical team at Curewell Surgical Centre demonstrating precision and care" 
                className="h-full w-full object-cover"
              />
              
              {/* Premium border */}
              <div className="absolute inset-0 rounded-3xl border border-white/20" />
            </div>

            {/* Stats badge */}
            <div className="absolute -bottom-6 -left-6 rounded-2xl bg-white/95 backdrop-blur-md p-6 shadow-2xl border border-accent/20">
              <div className="flex items-center gap-4">
                <div className="flex flex-col">
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">15+</span>
                    <span className="text-sm font-semibold text-text-muted">Years</span>
                  </div>
                  <p className="text-xs text-text-muted mt-1">Surgical Excellence</p>
                </div>
                <div className="h-12 w-px bg-border" />
                <div className="flex flex-col">
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">5</span>
                    <span className="text-sm font-semibold text-text-muted">Specialties</span>
                  </div>
                  <p className="text-xs text-text-muted mt-1">Expert Care</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSection;
