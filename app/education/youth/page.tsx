import { PageHero } from "@/components/sections/page-hero";
import { Users, Lightbulb, Target, TrendingUp } from "lucide-react";

export default function YouthDevelopmentPage() {
  return (
    <div className="flex flex-col w-full">
      <PageHero 
        title="Youth Development Programs" 
        subtitle="Cultivating leaders of tomorrow through mentorship, guidance, and character building."
        image="https://images.unsplash.com/photo-1529070532901-ba8c3b0fb2e1?q=80&w=2070&auto=format&fit=crop"
      />

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="luxury-card p-0 overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=2070&auto=format&fit=crop" 
                alt="Youth" 
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
            <div>
              <h2 className="text-4xl font-heading font-bold text-ehef-navy mb-8">Empowering Tomorrow&apos;s Leaders</h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                Our youth development programs go beyond academics, focusing on soft skills, leadership training, and career counseling to prepare young individuals for the challenges of the real world.
              </p>
              <div className="space-y-6">
                {[
                  { icon: Users, title: "Leadership Workshops", desc: "Developing communication and team-building skills." },
                  { icon: Lightbulb, title: "Creative Thinking", desc: "Encouraging innovation and problem-solving." },
                  { icon: Target, title: "Career Counseling", desc: "Guidance on higher education and vocational paths." },
                  { icon: TrendingUp, title: "Personal Growth", desc: "Building confidence and emotional intelligence." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="w-12 h-12 shrink-0 rounded-full bg-ehef-green/10 flex items-center justify-center text-ehef-green">
                      <item.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-ehef-navy">{item.title}</h4>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
