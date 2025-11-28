import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Phone, Mail, MapPin } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Enquiry Submitted",
      description:
        "Thank you for your enquiry. Our team will contact you shortly.",
    });
  };

  return (
    <div className="min-h-screen" style={{ background: 'linear-gradient(135deg, hsl(var(--background-gradient-start)), hsl(var(--background-gradient-end)))' }}>
      <Header />
      <main>
        <section className="relative overflow-hidden py-20" style={{ background: 'linear-gradient(135deg, #1E4D8C, #2D6AB0)' }}>
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 70% 50%, rgba(255,255,255,0.2), transparent 50%)' }} />
          <div className="container mx-auto px-4 text-center">
            <h1 className="mb-4 text-5xl font-bold">Contact Us</h1>
            <p className="mx-auto max-w-2xl text-xl text-primary-foreground/90">
              For surgical consultations, second opinions, or admissions, please
              reach out.
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid gap-8 lg:grid-cols-2">
              <div className="space-y-8">
                <div>
                  <h2 className="mb-6 text-3xl font-bold text-primary">
                    Get in Touch
                  </h2>
                  <p className="text-lg text-muted-foreground">
                    Our team is here to assist you with appointment scheduling,
                    surgical consultations, or any questions about our services.
                  </p>
                </div>

                <div className="space-y-6">
                  <div className="group flex items-start gap-4 rounded-2xl border border-border/50 bg-card p-6 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-accent/30">
                    <div className="rounded-full bg-accent/10 p-3">
                      <Phone className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="mb-1 font-bold text-foreground">Phone</h3>
                      <a
                        href="tel:+1234567890"
                        className="text-lg text-muted-foreground hover:text-accent"
                      >
                        +1 (234) 567-890
                      </a>
                      <p className="mt-1 text-sm text-muted-foreground">
                        Mon-Sat: 9 AM - 5 PM
                      </p>
                    </div>
                  </div>

                  <div className="group flex items-start gap-4 rounded-2xl border border-border/50 bg-card p-6 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-accent/30">
                    <div className="rounded-full bg-accent/10 p-3">
                      <Mail className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="mb-1 font-bold text-foreground">Email</h3>
                      <a
                        href="mailto:info@curewellsurgical.com"
                        className="text-lg text-muted-foreground hover:text-accent"
                      >
                        info@curewellsurgical.com
                      </a>
                      <p className="mt-1 text-sm text-muted-foreground">
                        We'll respond within 24 hours
                      </p>
                    </div>
                  </div>

                  <div className="group flex items-start gap-4 rounded-2xl border border-border/50 bg-card p-6 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-accent/30">
                    <div className="rounded-full bg-accent/10 p-3">
                      <MapPin className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="mb-1 font-bold text-foreground">Address</h3>
                      <p className="text-muted-foreground">
                        123 Medical Plaza
                        <br />
                        Healthcare District, City, State 12345
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-border/50 bg-card p-8 shadow-lg transition-all duration-300 hover:shadow-2xl">
                <h2 className="mb-6 text-3xl font-bold text-primary">
                  Book an Appointment
                </h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <Input placeholder="Your Name *" required />
                  </div>
                  <div>
                    <Input type="tel" placeholder="Mobile Number *" required />
                  </div>
                  <div>
                    <Input type="email" placeholder="Email Address" />
                  </div>
                  <div>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select Specialty *" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="orthopaedics">
                          Orthopaedics & Trauma
                        </SelectItem>
                        <SelectItem value="general">
                          General & Laparoscopic Surgery
                        </SelectItem>
                        <SelectItem value="ent">ENT Surgery</SelectItem>
                        <SelectItem value="oncology">
                          Surgical Oncology
                        </SelectItem>
                        <SelectItem value="plastic">
                          Plastic & Reconstructive
                        </SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Preferred Doctor (Optional)" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="dr-kumar">Dr. Rajesh Kumar</SelectItem>
                        <SelectItem value="dr-sharma">Dr. Priya Sharma</SelectItem>
                        <SelectItem value="dr-verma">Dr. Anil Verma</SelectItem>
                        <SelectItem value="dr-patel">Dr. Meera Patel</SelectItem>
                        <SelectItem value="dr-singh">Dr. Vikram Singh</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Textarea
                      placeholder="Brief description / Preferred Date & Time"
                      rows={4}
                    />
                  </div>
                  <div className="flex items-start gap-2">
                    <input
                      type="checkbox"
                      id="second-opinion"
                      className="mt-1"
                    />
                    <label
                      htmlFor="second-opinion"
                      className="text-sm text-muted-foreground"
                    >
                      I am seeking a second opinion
                    </label>
                  </div>
                  <Button
                    type="submit"
                    className="w-full"
                    variant="accent"
                    size="lg"
                  >
                    Submit Enquiry
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Contact;
