import { PageHero } from "@/components/sections/page-hero";
import { PenTool, Scissors, Zap, Settings } from "lucide-react";

export default function SkillsDevelopmentPage() {
  return (
    <div className="flex flex-col w-full">
      <PageHero 
        title="Skills Development" 
        subtitle="Equipping individuals with practical, vocational skills for sustainable livelihoods."
        image="https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=2070&auto=format&fit=crop"
      />

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl font-heading font-bold text-ehef-navy mb-6">Practical Skills for Practical Lives</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Our vocational training centers offer courses in tailoring, electronics, plumbing, and other essential trades, enabling individuals to become self-reliant and support their families.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Scissors, title: "Tailoring & Embroidery", desc: "Training for women in textile arts and garment construction." },
              { icon: Zap, title: "Electrical Training", desc: "Basic electrical work and appliance repair." },
              { icon: Settings, title: "Mechanical Skills", desc: "Introductory courses in automotive and machine repair." },
              { icon: PenTool, title: "Graphic Design", desc: "Learning digital art and visual communication tools." }
            ].map((item, i) => (
              <div key={i} className="luxury-card text-center flex flex-col items-center">
                <div className="w-16 h-16 rounded-2xl bg-ehef-navy/5 flex items-center justify-center text-ehef-blue mb-6">
                  <item.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-ehef-navy mb-4">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
