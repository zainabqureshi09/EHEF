import { PageHero } from "@/components/sections/page-hero";
import { BarChart, Users, GraduationCap, Globe } from "lucide-react";

export default function EducationImpactPage() {
  return (
    <div className="flex flex-col w-full">
      <PageHero 
        title="Education Impact" 
        subtitle="Measuring our progress and the transformative power of education in our communities."
        image="https://images.unsplash.com/photo-1454165833767-027fffd70390?q=80&w=2070&auto=format&fit=crop"
      />

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
            {[
              { icon: GraduationCap, label: "Total Scholarships", value: "5,000+" },
              { icon: Users, label: "Students Reached", value: "25,000+" },
              { icon: Globe, label: "Digital Literacy Hubs", value: "15" },
              { icon: BarChart, label: "Employment Rate", value: "85%" }
            ].map((stat, i) => (
              <div key={i} className="luxury-card text-center">
                <div className="w-12 h-12 rounded-full bg-ehef-green/10 flex items-center justify-center text-ehef-green mx-auto mb-4">
                  <stat.icon className="w-6 h-6" />
                </div>
                <h4 className="text-3xl font-black text-ehef-navy mb-1">{stat.value}</h4>
                <p className="text-sm text-muted-foreground font-medium uppercase tracking-wider">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="luxury-card bg-ehef-navy text-white p-16">
            <h2 className="text-4xl font-heading font-bold mb-8">Long-term Educational Vision</h2>
            <p className="text-lg text-white/70 leading-relaxed mb-8">
              Our data shows a direct correlation between EHEF&apos;s educational interventions and increased household income in the communities we serve. By providing quality education and digital skills, we are breaking the generational cycle of poverty.
            </p>
            <div className="h-[1px] bg-white/10 w-full mb-8" />
            <p className="text-white/50 text-sm">
              * Statistics based on our annual impact report for 2025.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
