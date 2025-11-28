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
import { MapPin, Phone, Navigation } from "lucide-react";

const ContactSection = () => {
  return (
    <section className="relative py-section-mobile md:py-section-desktop" style={{ background: 'linear-gradient(135deg, hsl(var(--background-soft)), hsl(var(--background)))' }}>
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="mb-4 font-heading text-h2 text-text-headline">
            Visit Us or Get in Touch
          </h2>
          <p className="mx-auto max-w-2xl text-body-lg text-text-light">
            Schedule your consultation or reach out with any questions.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Map & Location Info */}
          <div className="space-y-6">
            <div className="aspect-video w-full overflow-hidden rounded-lg bg-muted shadow-card">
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

            <div className="space-y-4 rounded-2xl border border-border/50 bg-card p-card shadow-lg transition-all duration-300 hover:shadow-xl">
              <div className="flex items-start gap-3">
                <MapPin className="mt-1 h-5 w-5 text-accent" />
                <div>
                  <h3 className="font-semibold text-card-foreground">Address</h3>
                  <p className="text-sm text-text-muted">
                    123 Medical Plaza, Healthcare District
                    <br />
                    City, State 12345
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="mt-1 h-5 w-5 text-accent" />
                <div>
                  <h3 className="font-semibold text-card-foreground">Phone</h3>
                  <a
                    href="tel:+1234567890"
                    className="text-sm text-text-muted hover:text-accent transition-colors"
                  >
                    +1 (234) 567-890
                  </a>
                </div>
              </div>

              <div className="pt-2">
                <Button className="w-full" variant="outline" asChild>
                  <a
                    href="https://maps.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Navigation className="mr-2 h-4 w-4" />
                    Get Directions
                  </a>
                </Button>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="rounded-2xl border border-border/50 bg-card p-card-lg shadow-lg transition-all duration-300 hover:shadow-xl">
            <h3 className="mb-6 font-heading text-2xl font-semibold text-card-foreground">
              Book an Appointment
            </h3>
            <form className="space-y-4">
              <div>
                <Input 
                  placeholder="Your Name *" 
                  required 
                  className="rounded-button border-input focus:border-accent focus:ring-accent/20"
                />
              </div>
              <div>
                <Input 
                  type="tel" 
                  placeholder="Mobile Number *" 
                  required 
                  className="rounded-button border-input focus:border-accent focus:ring-accent/20"
                />
              </div>
              <div>
                <Input 
                  type="email" 
                  placeholder="Email Address" 
                  className="rounded-button border-input focus:border-accent focus:ring-accent/20"
                />
              </div>
              <div>
                <Select>
                  <SelectTrigger className="rounded-button">
                    <SelectValue placeholder="Select Specialty" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="orthopaedics">
                      Orthopaedics & Trauma
                    </SelectItem>
                    <SelectItem value="general">
                      General & Laparoscopic Surgery
                    </SelectItem>
                    <SelectItem value="ent">ENT Surgery</SelectItem>
                    <SelectItem value="oncology">Surgical Oncology</SelectItem>
                    <SelectItem value="plastic">
                      Plastic & Reconstructive
                    </SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Textarea
                  placeholder="Message / Preferred Date & Time"
                  rows={4}
                  className="rounded-button border-input focus:border-accent focus:ring-accent/20"
                />
              </div>
              <Button
                type="submit"
                variant="accent"
                className="w-full"
              >
                Submit Enquiry
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
