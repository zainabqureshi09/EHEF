import { PageHero } from "@/components/sections/page-hero";
import { Button } from "@/components/ui/button";
import { Heart, Target, Users, Shield } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="flex flex-col w-full">
      <PageHero 
        title="Our Story" 
        subtitle="A journey of compassion, resilience, and transforming lives across Pakistan."
        image="https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?q=80&w=2070&auto=format&fit=crop"
      />

      {/* Foundation Story */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1542810634-71277d95dcbb?q=80&w=2070&auto=format&fit=crop" 
                alt="EHEF Story" 
                className="rounded-3xl shadow-2xl relative z-10"
              />
              <div className="absolute -bottom-6 -right-6 w-64 h-64 bg-ehef-green rounded-3xl -z-0 opacity-20" />
            </div>
            <div>
              <h2 className="text-4xl font-heading font-bold text-ehef-navy mb-6">Why EHEF Exists</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Ezaan Health & Education Foundation (EHEF) was founded on the belief that access to quality healthcare and education is a fundamental human right, not a privilege. In a country where millions lack basic medical facilities and educational opportunities, EHEF stepped in to bridge the gap.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Our journey began with a single medical camp in a rural village. Today, we are a multi-dimensional foundation impacting hundreds of thousands of lives through systematic healthcare interventions and transformative education programs.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="p-6 bg-ehef-bg rounded-2xl">
                  <h4 className="font-bold text-ehef-navy mb-2">2015</h4>
                  <p className="text-xs text-muted-foreground">Foundation Inception</p>
                </div>
                <div className="p-6 bg-ehef-bg rounded-2xl">
                  <h4 className="font-bold text-ehef-navy mb-2">10+</h4>
                  <p className="text-xs text-muted-foreground">Major Cities Reached</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Purpose */}
      <section className="section-padding bg-ehef-navy text-white">
        <div className="container-custom text-center">
          <h2 className="text-4xl font-heading font-bold mb-16">Our Core Purpose</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="flex flex-col items-center">
              <div className="w-20 h-20 rounded-full bg-white/10 flex items-center justify-center mb-6 text-ehef-green">
                <Heart className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-bold mb-4">Compassion</h3>
              <p className="text-white/60 text-sm leading-relaxed">
                Serving the humanity with empathy and dignity, ensuring every patient feels cared for.
              </p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-20 h-20 rounded-full bg-white/10 flex items-center justify-center mb-6 text-ehef-blue">
                <Target className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-bold mb-4">Excellence</h3>
              <p className="text-white/60 text-sm leading-relaxed">
                Striving for world-class standards in medical care and educational quality.
              </p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-20 h-20 rounded-full bg-white/10 flex items-center justify-center mb-6 text-yellow-500">
                <Shield className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-bold mb-4">Integrity</h3>
              <p className="text-white/60 text-sm leading-relaxed">
                Maintaining absolute transparency in our operations and financial management.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
