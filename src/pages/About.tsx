import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import surgicalTeam from "@/assets/hero-surgery-team.jpg";
import { 
  Building2, 
  Award, 
  Users, 
  Shield, 
  Heart,
  Target,
  Bone,
  Scissors,
  Ear,
  Activity,
  Sparkles,
  ArrowRight
} from "lucide-react";

const About = () => {
  const specialties = [
    { icon: Bone, name: "Orthopaedics & Trauma", color: "from-blue-500 to-blue-600" },
    { icon: Scissors, name: "General & Laparoscopic", color: "from-teal-500 to-teal-600" },
    { icon: Ear, name: "ENT Surgery", color: "from-purple-500 to-purple-600" },
    { icon: Activity, name: "Surgical Oncology", color: "from-red-500 to-red-600" },
    { icon: Sparkles, name: "Plastic & Reconstructive", color: "from-pink-500 to-pink-600" },
  ];

  const values = [
    {
      icon: Shield,
      title: "Safety First",
      description: "Strict infection control and state-of-the-art operating theatres"
    },
    {
      icon: Heart,
      title: "Patient-Centered",
      description: "Compassionate care with clear communication at every step"
    },
    {
      icon: Award,
      title: "Clinical Excellence",
      description: "Advanced techniques and evidence-based surgical practices"
    },
    {
      icon: Users,
      title: "Expert Team",
      description: "Multidisciplinary specialists collaborating for optimal outcomes"
    }
  ];

  return (
    <div className="min-h-screen" style={{ background: 'linear-gradient(135deg, hsl(var(--background-gradient-start)), hsl(var(--background-gradient-end)))' }}>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden py-24" style={{ background: 'linear-gradient(135deg, #1E4D8C, #2D6AB0)' }}>
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.2), transparent 50%)' }} />
          <div className="relative container mx-auto px-4 text-center">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-sm px-4 py-2 mb-6">
              <Building2 className="h-4 w-4" />
              <span className="text-sm font-semibold">About Curewell Surgical Centre</span>
            </div>
            <h1 className="mb-6 text-5xl md:text-6xl font-bold">Excellence in Surgical Care</h1>
            <p className="mx-auto max-w-2xl text-xl text-primary-foreground/90 leading-relaxed">
              Precision, expertise, and compassionate service across five specialized surgical disciplines
            </p>
          </div>
        </section>

        {/* Story Section with Image */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
              {/* Left: Image */}
              <div className="relative order-2 lg:order-1">
                <div className="absolute -inset-4 bg-gradient-to-br from-accent/20 to-primary/20 rounded-3xl blur-2xl" />
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl transform transition-transform duration-500 hover:scale-[1.02]">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 z-10 pointer-events-none" />
                  <img 
                    src={surgicalTeam} 
                    alt="Curewell Surgical Centre team demonstrating excellence in surgical care" 
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 rounded-2xl border border-white/20" />
                </div>
              </div>

              {/* Right: Content */}
              <div className="space-y-6 order-1 lg:order-2">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-4 py-2 mb-4">
                    <Target className="h-4 w-4 text-accent" />
                    <span className="text-sm font-semibold text-accent">Our Story</span>
                  </div>
                  <h2 className="text-4xl font-bold text-text-headline mb-4">
                    Dedicated to Surgical Excellence
                  </h2>
                  <p className="text-lg text-text-light leading-relaxed mb-4">
                    Curewell Surgical Centre represents the dedicated surgical vertical of the renowned Curewell healthcare brand. We are a specialized facility focused exclusively on delivering precision surgical care.
                  </p>
                  <p className="text-lg text-text-light leading-relaxed">
                    Building on decades of trusted healthcare service, we were established to address the growing need for specialized, focused surgical care. Our legacy is built on trust, clinical excellence, and an unwavering commitment to patient outcomes.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 sm:gap-4 pt-4">
                  <div className="rounded-xl bg-gradient-to-br from-accent/10 to-primary/5 p-3 sm:p-4 border border-accent/20">
                    <div className="text-2xl sm:text-3xl font-bold text-accent mb-1">15+</div>
                    <div className="text-xs sm:text-sm text-text-muted">Years of Excellence</div>
                  </div>
                  <div className="rounded-xl bg-gradient-to-br from-primary/10 to-accent/5 p-3 sm:p-4 border border-primary/20">
                    <div className="text-2xl sm:text-3xl font-bold text-primary mb-1">5</div>
                    <div className="text-xs sm:text-sm text-text-muted">Surgical Specialties</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Specialties Grid */}
        <section className="py-20 bg-background-soft">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-4 py-2 mb-4">
                <Sparkles className="h-4 w-4 text-accent" />
                <span className="text-sm font-semibold text-accent">Our Expertise</span>
              </div>
              <h2 className="text-4xl font-bold text-text-headline mb-4">
                Five Integrated Specialties
              </h2>
              <p className="text-lg text-text-light max-w-2xl mx-auto">
                Comprehensive surgical services delivered by expert consultants
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 max-w-6xl mx-auto">
              {specialties.map((specialty, index) => (
                <div
                  key={index}
                  className="group relative rounded-2xl bg-card p-6 shadow-lg border border-border/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:border-accent/30"
                >
                  <div className={`mb-4 inline-flex rounded-xl bg-gradient-to-br ${specialty.color} p-3 transition-transform group-hover:scale-110 group-hover:rotate-3`}>
                    <specialty.icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="font-semibold text-foreground text-sm leading-tight">
                    {specialty.name}
                  </h3>
                  <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-accent to-primary transition-all duration-300 group-hover:w-full rounded-b-2xl" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 mb-4">
                <Heart className="h-4 w-4 text-primary" />
                <span className="text-sm font-semibold text-primary">Our Values</span>
              </div>
              <h2 className="text-4xl font-bold text-text-headline mb-4">
                What Drives Us
              </h2>
              <p className="text-lg text-text-light max-w-2xl mx-auto">
                Our commitment to safety, quality, and patient-centered care
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
              {values.map((value, index) => (
                <div
                  key={index}
                  className="group relative rounded-2xl bg-card p-6 shadow-lg border border-border/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-accent/30"
                >
                  <div className="mb-4 inline-flex rounded-xl bg-gradient-to-br from-accent/20 to-primary/10 p-3 transition-transform group-hover:scale-110">
                    <value.icon className="h-6 w-6 text-accent" />
                  </div>
                  <h3 className="font-bold text-foreground text-lg mb-2">
                    {value.title}
                  </h3>
                  <p className="text-sm text-text-muted leading-relaxed">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-br from-primary to-primary-light text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold mb-4">
              Ready to Experience Excellence?
            </h2>
            <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
              Schedule a consultation with our expert surgical team
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                variant="accent"
                asChild
                className="group"
              >
                <Link to="/contact">
                  Book Appointment
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="bg-transparent border-white text-white hover:bg-white hover:text-primary"
              >
                <Link to="/services">
                  View Our Services
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default About;
