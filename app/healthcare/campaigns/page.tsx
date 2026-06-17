import { PageHero } from "@/components/sections/page-hero";
import { Megaphone, Users } from "lucide-react";

export default function CampaignsPage() {
  return (
    <div className="flex flex-col w-full">
      <PageHero 
        title="Health Awareness Campaigns" 
        subtitle="Educating communities to promote healthier choices and prevent disease."
        image="https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?q=80&w=2070&auto=format&fit=crop"
      />

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <h2 className="text-4xl font-heading font-bold text-ehef-navy mb-6">Spreading Knowledge</h2>
            <p className="text-muted-foreground">
              We believe that an informed community is a healthy community. Our campaigns tackle critical health issues through public seminars, workshops, and digital media.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {[
              { 
                icon: Megaphone, 
                title: "Public Health Seminars", 
                desc: "Expert-led sessions on topics ranging from hygiene to chronic disease prevention.",
                image: "https://images.unsplash.com/photo-1540575861501-7ad060e39fe5?q=80&w=2070&auto=format&fit=crop"
              },
              { 
                icon: Users, 
                title: "Community Workshops", 
                desc: "Interactive training for local health volunteers and community leaders.",
                image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop"
              }
            ].map((item, i) => (
              <div key={i} className="luxury-card p-0 overflow-hidden">
                <img src={item.image} alt={item.title} className="w-full h-64 object-cover" />
                <div className="p-8">
                  <div className="flex items-center gap-3 mb-4">
                    <item.icon className="w-6 h-6 text-ehef-green" />
                    <h3 className="text-2xl font-bold text-ehef-navy">{item.title}</h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
