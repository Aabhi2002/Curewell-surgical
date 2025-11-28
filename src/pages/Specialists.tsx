import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Clock } from "lucide-react";

const Specialists = () => {
  const doctors = [
    {
      name: "Dr. Rajesh Kumar",
      designation: "Senior Consultant - Orthopaedics",
      specialty: "Orthopaedics & Trauma",
      experience: "15+ years",
      focus: "Joint Replacement, Arthroscopy, Trauma",
      opd: "Mon, Wed, Fri: 10 AM - 2 PM",
    },
    {
      name: "Dr. Priya Sharma",
      designation: "Senior Consultant - General Surgery",
      specialty: "General & Laparoscopic Surgery",
      experience: "12+ years",
      focus: "Laparoscopic Surgery, Hernia, GI Surgery",
      opd: "Tue, Thu, Sat: 9 AM - 1 PM",
    },
    {
      name: "Dr. Anil Verma",
      designation: "Senior Consultant - ENT",
      specialty: "ENT Surgery",
      experience: "10+ years",
      focus: "FESS, Voice Surgery, Ear Procedures",
      opd: "Mon, Wed: 3 PM - 6 PM",
    },
    {
      name: "Dr. Meera Patel",
      designation: "Consultant - Surgical Oncology",
      specialty: "Surgical Oncology",
      experience: "8+ years",
      focus: "Breast, GI Oncology, Tumor Resection",
      opd: "Tue, Fri: 11 AM - 3 PM",
    },
    {
      name: "Dr. Vikram Singh",
      designation: "Consultant - Plastic Surgery",
      specialty: "Plastic & Reconstructive Surgery",
      experience: "9+ years",
      focus: "Reconstruction, Burns, Aesthetic Surgery",
      opd: "Thu, Sat: 2 PM - 5 PM",
    },
  ];

  return (
    <div className="min-h-screen" style={{ background: 'linear-gradient(135deg, hsl(var(--background-gradient-start)), hsl(var(--background-gradient-end)))' }}>
      <Header />
      <main>
        <section className="relative overflow-hidden py-20" style={{ background: 'linear-gradient(135deg, #1E4D8C, #2D6AB0)' }}>
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 60% 50%, rgba(255,255,255,0.2), transparent 50%)' }} />
          <div className="container mx-auto px-4 text-center">
            <h1 className="mb-4 text-5xl font-bold">Our Specialists</h1>
            <p className="mx-auto max-w-2xl text-xl text-primary-foreground/90">
              Meet our team of experienced surgical consultants dedicated to
              your care.
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {doctors.map((doctor, index) => (
                <div
                  key={index}
                  className="group rounded-2xl border border-border/50 bg-card p-6 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:border-accent/40"
                >
                  <div className="mb-4 flex h-32 w-32 items-center justify-center rounded-full bg-gradient-to-br from-accent/20 to-primary/20 text-4xl font-bold text-accent transition-transform group-hover:scale-110">
                    {doctor.name.split(" ")[1][0]}
                  </div>
                  <h3 className="mb-1 text-2xl font-bold text-card-foreground transition-colors group-hover:text-accent">
                    {doctor.name}
                  </h3>
                  <p className="mb-2 text-sm font-medium text-accent">
                    {doctor.designation}
                  </p>
                  <div className="mb-4 space-y-1 text-sm text-muted-foreground">
                    <p>
                      <strong>Specialty:</strong> {doctor.specialty}
                    </p>
                    <p>
                      <strong>Experience:</strong> {doctor.experience}
                    </p>
                    <p>
                      <strong>Focus Areas:</strong> {doctor.focus}
                    </p>
                  </div>
                  <div className="mb-4 flex items-start gap-2 rounded-md bg-muted p-3 text-sm">
                    <Clock className="mt-0.5 h-4 w-4 flex-shrink-0 text-accent" />
                    <div>
                      <p className="font-medium text-foreground">OPD Timings:</p>
                      <p className="text-muted-foreground">{doctor.opd}</p>
                    </div>
                  </div>
                  <Button
                    className="w-full"
                    variant="accent"
                    size="lg"
                    asChild
                  >
                    <Link to="/contact">Book Appointment</Link>
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Specialists;
