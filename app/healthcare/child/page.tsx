import { PageHero } from "@/components/sections/page-hero";
import { Apple, Heart, Activity, ShieldCheck } from "lucide-react";

export default function ChildHealthPage() {
  return (
    <div className="flex flex-col w-full">
      <PageHero 
        title="Child Health Programs" 
        subtitle="Nurturing the next generation with specialized pediatric care and nutrition programs."
        image="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=2070&auto=format&fit=crop"
      />

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl font-heading font-bold text-ehef-navy mb-6">A Foundation for a Healthy Life</h2>
            <p className="text-muted-foreground">
              Healthy children grow into healthy adults. Our child health initiatives focus on early childhood development, nutrition, and disease prevention.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Apple, title: "Nutrition Support", desc: "Providing essential vitamins and minerals to malnourished children." },
              { icon: ShieldCheck, title: "Immunization", desc: "Protecting children from preventable diseases through vaccinations." },
              { icon: Activity, title: "Growth Monitoring", desc: "Regular tracking of height and weight to ensure healthy development." },
              { icon: Heart, title: "Pediatric Care", desc: "Specialized medical attention for childhood illnesses." }
            ].map((item, i) => (
              <div key={i} className="luxury-card text-center flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-ehef-green/10 flex items-center justify-center text-ehef-green mb-6">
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
