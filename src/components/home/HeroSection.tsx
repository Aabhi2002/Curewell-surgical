import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import heroImage from "@/assets/hero-surgery-team.jpg";

const HeroSection = () => {
  return (
    <section 
      className="relative min-h-[500px] md:min-h-[650px] lg:min-h-[700px] w-full overflow-hidden py-12 md:py-20 lg:py-28"
      style={{
        background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 50%, #e2e8f0 100%)'
      }}
    >
      {/* Subtle pattern background */}
      <div 
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%231E4D8C' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      {/* Gradient accents */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-accent/12 via-primary/8 to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gradient-to-tr from-primary/10 via-accent/6 to-transparent rounded-full blur-3xl" />
      
      {/* Additional decorative elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-transparent via-accent/5 to-transparent rounded-full blur-3xl" />

      <div className="container relative z-10 mx-auto grid items-center gap-12 px-6 lg:grid-cols-2 lg:px-8">
        {/* Left: Text Content */}
        <div className="space-y-6 lg:pr-8">
          {/* Premium badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/5 px-3 py-1.5 md:px-4 md:py-2 backdrop-blur-sm">
            <div className="h-2 w-2 rounded-full bg-accent animate-pulse" />
            <span className="text-xs md:text-sm font-semibold text-primary">Trusted Surgical Excellence Since 2008</span>
          </div>

          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.15] tracking-tight text-gray-900">
            <span className="block">Precision</span>
            <span className="block bg-gradient-to-r from-primary via-primary-light to-accent bg-clip-text text-transparent pb-2">
              Surgical Care
            </span>
            <span className="block">You Can Trust</span>
          </h1>
          
          <p className="text-base sm:text-lg md:text-xl lg:text-[22px] leading-relaxed text-gray-600 font-light max-w-xl">
            Advanced Orthopaedics, General Surgery, ENT, Surgical Oncology, and
            Plastic Surgery – under one dedicated surgical centre.
          </p>
          
          <div className="flex flex-col gap-4 pt-4 sm:flex-row">
            <Button
              size="lg"
              variant="premium"
              asChild
              className="shadow-button-accent group text-base"
            >
              <Link to="/contact">
                Book an Appointment
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="group text-base border-2"
            >
              <Link to="/services">
                View Our Services
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>
          
          {/* Trust Bar */}
          <div className="flex flex-wrap items-center gap-6 border-t border-gray-200 pt-6">
            <div className="flex items-center gap-2.5 group">
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-accent to-accent/70 transition-transform group-hover:scale-110 shadow-sm">
                <svg className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span className="font-medium text-gray-700 text-sm">15+ Years Experience</span>
            </div>
            <div className="flex items-center gap-2.5 group">
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-accent to-accent/70 transition-transform group-hover:scale-110 shadow-sm">
                <svg className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span className="font-medium text-gray-700 text-sm">Modern OT Facilities</span>
            </div>
            <div className="flex items-center gap-2.5 group">
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-accent to-accent/70 transition-transform group-hover:scale-110 shadow-sm">
                <svg className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span className="font-medium text-gray-700 text-sm">Multidisciplinary Team</span>
            </div>
          </div>
        </div>

        {/* Right: Image with enhanced styling */}
        <div className="relative hidden lg:block">
          {/* Decorative elements */}
          <div className="absolute -right-12 -top-12 h-[450px] w-[450px] bg-gradient-to-br from-accent/20 to-primary/20 rounded-full blur-3xl opacity-60" />
          
          {/* Floating accent shapes */}
          <div className="absolute top-10 -left-10 h-24 w-24 rounded-2xl bg-gradient-to-br from-accent/30 to-accent/10 rotate-12 blur-xl" />
          <div className="absolute bottom-20 -right-8 h-32 w-32 rounded-full bg-gradient-to-br from-primary/30 to-primary/10 blur-xl" />
          
          {/* Image container with premium styling */}
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl transform transition-transform duration-500 hover:scale-[1.02] shadow-2xl">
            {/* Gradient overlay for depth */}
            <div className="absolute inset-0 z-10 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 pointer-events-none" />
            
            <img 
              src={heroImage} 
              alt="Surgical team performing operation at Curewell Surgical Centre" 
              className="h-full w-full object-cover"
            />
            
            {/* Premium border */}
            <div className="absolute inset-0 rounded-3xl ring-1 ring-inset ring-white/20" />
          </div>

          {/* Floating stats badge */}
          <div className="absolute -bottom-8 -left-8 rounded-2xl bg-white shadow-2xl border border-gray-100 p-6 backdrop-blur-sm">
            <div className="flex items-center gap-5">
              <div className="flex flex-col items-center">
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">5</span>
                </div>
                <p className="text-xs font-semibold text-gray-600 mt-1">Specialties</p>
              </div>
              <div className="h-12 w-px bg-gray-200" />
              <div className="flex flex-col items-center">
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">15+</span>
                </div>
                <p className="text-xs font-semibold text-gray-600 mt-1">Years</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
