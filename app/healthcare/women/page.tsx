import { PageHero } from "@/components/sections/page-hero";
import { Baby, Heart, Shield, Sparkles } from "lucide-react";

export default function WomenHealthPage() {
  return (
    <div className="flex flex-col w-full">
      <PageHero 
        title="Women's Health Programs" 
        subtitle="Empowering women through comprehensive maternal care and reproductive health services."
        image="https://images.unsplash.com/photo-1518152006812-edab29b069ac?q=80&w=2070&auto=format&fit=crop"
      />

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1531983412531-1f49a365ffed?q=80&w=2070&auto=format&fit=crop" 
                alt="Women Health" 
                className="rounded-3xl shadow-2xl"
              />
              <div className="absolute -top-6 -left-6 w-32 h-32 bg-ehef-blue rounded-full opacity-10 animate-pulse" />
            </div>
            <div>
              <h2 className="text-4xl font-heading font-bold text-ehef-navy mb-8">Maternal & Reproductive Care</h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                EHEF is committed to improving maternal health outcomes. Our programs provide expectant mothers with the medical support and nutrition they need for a healthy pregnancy and safe delivery.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  { icon: Baby, title: "Antenatal Care", desc: "Regular checkups and monitoring." },
                  { icon: Shield, title: "Safe Delivery", desc: "Expert medical assistance." },
                  { icon: Heart, title: "Postnatal Support", desc: "Care for mother and child." },
                  { icon: Sparkles, title: "Health Education", desc: "Empowering through knowledge." }
                ].map((item, i) => (
                  <div key={i} className="p-6 bg-ehef-bg rounded-2xl">
                    <item.icon className="w-8 h-8 text-ehef-green mb-4" />
                    <h4 className="font-bold text-ehef-navy mb-2">{item.title}</h4>
                    <p className="text-xs text-muted-foreground">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
