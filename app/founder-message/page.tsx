import { PageHero } from "@/components/sections/page-hero";
import { Quote } from "lucide-react";

export default function FounderMessagePage() {
  return (
    <div className="flex flex-col w-full">
      <PageHero 
        title="Founder's Message" 
        subtitle="A personal commitment to humanity and a vision for a brighter future."
        image="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=2070&auto=format&fit=crop"
        height="sm"
      />

      <section className="section-padding bg-white overflow-hidden">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="relative mb-20">
              <div className="absolute -top-10 -left-10 text-ehef-green/20">
                <Quote size={200} />
              </div>
              <div className="relative z-10 pt-10">
                <h2 className="text-3xl md:text-5xl font-heading font-bold text-ehef-navy italic leading-tight mb-12">
                  &quot;Our mission is simple yet profound: to ensure that no child goes without education and no family suffers due to a lack of healthcare.&quot;
                </h2>
              </div>
            </div>

            <div className="prose prose-lg max-w-none text-muted-foreground leading-relaxed space-y-8">
              <p>
                When we started Ezaan Health & Education Foundation, we were driven by a single observation: the vast disparity in access to basic human needs. In the heart of our bustling cities and the quietest corners of our rural villages, there are individuals with immense potential but limited opportunity.
              </p>
              <p>
                As the Founder of EHEF, my vision has always been to create a sustainable ecosystem of compassion. We didn&apos;t want to just provide aid; we wanted to build institutions and systems that empower communities. Healthcare and Education are the two pillars upon which a successful society stands. If we can secure these for our people, we can secure the future of our nation.
              </p>
              <p>
                Our healthcare programs are designed to be mobile and accessible. We don&apos;t wait for the patients to come to us; we go to them. From free medical camps to specialized maternal care, we are bringing premium medical services to the doorsteps of the underserved.
              </p>
              <p>
                In education, we are focused on the future. Digital literacy and vocational training are not just &quot;extras&quot;—they are essential skills for the 21st century. By providing scholarships and modern training, we are giving our youth the tools to break the cycle of poverty.
              </p>
              <p>
                This journey would not be possible without our dedicated team, our volunteers, and our generous partners. Together, we are not just changing lives; we are transforming the destiny of generations.
              </p>
            </div>

            <div className="mt-20 pt-10 border-t border-ehef-bg flex items-center gap-6">
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&h=150&auto=format&fit=crop" 
                alt="Founder Signature" 
                className="w-24 h-24 rounded-full border-4 border-ehef-green shadow-lg"
              />
              <div>
                <h4 className="text-2xl font-bold text-ehef-navy">Dr. Zayaan Ahmed</h4>
                <p className="text-ehef-green font-medium">Founder & Chairman, EHEF</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
