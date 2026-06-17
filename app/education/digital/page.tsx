import { PageHero } from "@/components/sections/page-hero";
import { Laptop, Code, Search, Globe } from "lucide-react";

export default function DigitalLiteracyPage() {
  return (
    <div className="flex flex-col w-full">
      <PageHero 
        title="Digital Literacy Programs" 
        subtitle="Empowering the youth with essential digital skills for the 21st-century economy."
        image="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=2070&auto=format&fit=crop"
      />

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl font-heading font-bold text-ehef-navy mb-6">Bridging the Digital Divide</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Our digital literacy centers provide hands-on training in computer basics, software applications, and internet safety, ensuring that every student is ready for a digital future.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Laptop, title: "Computer Basics", desc: "Learning the fundamentals of hardware and operating systems." },
              { icon: Code, title: "Introduction to Coding", desc: "Basics of programming logic and web development." },
              { icon: Search, title: "Information Literacy", desc: "How to find and evaluate information online." },
              { icon: Globe, title: "Digital Citizenship", desc: "Responsible and safe use of technology and the internet." }
            ].map((item, i) => (
              <div key={i} className="luxury-card text-center flex flex-col items-center">
                <div className="w-16 h-16 rounded-2xl bg-ehef-blue/10 flex items-center justify-center text-ehef-blue mb-6">
                  <item.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-ehef-navy mb-4">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
