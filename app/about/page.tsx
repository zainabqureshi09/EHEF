import { PageHero } from "@/components/sections/page-hero";
import { Heart, Target, Shield } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="flex flex-col w-full">
      <PageHero 
        title="Our Story & Vision" 
        subtitle="Bridging the gap in essential services through evidence-based healthcare and transformative education."
        image="https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?q=80&w=2070&auto=format&fit=crop"
      />

      {/* Foundation Story (Psychology Center XL Inspired) */}
      <section className="section-padding bg-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-1/3 h-full bg-ehef-bg/50 skew-x-12 -translate-x-1/2 z-0" />
        <div className="container-custom relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div className="relative group">
              <div className="relative rounded-[3rem] overflow-hidden shadow-2xl transition-transform duration-700 group-hover:scale-[1.02]">
                <img 
                  src="https://images.unsplash.com/photo-1542810634-71277d95dcbb?q=80&w=2070&auto=format&fit=crop" 
                  alt="EHEF Story" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-10 -left-10 glass-nav p-8 rounded-3xl shadow-2xl max-w-xs hidden md:block">
                 <img src="/logo.png" className="w-12 h-12 object-contain mb-4" alt="EHEF" />
                 <p className="text-sm font-bold text-ehef-navy italic">&quot;We don&apos;t just provide aid; we build systems of resilience.&quot;</p>
              </div>
            </div>
            <div className="space-y-8">
              <span className="text-ehef-green font-black uppercase tracking-[0.4em] text-[10px] block">Evidence & Empathy</span>
              <h2 className="text-4xl md:text-6xl font-heading font-black text-ehef-navy leading-tight tracking-tighter">Why We Lead <br/>with Clinical Precision.</h2>
              <p className="text-ehef-text/70 text-lg leading-relaxed font-medium">
                Ezaan Health & Education Foundation (EHEF) was founded on the belief that access to quality healthcare and education is a fundamental human right. However, we realized that &quot;access&quot; isn&apos;t enough—it must be high-quality, clinical, and structured.
              </p>
              <p className="text-ehef-text/70 text-lg leading-relaxed font-medium">
                Our journey began with a single medical camp in a rural village. Today, we are a multi-dimensional foundation impacting hundreds of thousands of lives through systematic healthcare interventions and transformative psychological wellness programs.
              </p>
              <div className="grid grid-cols-2 gap-8 pt-4">
                <div className="luxury-card border-none bg-ehef-bg/50 p-8">
                  <p className="text-4xl font-heading font-black text-ehef-green tracking-tighter">2015</p>
                  <p className="text-[10px] font-black uppercase tracking-widest text-ehef-text/40">Established</p>
                </div>
                <div className="luxury-card border-none bg-ehef-bg/50 p-8">
                  <p className="text-4xl font-heading font-black text-ehef-green tracking-tighter">1.2M+</p>
                  <p className="text-[10px] font-black uppercase tracking-widest text-ehef-text/40">Total Impact</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Purpose (Geometric & Bold) */}
      <section className="section-padding bg-ehef-navy text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-ehef-green/5 -skew-x-12 translate-x-1/2" />
        <div className="container-custom relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="text-ehef-green font-black uppercase tracking-[0.4em] text-[10px] block mb-4">Foundation Pillars</span>
            <h2 className="text-4xl md:text-7xl font-heading font-black mb-6 tracking-tighter">Our Core Identity</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { title: "Clinical Integrity", text: "Serving humanity with empathy, clinical accuracy, and absolute transparency.", icon: Heart, color: "text-ehef-green" },
              { title: "Educational Excellence", text: "Striving for world-class standards in digital literacy and vocational training.", icon: Target, color: "text-ehef-blue" },
              { title: "Resilient Systems", text: "Building sustainable infrastructures that empower communities for generations.", icon: Shield, color: "text-ehef-green" },
            ].map((pillar, idx) => (
              <div key={idx} className="flex flex-col items-center text-center group">
                <div className="w-24 h-24 rounded-[2rem] bg-white/5 backdrop-blur-xl border border-white/10 flex items-center justify-center mb-8 transition-all duration-500 group-hover:scale-110 group-hover:bg-white/10">
                  <pillar.icon className={`w-10 h-10 ${pillar.color}`} />
                </div>
                <h3 className="text-2xl font-heading font-black mb-4 tracking-tight">{pillar.title}</h3>
                <p className="text-white/50 text-base leading-relaxed font-medium">
                  {pillar.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
