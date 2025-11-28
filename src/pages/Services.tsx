import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Bone, Scissors, Ear, Activity, Sparkles, ArrowRight } from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: Bone,
      title: "Orthopaedics & Trauma",
      color: { from: "from-blue-500", to: "to-blue-600", dot: "bg-blue-500" },
      description:
        "Comprehensive musculoskeletal surgery including joint replacements, arthroscopic procedures, trauma fixation, sports injuries, and complex reconstructions.",
      procedures: [
        "Total Knee & Hip Replacement",
        "Arthroscopic Surgery",
        "Trauma & Fracture Fixation",
        "Sports Injury Management",
        "Spine Surgery",
      ],
    },
    {
      icon: Scissors,
      title: "General & Laparoscopic Surgery",
      color: { from: "from-teal-500", to: "to-teal-600", dot: "bg-teal-500" },
      description:
        "Advanced minimally invasive and open surgical procedures for gastrointestinal, hepatobiliary, and abdominal conditions.",
      procedures: [
        "Laparoscopic Cholecystectomy",
        "Hernia Repair (Inguinal, Umbilical, Incisional)",
        "Appendectomy",
        "GI Tract Surgery",
        "Thyroid Surgery",
      ],
    },
    {
      icon: Ear,
      title: "ENT Surgery",
      color: { from: "from-purple-500", to: "to-purple-600", dot: "bg-purple-500" },
      description:
        "Specialized surgical care for ear, nose, throat, head and neck conditions.",
      procedures: [
        "Functional Endoscopic Sinus Surgery (FESS)",
        "Tonsillectomy & Adenoidectomy",
        "Ear Surgery (Tympanoplasty, Mastoidectomy)",
        "Voice & Laryngeal Procedures",
        "Head & Neck Mass Excision",
      ],
    },
    {
      icon: Activity,
      title: "Surgical Oncology",
      color: { from: "from-red-500", to: "to-red-600", dot: "bg-red-500" },
      description:
        "Specialized cancer surgery with a focus on curative resections and comprehensive oncological care.",
      procedures: [
        "Breast Cancer Surgery",
        "GI Oncology Procedures",
        "Tumor Resections",
        "Lymph Node Dissection",
        "Palliative Surgical Procedures",
      ],
    },
    {
      icon: Sparkles,
      title: "Plastic & Reconstructive Surgery",
      color: { from: "from-pink-500", to: "to-pink-600", dot: "bg-pink-500" },
      description:
        "Comprehensive reconstructive and aesthetic procedures for trauma, burns, congenital defects, and post-oncology reconstruction.",
      procedures: [
        "Trauma Reconstruction",
        "Burn Surgery & Skin Grafting",
        "Post-Cancer Reconstruction",
        "Scar Revision",
        "Congenital Defect Correction",
      ],
    },
  ];

  return (
    <div className="min-h-screen" style={{ background: 'linear-gradient(135deg, hsl(var(--background-gradient-start)), hsl(var(--background-gradient-end)))' }}>
      <Header />
      <main>
        <section className="relative overflow-hidden py-20" style={{ background: 'linear-gradient(135deg, #1E4D8C, #2D6AB0)' }}>
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 80% 50%, rgba(255,255,255,0.2), transparent 50%)' }} />
          <div className="container mx-auto px-4 text-center">
            <h1 className="mb-4 text-4xl md:text-5xl font-bold">Our Services</h1>
            <p className="mx-auto max-w-2xl text-lg md:text-xl text-primary-foreground/90">
              Comprehensive surgical care across five specialized disciplines.
            </p>
          </div>
        </section>

        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4">
            <div className="mb-10 text-center">
              <p className="mx-auto max-w-3xl text-base md:text-lg text-muted-foreground">
                At Curewell Surgical Centre, we handle elective, complex, and
                emergency surgeries with precision, safety, and a commitment to
                excellence.
              </p>
            </div>

            {/* Compact Grid Layout */}
            <div className="grid md:grid-cols-2 gap-5 max-w-5xl mx-auto">
              {services.map((service, index) => (
                <div
                  key={index}
                  className="group relative bg-white rounded-xl overflow-hidden transition-all duration-300 hover:shadow-lg border border-gray-200"
                >
                  {/* Colored left border */}
                  <div className={`absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b ${service.color.from} ${service.color.to}`} />
                  
                  <div className="p-5">
                    {/* Header with icon and title */}
                    <div className="flex items-start gap-3 mb-3">
                      <div className={`flex-shrink-0 w-11 h-11 rounded-lg bg-gradient-to-br ${service.color.from} ${service.color.to} flex items-center justify-center shadow-sm transition-transform group-hover:scale-105`}>
                        <service.icon className="h-5 w-5 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h2 className="text-lg font-bold text-gray-900 mb-1">
                          {service.title}
                        </h2>
                        <p className="text-xs text-gray-600 line-clamp-2">
                          {service.description}
                        </p>
                      </div>
                    </div>

                    {/* Procedures list - compact */}
                    <div className="mb-4">
                      <div className="flex items-center gap-2 mb-2">
                        <div className={`h-0.5 w-5 bg-gradient-to-r ${service.color.from} ${service.color.to}`} />
                        <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                          Key Procedures
                        </span>
                      </div>
                      <ul className="space-y-1.5">
                        {service.procedures.map((procedure, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2 text-xs text-gray-700"
                          >
                            <div className={`w-1 h-1 rounded-full ${service.color.dot} mt-1.5 flex-shrink-0`} />
                            <span className="leading-relaxed">{procedure}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* CTA Button - compact */}
                    <Button
                      size="sm"
                      className={`w-full bg-gradient-to-r ${service.color.from} ${service.color.to} text-white hover:opacity-90 text-xs h-8`}
                      asChild
                    >
                      <Link to="/contact" className="flex items-center justify-center gap-1.5">
                        Book Appointment
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </Button>
                  </div>

                  {/* Hover effect */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${service.color.from} ${service.color.to} opacity-0 group-hover:opacity-[0.02] transition-opacity pointer-events-none`} />
                </div>
              ))}
            </div>

            {/* Bottom CTA Section - Compact */}
            <div className="mt-10 text-center">
              <div className="rounded-xl bg-gradient-to-r from-gray-50 to-blue-50/30 border border-gray-200 p-6 max-w-2xl mx-auto">
                <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2">
                  Need Help Choosing the Right Service?
                </h3>
                <p className="text-sm text-gray-600 mb-4">
                  Our expert team is here to guide you through your surgical options.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Button variant="premium" size="default" asChild className="group">
                    <Link to="/contact">
                      Schedule Consultation
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </Button>
                  <Button variant="outline" size="default" asChild className="group">
                    <Link to="/specialists">
                      Meet Our Specialists
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </Button>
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

export default Services;
