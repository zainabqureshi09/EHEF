import { Hero } from "@/components/sections/hero";
import { TestimonialSlider } from "@/components/sections/testimonial-slider";
import { ArrowRight, Activity, GraduationCap, Heart, Globe } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const programs = [
  {
    title: "Primary Healthcare",
    description: "Providing essential medical services through established clinics and mobile medical camps in rural regions with clinical precision.",
    icon: Activity,
    image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=2070&auto=format&fit=crop",
    color: "text-ehef-green"
  },
  {
    title: "Psychological Wellness",
    description: "Comprehensive mental health support, counseling, and therapy programs designed to foster resilience and emotional well-being.",
    icon: Heart,
    image: "https://images.unsplash.com/photo-1527137342181-19aab11a8ee1?q=80&w=2070&auto=format&fit=crop",
    color: "text-ehef-blue"
  },
  {
    title: "Educational Equity",
    description: "Ensuring every child has access to quality schooling, digital resources, and vocational scholarship programs for a structured future.",
    icon: GraduationCap,
    image: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?q=80&w=2073&auto=format&fit=crop",
    color: "text-ehef-navy"
  }
]

export default function Home() {
  return (
    <div className="flex flex-col w-full bg-white">
      <Hero />
      
      {/* About Section (Geometric & Professional) */}
      <section className="section-padding bg-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-ehef-bg/50 -skew-x-12 translate-x-1/2 z-0" />
        <div className="container-custom relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div className="relative">
              <div className="absolute -top-12 -left-12 w-64 h-64 bg-ehef-green/5 rounded-full blur-3xl" />
              <div className="relative z-10 space-y-8">
                <span className="text-ehef-green font-black uppercase tracking-[0.4em] text-[10px] block">Scientific & Compassionate</span>
                <h2 className="text-4xl md:text-6xl font-heading font-black text-ehef-navy leading-tight tracking-tighter">
                  A Foundation Built on <br/>
                  Evidence & Empathy.
                </h2>
                <p className="text-lg text-ehef-text/70 leading-relaxed font-medium">
                  Ezaan Health & Education Foundation (EHEF) integrates clinical excellence with humanitarian passion. Our methodology is rooted in data-driven healthcare and transformative education, ensuring every intervention creates a measurable, lasting impact.
                </p>
                <div className="grid grid-cols-2 gap-8 pt-4">
                  <div className="space-y-2">
                    <p className="text-4xl font-heading font-black text-ehef-green tracking-tighter">2015</p>
                    <p className="text-[10px] font-black uppercase tracking-widest text-ehef-text/40">Established</p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-4xl font-heading font-black text-ehef-green tracking-tighter">1.2M+</p>
                    <p className="text-[10px] font-black uppercase tracking-widest text-ehef-text/40">Lives Impacted</p>
                  </div>
                </div>
                <button className="btn-luxury btn-outline mt-8">
                   Explore Our Methodology <ArrowRight className="ml-2 w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="relative group">
               <div className="relative rounded-[3rem] overflow-hidden shadow-2xl transition-transform duration-700 group-hover:scale-[1.02]">
                  <img src="https://images.unsplash.com/photo-1542810634-71277d95dcbb?q=80&w=2070&auto=format&fit=crop" alt="Founder" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-ehef-navy/10 group-hover:bg-transparent transition-colors duration-500" />
               </div>
               {/* Floating Overlay */}
               <div className="absolute -bottom-10 -right-10 glass-nav p-8 rounded-3xl shadow-2xl max-w-xs hidden md:block">
                  <p className="text-sm font-bold text-ehef-navy italic">&quot;Our goal is to create a ecosystem of wellness where physical health and mental resilience go hand in hand.&quot;</p>
                  <div className="mt-4 flex items-center gap-3">
                     <img src="/logo.png" className="w-10 h-10 object-contain" alt="EHEF" />
                     <div>
                        <p className="text-xs font-black uppercase tracking-widest text-ehef-navy leading-none">Dr. Zayaan Ahmed</p>
                        <p className="text-[10px] text-ehef-text/40 mt-1">Founder, EHEF</p>
                     </div>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Programs Section (Geometric Grid) */}
      <section className="section-padding bg-ehef-bg noise-overlay">
        <div className="container-custom relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
            <span className="text-ehef-blue font-black uppercase tracking-[0.4em] text-[10px] block">Clinical Excellence</span>
            <h2 className="text-4xl md:text-6xl font-heading font-black text-ehef-navy tracking-tighter leading-none">Structured Intervention.</h2>
            <p className="text-lg text-ehef-text/60 font-medium">Our pillars are designed to address the most critical needs with professionalism and clinical accuracy.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {programs.map((program, idx) => (
              <div key={idx} className="luxury-card p-0 overflow-hidden group">
                <div className="h-64 overflow-hidden relative">
                  <img src={program.image} alt={program.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-ehef-navy/20 group-hover:bg-transparent transition-all" />
                </div>
                <div className="p-10 space-y-6">
                  <div className={`w-12 h-12 rounded-2xl bg-white shadow-xl flex items-center justify-center ${program.color}`}>
                    <program.icon size={24} />
                  </div>
                  <h3 className="text-2xl font-heading font-black text-ehef-navy tracking-tight">{program.title}</h3>
                  <p className="text-sm text-ehef-text/60 leading-relaxed font-medium">{program.description}</p>
                  <button className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-ehef-green group/link">
                    View Details <ArrowRight size={14} className="group-hover/link:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <TestimonialSlider />

      {/* Success Stories (Magazine Style) */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-2xl">
              <span className="text-ehef-green font-black uppercase tracking-[0.4em] text-[10px] mb-4 block">Human Impact</span>
              <h2 className="text-4xl md:text-6xl font-heading font-black text-ehef-navy tracking-tighter leading-[0.9]">Stories of <br/>Restoration.</h2>
            </div>
            <button className="btn-luxury btn-outline">All Case Studies</button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
             <div className="relative rounded-[3rem] overflow-hidden group cursor-pointer aspect-[16/10] lg:aspect-auto">
                <img src="https://images.unsplash.com/photo-1488421775737-3670b290931c?q=80&w=2070&auto=format&fit=crop" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" alt="Story" />
                <div className="absolute inset-0 bg-gradient-to-t from-ehef-navy via-ehef-navy/20 to-transparent" />
                <div className="absolute bottom-12 left-12 right-12 text-white space-y-4">
                   <Badge className="bg-ehef-blue text-white border-none uppercase text-[10px] tracking-widest px-3 py-1 font-black">Clinical Success</Badge>
                   <h3 className="text-3xl font-heading font-black tracking-tight leading-none">A Journey of Mental Resilience in Rural Communities.</h3>
                   <p className="text-white/70 text-sm font-medium line-clamp-2">How structured psychological support and counseling transformed a community&apos;s approach to well-being.</p>
                </div>
             </div>
             <div className="grid grid-cols-1 gap-12">
                {[
                  { title: "Psychological Support in Post-Disaster Zones.", tag: "Wellness", img: "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=2104&auto=format&fit=crop" },
                  { title: "Empowering Youth through Digital Literacy.", tag: "Education", img: "https://images.unsplash.com/photo-1533158326339-7f3cf2404354?q=80&w=2016&auto=format&fit=crop" },
                ].map((item, i) => (
                  <div key={i} className="flex gap-8 items-center group cursor-pointer">
                    <div className="w-48 h-32 rounded-3xl overflow-hidden shrink-0">
                       <img src={item.img} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" alt="Thumb" />
                    </div>
                    <div className="space-y-2">
                       <span className="text-[10px] font-black uppercase tracking-[0.3em] text-ehef-blue">{item.tag}</span>
                       <h4 className="text-xl font-heading font-black text-ehef-navy tracking-tight leading-tight group-hover:text-ehef-green transition-colors">{item.title}</h4>
                       <p className="text-xs text-ehef-text/40 font-bold uppercase tracking-widest">Case Study • 4 min read</p>
                    </div>
                  </div>
                ))}
             </div>
          </div>
        </div>
      </section>

      {/* Partners (Geometric Layout) */}
      <section className="py-32 bg-ehef-bg border-y border-black/5 overflow-hidden relative">
        <div className="container-custom relative z-10">
          <p className="text-center text-[10px] font-black text-ehef-text/30 uppercase tracking-[0.5em] mb-20">Strategic Alliances</p>
          <div className="flex flex-wrap justify-center items-center gap-16 md:gap-32 opacity-30 grayscale hover:grayscale-0 transition-all duration-700">
             {["WHO", "UNICEF", "GATES", "USAID", "UNDP"].map(name => (
                <div key={name} className="text-3xl md:text-5xl font-heading font-black text-ehef-navy tracking-tighter hover:text-ehef-green cursor-default transition-colors">{name}</div>
             ))}
          </div>
        </div>
      </section>
      
      {/* Final CTA (Stripe Style) */}
      <section className="section-padding bg-white relative overflow-hidden">
        <div className="container-custom relative z-10">
          <div className="bg-ehef-navy rounded-[4rem] p-16 md:p-32 text-white flex flex-col lg:flex-row items-center justify-between gap-20 shadow-2xl relative overflow-hidden">
             {/* Background Mesh */}
             <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top_right,var(--color-ehef-blue),transparent),radial-gradient(circle_at_bottom_left,var(--color-ehef-green),transparent)]" />
             
             <div className="relative z-10 max-w-2xl text-center lg:text-left space-y-10">
                <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full border border-white/10 backdrop-blur-md">
                   <Globe className="w-4 h-4 text-ehef-blue" />
                   <span className="text-[10px] font-black uppercase tracking-[0.2em] text-ehef-blue">Join Our Global Impact</span>
                </div>
                <h2 className="text-5xl md:text-7xl font-heading font-black text-white leading-[0.9] tracking-tighter">Ready to <br/><span className="gradient-text">Empower</span> <br/>the Future?</h2>
                <p className="text-white/60 text-xl font-medium leading-relaxed max-w-xl">
                  Support our clinical healthcare and psychological wellness programs to build a resilient society.
                </p>
             </div>
             <div className="relative z-10 flex flex-col sm:flex-row gap-8 w-full lg:w-auto">
                <button className="btn-luxury bg-ehef-green text-white hover:bg-white hover:text-ehef-navy transition-all">
                   Donate Now
                </button>
                <button className="btn-luxury bg-white/10 backdrop-blur-xl border border-white/10 text-white hover:bg-white hover:text-ehef-navy transition-all">
                   Partner With Us
                </button>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
}
