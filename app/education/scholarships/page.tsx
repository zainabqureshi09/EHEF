import { PageHero } from "@/components/sections/page-hero";
import { GraduationCap, BookOpen, Heart, Award } from "lucide-react";

export default function ScholarshipsPage() {
  return (
    <div className="flex flex-col w-full">
      <PageHero 
        title="Scholarships & Student Support" 
        subtitle="Ensuring that financial barriers never stand in the way of a bright student's dreams."
        image="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=2070&auto=format&fit=crop"
      />

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-heading font-bold text-ehef-navy mb-8">Investing in the Future</h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                EHEF&apos;s scholarship program provides comprehensive financial support to meritorious students from underprivileged backgrounds, covering tuition fees, books, and living expenses.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  { icon: GraduationCap, title: "Merit Scholarships", desc: "For high-achieving students." },
                  { icon: BookOpen, title: "Resource Support", desc: "Books and educational materials." },
                  { icon: Heart, title: "Need-Based Grants", desc: "Financial aid for struggling families." },
                  { icon: Award, title: "Excellence Awards", desc: "Recognizing outstanding academic performance." }
                ].map((item, i) => (
                  <div key={i} className="p-6 bg-ehef-bg rounded-2xl">
                    <item.icon className="w-8 h-8 text-ehef-green mb-4" />
                    <h4 className="font-bold text-ehef-navy mb-2">{item.title}</h4>
                    <p className="text-xs text-muted-foreground">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1544717297-fa154daaf76e?q=80&w=2070&auto=format&fit=crop" 
                alt="Students" 
                className="rounded-3xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
