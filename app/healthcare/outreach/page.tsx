import { PageHero } from "@/components/sections/page-hero";
import { Truck, MapPin, Users, Phone } from "lucide-react";

export default function OutreachPage() {
  return (
    <div className="flex flex-col w-full">
      <PageHero 
        title="Community Health Outreach" 
        subtitle="Bringing world-class healthcare directly to the doorsteps of those who need it most."
        image="https://images.unsplash.com/photo-1584515933487-779824d29309?q=80&w=2070&auto=format&fit=crop"
      />

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-heading font-bold text-ehef-navy mb-6">Reaching the Unreachable</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Our Community Health Outreach program is designed to bridge the gap between urban medical centers and rural populations. We operate a fleet of mobile medical units equipped with diagnostic tools and essential medicines.
              </p>
              <div className="space-y-4">
                {[
                  { icon: Truck, text: "Mobile Medical Units" },
                  { icon: MapPin, text: "Remote Village Clinics" },
                  { icon: Users, text: "Door-to-door Health Visits" },
                  { icon: Phone, text: "24/7 Health Helpline" }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-ehef-green/10 flex items-center justify-center text-ehef-green">
                      <item.icon className="w-5 h-5" />
                    </div>
                    <span className="font-bold text-ehef-navy">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=2070&auto=format&fit=crop" 
                alt="Mobile Clinic" 
                className="rounded-3xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-ehef-bg">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-heading font-bold text-ehef-navy mb-4">Our Outreach Process</h2>
            <p className="text-muted-foreground">A systematic approach to ensuring community health.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { step: "01", title: "Assessment", desc: "Identifying communities with the highest need for medical intervention." },
              { step: "02", title: "Deployment", desc: "Dispatching mobile units and specialized medical teams to the location." },
              { step: "03", title: "Follow-up", desc: "Providing continuous care and referrals for complex cases." }
            ].map((item, i) => (
              <div key={i} className="luxury-card relative pt-16">
                <span className="absolute top-8 left-10 text-6xl font-black text-ehef-green/10">{item.step}</span>
                <h3 className="text-2xl font-bold text-ehef-navy mb-4">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
