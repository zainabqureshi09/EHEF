import { Hero } from "@/components/sections/hero";
import { TestimonialSlider } from "@/components/sections/testimonial-slider";
import { ArrowRight, CheckCircle2, Activity, GraduationCap } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      <Hero />
      
      {/* Core Pillars */}
      <section className="section-padding bg-ehef-bg noise-bg">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="max-w-2xl">
              <span className="text-ehef-green font-black uppercase tracking-[0.3em] text-xs mb-4 block">Our Impact Pillars</span>
              <h2 className="text-4xl md:text-6xl font-heading font-black text-ehef-navy leading-none">Sustainable Growth Through Integrated Models.</h2>
            </div>
            <p className="text-muted-foreground max-w-sm text-lg font-medium leading-relaxed">
              We focus on healthcare and education models that empower individuals and strengthen communities for generations.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="card-premium group">
              <div className="w-20 h-20 bg-ehef-green/10 rounded-[2rem] flex items-center justify-center mb-10 group-hover:bg-ehef-green group-hover:scale-110 transition-all duration-500">
                <Activity className="w-10 h-10 text-ehef-green group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-3xl font-heading font-black text-ehef-navy mb-6">World-Class Healthcare</h3>
              <p className="text-muted-foreground leading-relaxed mb-10 text-lg font-medium">
                From free medical camps to specialized maternal and child health programs, we bring premium healthcare to those who need it most.
              </p>
              <button className="btn-premium flex items-center gap-3 text-ehef-green font-black uppercase tracking-widest text-sm group/btn">
                Explore Healthcare <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-2 transition-transform" />
              </button>
            </div>

            <div className="card-premium group">
              <div className="w-20 h-20 bg-ehef-blue/10 rounded-[2rem] flex items-center justify-center mb-10 group-hover:bg-ehef-blue group-hover:scale-110 transition-all duration-500">
                <GraduationCap className="w-10 h-10 text-ehef-blue group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-3xl font-heading font-black text-ehef-navy mb-6">Transformative Education</h3>
              <p className="text-muted-foreground leading-relaxed mb-10 text-lg font-medium">
                Empowering the next generation through scholarships, digital literacy, and vocational training for a sustainable future.
              </p>
              <button className="btn-premium flex items-center gap-3 text-ehef-blue font-black uppercase tracking-widest text-sm group/btn">
                Explore Education <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-2 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Stats Banner */}
      <section className="py-32 bg-ehef-navy text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-ehef-green/5 skew-x-12 translate-x-1/2" />
        <div className="container-custom relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-16 text-center">
            {[
              { label: "Patients Treated", value: "500,000+" },
              { label: "Students Educated", value: "50,000+" },
              { label: "Volunteers", value: "10,000+" },
              { label: "Districts Reached", value: "45+" },
            ].map((stat, idx) => (
              <div key={idx} className="group">
                <h4 className="text-5xl md:text-7xl font-heading font-black text-white mb-4 group-hover:text-ehef-green transition-colors duration-500 tracking-tighter">{stat.value}</h4>
                <p className="text-white/40 text-[10px] uppercase tracking-[0.4em] font-black group-hover:text-white/60 transition-colors">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <TestimonialSlider />

      {/* Partner Logos */}
      <section className="py-32 bg-white border-y border-ehef-navy/5 relative overflow-hidden">
        <div className="container-custom relative z-10">
          <p className="text-center text-[10px] font-black text-muted-foreground uppercase tracking-[0.5em] mb-20">Global Strategic Partners</p>
          <div className="flex flex-wrap justify-center items-center gap-16 md:gap-32 opacity-20 grayscale hover:grayscale-0 transition-all duration-700">
             <div className="text-3xl font-heading font-black text-ehef-navy tracking-tighter">UNICEF</div>
             <div className="text-3xl font-heading font-black text-ehef-navy tracking-tighter">WHO</div>
             <div className="text-3xl font-heading font-black text-ehef-navy tracking-tighter">GATES</div>
             <div className="text-3xl font-heading font-black text-ehef-navy tracking-tighter">USAID</div>
             <div className="text-3xl font-heading font-black text-ehef-navy tracking-tighter">UNDP</div>
          </div>
        </div>
      </section>
      
      {/* Final CTA */}
      <section className="section-padding bg-ehef-bg relative overflow-hidden">
        <div className="container-custom">
          <div className="bg-ehef-navy rounded-[4rem] p-16 md:p-32 text-white flex flex-col lg:flex-row items-center justify-between gap-20 shadow-[0_50px_100px_-20px_rgba(35,55,77,0.4)] relative overflow-hidden">
             <div className="absolute top-0 right-0 w-96 h-96 bg-ehef-green/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
             
             <div className="relative z-10 max-w-2xl text-center lg:text-left">
                <span className="text-ehef-green font-black uppercase tracking-[0.4em] text-[10px] mb-8 block">Join the Movement</span>
                <h2 className="text-5xl md:text-7xl font-heading font-black mb-10 leading-[0.9] tracking-tighter">Ready to Create <br/>a Legacy of <span className="text-ehef-green">Impact?</span></h2>
                <p className="text-white/50 text-xl mb-0 leading-relaxed font-medium">
                  Whether you donate, volunteer, or partner with us at a corporate level, your contribution directly fuels a better tomorrow.
                </p>
             </div>
             <div className="relative z-10 flex flex-col sm:flex-row gap-8 w-full lg:w-auto">
                <button className="bg-ehef-green text-white font-black uppercase tracking-widest text-xs px-12 py-7 rounded-full hover:bg-ehef-green-light transition-all shadow-2xl shadow-ehef-green/20 w-full sm:w-auto">
                   Donate Securely
                </button>
                <button className="bg-white/5 backdrop-blur-xl border border-white/10 text-white font-black uppercase tracking-widest text-xs px-12 py-7 rounded-full hover:bg-white hover:text-ehef-navy transition-all w-full sm:w-auto">
                   Partner With Us
                </button>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
}
