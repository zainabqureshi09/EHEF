import { PageHero } from "@/components/sections/page-hero";
import { HandHeart, Home, Shield, Zap } from "lucide-react";

export default function CommunityPage() {
  return (
    <div className="flex flex-col w-full">
      <PageHero 
        title="Community Welfare" 
        subtitle="Supporting the most vulnerable members of our society through direct assistance and emergency relief."
        image="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=2070&auto=format&fit=crop"
      />

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-heading font-bold text-ehef-navy mb-8">A Safety Net for the Underserved</h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                EHEF&apos;s community welfare programs provide a critical safety net for individuals and families facing extreme hardship. We offer emergency financial aid, food security support, and shelter assistance.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  { icon: HandHeart, title: "Emergency Aid", desc: "Immediate financial support for crises." },
                  { icon: Home, title: "Shelter Support", desc: "Assisting with housing and repairs." },
                  { icon: Shield, title: "Social Protection", desc: "Advocating for the rights of the marginalized." },
                  { icon: Zap, title: "Disaster Relief", desc: "Rapid response to natural calamities." }
                ].map((item, i) => (
                  <div key={i} className="p-6 bg-ehef-bg rounded-2xl">
                    <item.icon className="w-8 h-8 text-ehef-green mb-4" />
                    <h4 className="font-bold text-ehef-navy mb-2">{item.title}</h4>
                    <p className="text-xs text-muted-foreground">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="luxury-card p-0 overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?q=80&w=2070&auto=format&fit=crop" 
                alt="Community Support" 
                className="w-full aspect-[4/5] object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
