import { PageHero } from "@/components/sections/page-hero";
import { Target, Eye, Heart, Globe, Star, Zap, Shield, Users } from "lucide-react";

export default function MissionPage() {
  return (
    <div className="flex flex-col w-full">
      <PageHero 
        title="Mission, Vision & Values" 
        subtitle="The heart of everything we do—defining our purpose and guiding our path forward."
        image="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=2078&auto=format&fit=crop"
      />

      {/* Mission & Vision */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div className="luxury-card bg-ehef-navy text-white border-none">
              <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center text-ehef-green mb-8">
                <Target className="w-8 h-8" />
              </div>
              <h2 className="text-3xl font-heading font-bold mb-6">Our Mission</h2>
              <p className="text-lg text-white/70 leading-relaxed">
                To provide accessible, high-quality healthcare and transformative education to underserved communities, empowering individuals to break the cycle of poverty and lead dignified lives.
              </p>
            </div>
            <div className="luxury-card bg-ehef-green text-white border-none">
              <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center text-ehef-navy mb-8">
                <Eye className="w-8 h-8" />
              </div>
              <h2 className="text-3xl font-heading font-bold mb-6">Our Vision</h2>
              <p className="text-lg text-white/90 leading-relaxed">
                A Pakistan where every citizen has equal access to basic healthcare and the opportunity for quality education, fostering a healthy, educated, and prosperous nation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-ehef-bg">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <h2 className="text-4xl font-heading font-bold text-ehef-navy mb-6">Our Core Values</h2>
            <p className="text-muted-foreground">
              These principles define our culture and guide our decision-making every single day.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Heart, title: "Compassion", desc: "We serve with empathy, treating every individual with respect and dignity." },
              { icon: Globe, title: "Inclusivity", desc: "Our programs are open to all, regardless of race, religion, or background." },
              { icon: Star, title: "Excellence", desc: "We strive for the highest quality in our medical and educational services." },
              { icon: Zap, title: "Innovation", desc: "We embrace new technologies and methods to maximize our impact." },
              { icon: Shield, title: "Integrity", desc: "We maintain absolute transparency and honesty in all our operations." },
              { icon: Users, title: "Collaboration", desc: "We work with partners and communities to achieve shared goals." }
            ].map((value, i) => (
              <div key={i} className="luxury-card">
                <div className="w-12 h-12 rounded-xl bg-ehef-navy/5 flex items-center justify-center text-ehef-blue mb-6">
                  <value.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-ehef-navy mb-3">{value.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
