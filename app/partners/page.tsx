import { PageHero } from "@/components/sections/page-hero";
import { Handshake, Globe, Award, ShieldCheck } from "lucide-react";

export default function PartnersPage() {
  return (
    <div className="flex flex-col w-full">
      <PageHero 
        title="Partnerships" 
        subtitle="Collaborating with global institutions and local organizations to amplify our impact."
        image="https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=2069&auto=format&fit=crop"
      />

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl font-heading font-bold text-ehef-navy mb-6">Stronger Together</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We partner with governments, NGOs, and international agencies to implement large-scale healthcare and education projects that change lives.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {[
              { 
                icon: Globe, 
                title: "International Agencies", 
                desc: "Working with organizations like WHO and UNICEF on health and education standards." 
              },
              { 
                icon: Handshake, 
                title: "Local NGOs", 
                desc: "Collaborating with community-based organizations for grassroots implementation." 
              },
              { 
                icon: Award, 
                title: "Academic Institutions", 
                desc: "Partnering with universities for research and student internship programs." 
              },
              { 
                icon: ShieldCheck, 
                title: "Government Bodies", 
                desc: "Aligning with national health and education policies for sustainable growth." 
              }
            ].map((item, i) => (
              <div key={i} className="flex gap-8 items-start luxury-card">
                <div className="w-16 h-16 shrink-0 rounded-2xl bg-ehef-navy/5 flex items-center justify-center text-ehef-blue">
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
