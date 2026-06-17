import { PageHero } from "@/components/sections/page-hero";

export default function RoadmapPage() {
  const milestones = [
    { year: "2026", title: "Universal Primary Health", desc: "Reaching 100% of our target districts with mobile health units." },
    { year: "2027", title: "Digital School Network", desc: "Expanding our digital literacy program to 50 secondary schools." },
    { year: "2028", title: "Specialized Rehab Centers", desc: "Establishing five regional centers for physiotherapy and rehabilitation." },
    { year: "2030", title: "National Impact Model", desc: "Becoming a nationwide model for public-private humanitarian partnership." }
  ];

  return (
    <div className="flex flex-col w-full">
      <PageHero 
        title="Sustainability & Future Roadmap" 
        subtitle="Our strategic vision for 2026 and beyond—building a legacy of impact."
        image="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop"
      />

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl font-heading font-bold text-ehef-navy mb-6">Charting Our Path</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              EHEF is committed to long-term sustainability. Our roadmap outlines our goals for the next five years, focusing on scaling our impact and ensuring financial independence.
            </p>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[2px] h-full bg-ehef-navy/10 hidden lg:block" />
            
            <div className="space-y-12">
              {milestones.map((milestone, i) => (
                <div key={i} className={`flex flex-col lg:flex-row items-center gap-8 ${i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}>
                  <div className="w-full lg:w-1/2 flex justify-center lg:justify-end lg:pr-12 group">
                    <div className={`luxury-card w-full max-w-md ${i % 2 === 0 ? 'text-right' : 'text-left lg:text-right'}`}>
                       <span className="text-4xl font-black text-ehef-green block mb-2">{milestone.year}</span>
                       <h3 className="text-2xl font-bold text-ehef-navy mb-4">{milestone.title}</h3>
                       <p className="text-muted-foreground">{milestone.desc}</p>
                    </div>
                  </div>
                  <div className="w-6 h-6 rounded-full bg-ehef-green border-4 border-white shadow-xl relative z-10 hidden lg:block" />
                  <div className="w-full lg:w-1/2 lg:pl-12" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
