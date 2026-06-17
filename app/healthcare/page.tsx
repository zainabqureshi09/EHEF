import { PageHero } from "@/components/sections/page-hero";
import { CheckCircle2, Heart, Activity, ShieldPlus, Users, ArrowRight } from "lucide-react";
import Link from "next/link";

const programs = [
  {
    title: "Primary Healthcare",
    description: "Bringing specialist care and essential medicine to remote areas through organized clinics and mobile units.",
    href: "/healthcare/medical-camps",
    icon: Activity,
    color: "bg-ehef-green",
  },
  {
    title: "Mental Health & Counseling",
    description: "Structured psychological support, counseling, and mental health awareness programs for community wellness.",
    href: "/healthcare/rehab",
    icon: Heart,
    color: "bg-ehef-blue",
  },
  {
    title: "Women & Child Health",
    description: "Specialized maternal care, pediatric nutrition, and wellness programs for the next generation.",
    href: "/healthcare/women",
    icon: ShieldPlus,
    color: "bg-ehef-navy",
  },
  {
    title: "Elderly Care & Rehab",
    description: "Comprehensive geriatric support and physical rehabilitation services for sustainable recovery.",
    href: "/healthcare/elderly",
    icon: Users,
    color: "bg-ehef-green",
  },
]

export default function HealthcareOverviewPage() {
  return (
    <div className="flex flex-col w-full">
      <PageHero 
        title="Clinical Healthcare & Wellness" 
        subtitle="Bridging the gap in essential medical and psychological services through evidence-based interventions and compassionate care."
        image="https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=2070&auto=format&fit=crop"
      />

      {/* Philosophy (Psychology Center XL Inspired) */}
      <section className="section-padding bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-ehef-bg/50 -skew-x-12 translate-x-1/2 z-0" />
        <div className="container-custom relative z-10">
          <div className="max-w-3xl mb-16">
            <span className="text-ehef-green font-black uppercase tracking-[0.4em] text-[10px] block mb-4">Our Methodology</span>
            <h2 className="text-4xl md:text-6xl font-heading font-black text-ehef-navy mb-6 tracking-tighter">Integrative Clinical Philosophy</h2>
            <p className="text-ehef-text/70 text-lg leading-relaxed font-medium">
              We believe in a holistic healthcare model where physical recovery and psychological resilience are treated with equal importance. Our clinical framework ensures that every patient receives structured, professional care.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            {[
              { title: "Evidence-Based", text: "Every intervention is rooted in medical data and proven psychological practices." },
              { title: "Clinical Precision", text: "Maintaining the highest standards of medical ethics and professional conduct." },
              { title: "Holistic Wellness", text: "Treating the individual as a whole, addressing both physical and mental health." },
            ].map((item, idx) => (
              <div key={idx} className="luxury-card border-none bg-ehef-bg/50">
                <CheckCircle2 className="text-ehef-green w-8 h-8 mb-4" />
                <h3 className="text-xl font-bold text-ehef-navy mb-2">{item.title}</h3>
                <p className="text-ehef-text/60 text-sm leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="section-padding bg-ehef-bg noise-overlay">
        <div className="container-custom relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-ehef-blue font-black uppercase tracking-[0.4em] text-[10px] block mb-4">Strategic Programs</span>
            <h2 className="text-4xl md:text-6xl font-heading font-black text-ehef-navy mb-4 tracking-tighter">Specialized Care Units</h2>
            <p className="text-ehef-text/60 font-medium">
              Explore our diverse range of healthcare initiatives designed to address specific community needs with clinical accuracy.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {programs.map((program, idx) => (
              <Link 
                key={idx} 
                href={program.href}
                className="group bg-white p-8 rounded-[2rem] shadow-sm hover:shadow-xl transition-all border border-black/5 hover:border-ehef-green/20 flex flex-col h-full"
              >
                <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center mb-6 text-white transition-transform group-hover:rotate-6 shadow-lg", program.color)}>
                  <program.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-ehef-navy mb-3 group-hover:text-ehef-green transition-colors">{program.title}</h3>
                <p className="text-ehef-text/60 text-xs leading-relaxed mb-6 flex-grow">
                  {program.description}
                </p>
                <div className="flex items-center gap-2 text-ehef-green font-black uppercase tracking-widest text-[10px]">
                  View Program <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="py-32 bg-ehef-navy text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-ehef-green/10 -skew-x-12 translate-x-1/2" />
        <div className="container-custom relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 text-center">
            {[
              { label: "Patients Treated", value: "500k+" },
              { label: "Surgeries Performed", value: "12k+" },
              { label: "Counseling Sessions", value: "85k+" },
              { label: "Communities Reached", value: "1.2k+" },
            ].map((stat, idx) => (
              <div key={idx} className="flex flex-col">
                <span className="text-4xl md:text-6xl font-heading font-black text-ehef-green mb-2 tracking-tighter">{stat.value}</span>
                <span className="text-white/40 text-[10px] font-black uppercase tracking-[0.2em]">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

// Utility for cn
import { cn } from "@/lib/utils";
