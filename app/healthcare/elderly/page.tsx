import { PageHero } from "@/components/sections/page-hero";
import { Heart, Activity, Home, UserCheck } from "lucide-react";

export default function ElderlyCarePage() {
  return (
    <div className="flex flex-col w-full">
      <PageHero 
        title="Elderly Care Programs" 
        subtitle="Ensuring dignity, comfort, and specialized medical care for our seniors."
        image="https://images.unsplash.com/photo-1581578731548-c64695ce6958?q=80&w=2070&auto=format&fit=crop"
      />

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-heading font-bold text-ehef-navy mb-8">Honoring Our Elders</h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                Our elderly care programs are designed to provide specialized geriatric services, addressing the unique health challenges faced by the senior members of our community.
              </p>
              <div className="space-y-6">
                {[
                  { icon: Home, title: "Home Care Services", desc: "Medical assistance in the comfort of their homes." },
                  { icon: Activity, title: "Chronic Disease Management", desc: "Monitoring conditions like arthritis and hypertension." },
                  { icon: Heart, title: "Social Inclusion", desc: "Community events to reduce isolation and promote well-being." },
                  { icon: UserCheck, title: "Geriatric Specialist Consults", desc: "Access to experts in elderly healthcare." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="w-12 h-12 shrink-0 rounded-full bg-ehef-navy/5 flex items-center justify-center text-ehef-blue">
                      <item.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-ehef-navy">{item.title}</h4>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="luxury-card p-0 overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1516733725897-1aa73b87c8e8?q=80&w=2070&auto=format&fit=crop" 
                alt="Elderly Care" 
                className="w-full aspect-square object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
