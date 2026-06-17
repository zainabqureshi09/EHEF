import { PageHero } from "@/components/sections/page-hero";
import { Dumbbell, Footprints, HeartPulse, User } from "lucide-react";

export default function RehabPage() {
  return (
    <div className="flex flex-col w-full">
      <PageHero 
        title="Physiotherapy & Rehabilitation" 
        subtitle="Restoring mobility and improving quality of life through expert physical therapy."
        image="https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=2070&auto=format&fit=crop"
      />

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center mb-20">
            <h2 className="text-4xl font-heading font-bold text-ehef-navy mb-6">Path to Recovery</h2>
            <p className="text-lg text-muted-foreground">
              Our rehabilitation center offers personalized treatment plans for post-surgical recovery, stroke rehabilitation, and chronic pain management.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Dumbbell, title: "Physical Therapy", desc: "Exercises to restore strength and flexibility." },
              { icon: Footprints, title: "Mobility Training", desc: "Assisting patients in regaining their independence." },
              { icon: HeartPulse, title: "Pain Management", desc: "Techniques to alleviate chronic and acute pain." },
              { icon: User, title: "Post-Surgical Rehab", desc: "Specialized care following orthopedic surgeries." }
            ].map((item, i) => (
              <div key={i} className="luxury-card text-center">
                <div className="w-16 h-16 rounded-2xl bg-ehef-bg flex items-center justify-center text-ehef-green mx-auto mb-6">
                  <item.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-ehef-navy mb-4">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
