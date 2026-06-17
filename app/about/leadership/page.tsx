import { PageHero } from "@/components/sections/page-hero";
import { Shield, Users, Award, Scale } from "lucide-react";

export default function LeadershipPage() {
  const leaders = [
    {
      name: "Dr. Sarah Ahmed",
      role: "Chairperson",
      bio: "With over 20 years in public health, Dr. Ahmed leads EHEF's strategic vision.",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=2000&auto=format&fit=crop"
    },
    {
      name: "Mohammad Khan",
      role: "Executive Director",
      bio: "A veteran in NGO management, Mohammad ensures operational excellence across all pillars.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2000&auto=format&fit=crop"
    },
    {
      name: "Ayesha Malik",
      role: "Head of Education",
      bio: "Ayesha is dedicated to transforming lives through innovative digital literacy programs.",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=2000&auto=format&fit=crop"
    }
  ];

  return (
    <div className="flex flex-col w-full">
      <PageHero 
        title="Leadership & Governance" 
        subtitle="Guided by integrity, transparency, and a relentless commitment to humanitarian excellence."
        image="https://images.unsplash.com/photo-1521737711867-e3b97375f902?q=80&w=2070&auto=format&fit=crop"
      />

      {/* Governance Philosophy */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h2 className="text-4xl font-heading font-bold text-ehef-navy mb-8">Our Governance Framework</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-12">
              At EHEF, we believe that robust governance is the foundation of sustainable impact. Our framework ensures accountability, transparency, and ethical conduct in every aspect of our operations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Shield, title: "Accountability", desc: "Rigorous internal and external audits to ensure every rupee is accounted for." },
              { icon: Users, title: "Transparency", desc: "Open reporting on impact metrics and financial allocations." },
              { icon: Scale, title: "Ethics", desc: "A strict code of conduct guiding our interactions with beneficiaries and partners." },
              { icon: Award, title: "Excellence", desc: "Striving for international standards in NGO management and service delivery." }
            ].map((item, i) => (
              <div key={i} className="luxury-card p-8">
                <div className="w-12 h-12 rounded-2xl bg-ehef-bg flex items-center justify-center text-ehef-green mb-6">
                  <item.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-ehef-navy mb-4">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="section-padding bg-ehef-bg">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <h2 className="text-4xl font-heading font-bold text-ehef-navy mb-6">Our Board of Directors</h2>
            <p className="text-muted-foreground">
              A diverse group of professionals dedicated to steering EHEF towards its goal of universal healthcare and education.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {leaders.map((leader, i) => (
              <div key={i} className="group">
                <div className="relative overflow-hidden rounded-[24px] mb-6">
                  <img 
                    src={leader.image} 
                    alt={leader.name} 
                    className="w-full aspect-[4/5] object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ehef-navy/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                    <p className="text-white/80 text-sm leading-relaxed">{leader.bio}</p>
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-ehef-navy mb-1">{leader.name}</h3>
                <p className="text-ehef-green font-medium">{leader.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
