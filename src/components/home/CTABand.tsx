import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Phone } from "lucide-react";

const CTABand = () => {
  return (
    <section className="bg-primary py-16">
      <div className="container mx-auto px-4 text-center">
        <h2 className="mb-4 font-heading text-h2 text-primary-foreground">
          Need a surgical opinion or second opinion?
        </h2>
        <p className="mb-8 text-body-lg text-primary-foreground/90">
          Our specialists are available for planned, complex and day-care
          surgeries.
        </p>
        <div className="flex flex-col justify-center gap-4 sm:flex-row">
          <Button
            size="lg"
            variant="accent"
            asChild
          >
            <Link to="/contact">Book an Appointment</Link>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-primary-foreground bg-transparent text-primary-foreground hover:bg-primary-foreground hover:text-primary"
            asChild
          >
            <a href="tel:+1234567890">
              <Phone className="mr-2 h-5 w-5" />
              Call Now
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CTABand;
