import { PageHero } from "@/components/sections/page-hero";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Heart, Activity, ShieldPlus, Users, ArrowRight } from "lucide-react";
import Link from "next/link";

const programs = [
  {
    title: "Free Medical Camps",
    description: "Bringing specialist care and essential medicine to remote areas through organized camps.",
    href: "/healthcare/medical-camps",
    icon: Activity,
    color: "bg-blue-500",
  },
  {
    title: "Women's Health",
    description: "Specialized maternal care, awareness programs, and support for women's wellness.",
    href: "/healthcare/women-child",
    icon: Heart,
    color: "bg-pink-500",
  },
  {
    title: "Preventive Healthcare",
    description: "Regular screenings, vaccinations, and health education to prevent diseases.",
    href: "/healthcare/preventive",
    icon: ShieldPlus,
    color: "bg-green-500",
  },
  {
    title: "Community Outreach",
    description: "Rural and mobile health programs designed to reach the most vulnerable populations.",
    href: "/healthcare/outreach",
    icon: Users,
    color: "bg-orange-500",
  },
]

export default function HealthcareOverviewPage() {
  return (
    <div className="flex flex-col w-full">
      <PageHero 
        title="Healthcare for All" 
        subtitle="Our mission is to provide world-class medical services to every individual, regardless of their financial status."
        image="https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=2070&auto=format&fit=crop"
      />

      {/* Philosophy */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-3xl mb-16">
            <h2 className="text-4xl font-heading font-bold text-ehef-navy mb-6">Our Healthcare Philosophy</h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              We believe in a proactive, patient-centric healthcare model that combines immediate intervention with long-term preventive measures. Our approach is built on three core pillars:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            {[
              { title: "Accessibility", text: "Breaking down geographical and financial barriers to medical care." },
              { title: "Quality", text: "Delivering care that meets international medical and ethical standards." },
              { title: "Sustainability", text: "Empowering communities with the knowledge to maintain their health." },
            ].map((item, idx) => (
              <div key={idx} className="p-8 bg-ehef-bg rounded-3xl border border-transparent hover:border-ehef-green/20 transition-all">
                <CheckCircle2 className="text-ehef-green w-8 h-8 mb-4" />
                <h3 className="text-xl font-bold text-ehef-navy mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="section-padding bg-ehef-bg">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-4xl font-heading font-bold text-ehef-navy mb-4">Specialized Health Programs</h2>
            <p className="text-muted-foreground">
              Explore our diverse range of healthcare initiatives designed to address specific community needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {programs.map((program, idx) => (
              <Link 
                key={idx} 
                href={program.href}
                className="group bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all border border-transparent hover:border-ehef-green/20 flex flex-col h-full"
              >
                <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center mb-6 text-white transition-transform group-hover:rotate-6", program.color)}>
                  <program.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-ehef-navy mb-3 group-hover:text-ehef-green transition-colors">{program.title}</h3>
                <p className="text-muted-foreground text-xs leading-relaxed mb-6 flex-grow">
                  {program.description}
                </p>
                <div className="flex items-center gap-2 text-ehef-green font-bold text-xs">
                  View Program <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="py-20 bg-ehef-navy text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-ehef-green/10 -skew-x-12 translate-x-1/2" />
        <div className="container-custom relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 text-center">
            {[
              { label: "Patients Treated", value: "500k+" },
              { label: "Surgeries Performed", value: "12k+" },
              { label: "Medical Camps", value: "250+" },
              { label: "Villages Reached", value: "1.2k+" },
            ].map((stat, idx) => (
              <div key={idx} className="flex flex-col">
                <span className="text-4xl md:text-5xl font-heading font-extrabold text-ehef-green mb-2">{stat.value}</span>
                <span className="text-white/60 text-xs uppercase tracking-widest">{stat.label}</span>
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
