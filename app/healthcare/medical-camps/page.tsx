import { PageHero } from "@/components/sections/page-hero";
import { Button } from "@/components/ui/button";
import { CheckCircle2, MapPin, Users, Activity, Pill, HeartPulse } from "lucide-react";

export default function MedicalCampsPage() {
  return (
    <div className="flex flex-col w-full">
      <PageHero 
        title="Free Medical Camps" 
        subtitle="Bringing life-saving medical care to the doorsteps of those who need it most."
        image="https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?q=80&w=2070&auto=format&fit=crop"
      />

      {/* Camp Process */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-heading font-bold text-ehef-navy mb-6">Our Camp Process</h2>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Every EHEF medical camp is a meticulously planned operation designed to maximize impact and ensure patient dignity. We don't just provide check-ups; we provide a complete healthcare experience.
              </p>
              
              <div className="space-y-8">
                {[
                  { title: "Pre-Camp Survey", text: "Identifying community needs and prevalence of specific health issues." },
                  { title: "Specialist Deployment", text: "Bringing general physicians, pediatricians, and gynecologists." },
                  { title: "Diagnosis & Medicine", text: "Providing on-site labs and 100% free high-quality medication." },
                  { title: "Follow-up Referrals", text: "Ensuring chronic patients are connected to long-term care." },
                ].map((step, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-ehef-green text-white flex items-center justify-center font-bold shrink-0">
                      {idx + 1}
                    </div>
                    <div>
                      <h4 className="font-bold text-ehef-navy mb-1">{step.title}</h4>
                      <p className="text-muted-foreground text-sm">{step.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img src="https://images.unsplash.com/photo-1551076805-e1869033e561?q=80&w=2070&auto=format&fit=crop" className="rounded-2xl shadow-lg" alt="Camp 1" />
              <img src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=2070&auto=format&fit=crop" className="rounded-2xl shadow-lg mt-8" alt="Camp 2" />
            </div>
          </div>
        </div>
      </section>

      {/* Services Offered */}
      <section className="section-padding bg-ehef-bg">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-heading font-bold text-ehef-navy mb-4">Services Offered</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Comprehensive medical services provided at every EHEF camp.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-transparent hover:border-ehef-green/20 transition-all">
              <Activity className="text-ehef-green w-10 h-10 mb-6" />
              <h3 className="text-xl font-bold text-ehef-navy mb-4">General Consultation</h3>
              <ul className="space-y-3">
                {["Full Vitals Check", "Systemic Examination", "Health Education"].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <CheckCircle2 className="w-4 h-4 text-ehef-green" /> {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-transparent hover:border-ehef-green/20 transition-all">
              <HeartPulse className="text-red-500 w-10 h-10 mb-6" />
              <h3 className="text-xl font-bold text-ehef-navy mb-4">Specialized Care</h3>
              <ul className="space-y-3">
                {["Pediatric Screening", "Prenatal Check-ups", "Elderly Care"].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <CheckCircle2 className="w-4 h-4 text-ehef-green" /> {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-transparent hover:border-ehef-green/20 transition-all">
              <Pill className="text-blue-500 w-10 h-10 mb-6" />
              <h3 className="text-xl font-bold text-ehef-navy mb-4">Pharmacy & Labs</h3>
              <ul className="space-y-3">
                {["Free Medication", "Blood Sugar Tests", "Malaria & Hepatitis Screening"].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <CheckCircle2 className="w-4 h-4 text-ehef-green" /> {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="py-20 bg-ehef-navy text-white">
        <div className="container-custom">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 text-center">
             <div>
               <h4 className="text-4xl font-heading font-extrabold text-ehef-green mb-2">250+</h4>
               <p className="text-white/60 text-xs uppercase tracking-widest">Camps Conducted</p>
             </div>
             <div>
               <h4 className="text-4xl font-heading font-extrabold text-ehef-green mb-2">120k+</h4>
               <p className="text-white/60 text-xs uppercase tracking-widest">Prescriptions Filled</p>
             </div>
             <div>
               <h4 className="text-4xl font-heading font-extrabold text-ehef-green mb-2">45k+</h4>
               <p className="text-white/60 text-xs uppercase tracking-widest">Lab Tests Done</p>
             </div>
             <div>
               <h4 className="text-4xl font-heading font-extrabold text-ehef-green mb-2">15+</h4>
               <p className="text-white/60 text-xs uppercase tracking-widest">Districts Covered</p>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
}
