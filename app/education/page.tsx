import { PageHero } from "@/components/sections/page-hero";
import { Button } from "@/components/ui/button";
import { BookOpen, Laptop, GraduationCap, Briefcase, Award, ArrowRight } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const programs = [
  {
    title: "Scholarships",
    description: "Financial assistance for high-achieving students from underprivileged backgrounds.",
    href: "/education/scholarships",
    icon: GraduationCap,
    color: "bg-indigo-500",
  },
  {
    title: "Digital Literacy",
    description: "Equipping the youth with essential computer skills and technology access.",
    href: "/education/digital-literacy",
    icon: Laptop,
    color: "bg-ehef-blue",
  },
  {
    title: "Skills Development",
    description: "Vocational training and entrepreneurship programs for sustainable livelihoods.",
    href: "/education/skills",
    icon: Briefcase,
    color: "bg-ehef-green",
  },
  {
    title: "Youth Leadership",
    description: "Mentorship and personal development programs for future leaders.",
    href: "/education/youth",
    icon: Award,
    color: "bg-purple-500",
  },
]

export default function EducationOverviewPage() {
  return (
    <div className="flex flex-col w-full">
      <PageHero 
        title="Empowering Minds" 
        subtitle="Transforming the future of Pakistan through quality education, digital empowerment, and skills development."
        image="https://images.unsplash.com/photo-1497633762265-9d179a990aa6?q=80&w=2073&auto=format&fit=crop"
      />

      {/* Philosophy */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-heading font-bold text-ehef-navy mb-6">Our Education Philosophy</h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                We believe that education is the most powerful weapon which you can use to change the world. At EHEF, we don't just teach; we empower. Our holistic educational model focuses on three key dimensions:
              </p>
              <ul className="space-y-6">
                {[
                  { title: "Academic Excellence", text: "Removing financial barriers to ensure no bright mind is left behind." },
                  { title: "Digital Inclusion", text: "Bridging the digital divide with modern technology training." },
                  { title: "Life Skills", text: "Preparing students for the real-world challenges of employment and leadership." },
                ].map((item, idx) => (
                  <li key={idx} className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-ehef-blue/10 flex items-center justify-center text-ehef-blue shrink-0">
                      <BookOpen className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-ehef-navy mb-1">{item.title}</h4>
                      <p className="text-muted-foreground text-sm">{item.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=2070&auto=format&fit=crop" 
                alt="Education Impact" 
                className="rounded-3xl shadow-2xl"
              />
              <div className="absolute -top-6 -left-6 w-32 h-32 bg-ehef-blue rounded-full flex items-center justify-center text-white font-bold text-xl shadow-xl">
                Impact
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="section-padding bg-ehef-bg">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-4xl font-heading font-bold text-ehef-navy mb-4">Educational Pillars</h2>
            <p className="text-muted-foreground">
              Our diverse programs are designed to provide a comprehensive roadmap for student success from primary school to professional life.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {programs.map((program, idx) => (
              <Link 
                key={idx} 
                href={program.href}
                className="group bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all border border-transparent hover:border-ehef-blue/20 flex flex-col h-full"
              >
                <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center mb-6 text-white transition-transform group-hover:rotate-6", program.color)}>
                  <program.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-ehef-navy mb-3 group-hover:text-ehef-blue transition-colors">{program.title}</h3>
                <p className="text-muted-foreground text-xs leading-relaxed mb-6 flex-grow">
                  {program.description}
                </p>
                <div className="flex items-center gap-2 text-ehef-blue font-bold text-xs">
                  Learn More <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
