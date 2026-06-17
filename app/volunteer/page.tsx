import { PageHero } from "@/components/sections/page-hero";
import { Users, Heart, Sparkles, Globe } from "lucide-react";

export default function VolunteerPage() {
  return (
    <div className="flex flex-col w-full">
      <PageHero 
        title="Volunteer Network" 
        subtitle="Join our global community of change-makers and contribute your skills to a greater cause."
        image="https://images.unsplash.com/photo-1559027615-cd9d7a11ae85?q=80&w=2070&auto=format&fit=crop"
      />

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl font-heading font-bold text-ehef-navy mb-6">Your Time, Their Future</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Volunteers are the backbone of EHEF. Whether you are a medical professional, a student, or a corporate expert, there is a place for you to make an impact.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
            {[
              { icon: Users, title: "Community Outreach", desc: "Assist in our mobile clinics and health drives." },
              { icon: Heart, title: "Student Mentorship", desc: "Guide and inspire the next generation of scholars." },
              { icon: Sparkles, title: "Event Support", desc: "Help us organize awareness and fundraising events." },
              { icon: Globe, title: "Digital Advocacy", desc: "Spread our message through social media and content." }
            ].map((item, i) => (
              <div key={i} className="luxury-card text-center flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-ehef-blue/10 flex items-center justify-center text-ehef-blue mb-6">
                  <item.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-ehef-navy mb-4">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="luxury-card bg-ehef-green text-white p-12 text-center">
            <h2 className="text-3xl font-heading font-bold mb-6">Ready to make a difference?</h2>
            <p className="text-white/80 mb-8 max-w-2xl mx-auto">
              Join thousands of volunteers across Pakistan and the world. Sign up today and start your journey with EHEF.
            </p>
            <button className="btn-luxury bg-white text-ehef-green hover:bg-ehef-navy hover:text-white transition-colors">
              Apply to Volunteer
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
