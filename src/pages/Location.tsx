import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { MapPin, Phone, Mail, Clock, Navigation } from "lucide-react";

const Location = () => {
  return (
    <div className="min-h-screen" style={{ background: 'linear-gradient(135deg, hsl(var(--background-gradient-start)), hsl(var(--background-gradient-end)))' }}>
      <Header />
      <main>
        <section className="relative overflow-hidden py-20" style={{ background: 'linear-gradient(135deg, #1E4D8C, #2D6AB0)' }}>
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 30% 50%, rgba(255,255,255,0.2), transparent 50%)' }} />
          <div className="container mx-auto px-4 text-center">
            <h1 className="mb-4 text-5xl font-bold">Location & Directions</h1>
            <p className="mx-auto max-w-2xl text-xl text-primary-foreground/90">
              Easy to reach and convenient parking available.
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="mb-8">
              <div className="aspect-video w-full overflow-hidden rounded-lg shadow-lg">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.0860345949473!2d-122.41941968468194!3d37.77492977975905!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085809c6c8f4459%3A0xb10ed6d9b5050fa5!2sTwitter%20HQ!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Curewell Surgical Centre Location"
                ></iframe>
              </div>
            </div>

            <div className="grid gap-8 md:grid-cols-2">
              <div className="space-y-6 rounded-2xl border border-border/50 bg-card p-8 shadow-lg transition-all duration-300 hover:shadow-2xl">
                <h2 className="text-3xl font-bold text-primary">
                  Contact Information
                </h2>

                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="rounded-full bg-accent/10 p-3">
                      <MapPin className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="mb-1 font-bold text-foreground">Address</h3>
                      <p className="text-muted-foreground">
                        123 Medical Plaza
                        <br />
                        Healthcare District
                        <br />
                        City, State 12345
                      </p>
                      <p className="mt-2 text-sm text-muted-foreground">
                        <strong>Landmark:</strong> Near City Hospital, opposite
                        Central Park
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="rounded-full bg-accent/10 p-3">
                      <Phone className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="mb-1 font-bold text-foreground">Phone</h3>
                      <a
                        href="tel:+1234567890"
                        className="text-muted-foreground hover:text-accent"
                      >
                        +1 (234) 567-890
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="rounded-full bg-accent/10 p-3">
                      <Mail className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="mb-1 font-bold text-foreground">Email</h3>
                      <a
                        href="mailto:info@curewellsurgical.com"
                        className="text-muted-foreground hover:text-accent"
                      >
                        info@curewellsurgical.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="rounded-full bg-accent/10 p-3">
                      <Clock className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="mb-1 font-bold text-foreground">Hours</h3>
                      <div className="text-muted-foreground">
                        <p>OPD: Mon-Sat, 9:00 AM - 5:00 PM</p>
                        <p>Surgeries: By appointment</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-4">
                  <Button
                    className="w-full"
                    variant="accent"
                    size="lg"
                    asChild
                  >
                    <a
                      href="https://maps.google.com"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Navigation className="mr-2 h-5 w-5" />
                      Get Directions
                    </a>
                  </Button>
                </div>
              </div>

              <div className="space-y-6 rounded-2xl border border-border/50 bg-card p-8 shadow-lg transition-all duration-300 hover:shadow-2xl">
                <h2 className="text-3xl font-bold text-primary">
                  Transport & Parking
                </h2>
                <div className="space-y-4 text-muted-foreground">
                  <div>
                    <h3 className="mb-2 font-bold text-foreground">
                      By Car / Taxi
                    </h3>
                    <p>
                      Easily accessible from the main highway. Take Exit 12
                      towards Healthcare District.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 font-bold text-foreground">
                      Parking
                    </h3>
                    <p>
                      Complimentary on-site parking available for all patients
                      and visitors. Dedicated spaces for persons with
                      disabilities.
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 font-bold text-foreground">
                      Public Transport
                    </h3>
                    <p>
                      City buses 24, 36, and 42 stop within 200 meters of the
                      centre. Metro station: Medical Plaza (Blue Line).
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 font-bold text-foreground">
                      Accessibility
                    </h3>
                    <p>
                      Fully wheelchair accessible with ramps, elevators, and
                      accessible restrooms throughout the facility.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Location;
