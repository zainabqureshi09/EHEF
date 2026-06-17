import { PageHero } from "@/components/sections/page-hero";
import { Activity, ShieldCheck, HeartPulse, Microscope } from "lucide-react";

export default function PreventivePage() {
  return (
    <div className="flex flex-col w-full">
      <PageHero 
        title="Preventive Healthcare" 
        subtitle="Prevention is better than cure. We focus on early detection and health maintenance."
        image="https://images.unsplash.com/photo-1505751172107-573957a243b0?q=80&w=2070&auto=format&fit=crop"
      />

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center mb-20">
            <h2 className="text-4xl font-heading font-bold text-ehef-navy mb-6">Our Preventive Approach</h2>
            <p className="text-lg text-muted-foreground">
              By focusing on regular screenings, vaccinations, and lifestyle education, we reduce the burden of chronic diseases in the communities we serve.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {[
              { icon: Activity, title: "Regular Screenings", desc: "Blood pressure, diabetes, and cholesterol checks to identify risks early." },
              { icon: ShieldCheck, title: "Vaccination Drives", desc: "Comprehensive immunization programs for children and adults." },
              { icon: HeartPulse, title: "Lifestyle Coaching", desc: "Guidance on nutrition, exercise, and mental well-being." },
              { icon: Microscope, title: "Diagnostic Testing", desc: "State-of-the-art laboratory services for accurate health assessments." }
            ].map((item, i) => (
              <div key={i} className="flex gap-8 items-start luxury-card">
                <div className="w-16 h-16 shrink-0 rounded-2xl bg-ehef-blue/10 flex items-center justify-center text-ehef-blue">
                  <item.icon className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-ehef-navy mb-3">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
