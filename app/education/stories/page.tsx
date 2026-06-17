import { PageHero } from "@/components/sections/page-hero";
import { Quote } from "lucide-react";

export default function EducationStoriesPage() {
  const stories = [
    {
      name: "Sana's Dream",
      role: "Medical Student",
      story: "Thanks to the EHEF Merit Scholarship, I am now in my third year of medical school. I hope to return to my village and serve as a doctor.",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=2000&auto=format&fit=crop"
    },
    {
      name: "Bilal's Startup",
      role: "Freelance Developer",
      story: "The Digital Literacy program changed my life. I learned to code at an EHEF center, and now I support my entire family through freelance work.",
      image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=2000&auto=format&fit=crop"
    },
    {
      name: "Fatima's Workshop",
      role: "Small Business Owner",
      story: "After completing the tailoring course at EHEF, I started my own small boutique. I now employ three other women from my community.",
      image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?q=80&w=2000&auto=format&fit=crop"
    }
  ];

  return (
    <div className="flex flex-col w-full">
      <PageHero 
        title="Education Success Stories" 
        subtitle="Meet the students who are redefining their futures through our programs."
        image="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop"
      />

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {stories.map((story, i) => (
              <div key={i} className="luxury-card flex flex-col h-full">
                <div className="relative mb-8">
                  <img src={story.image} alt={story.name} className="w-full aspect-square object-cover rounded-2xl shadow-lg" />
                  <div className="absolute -bottom-4 -right-4 w-12 h-12 bg-ehef-green rounded-full flex items-center justify-center text-white">
                    <Quote className="w-6 h-6" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-ehef-navy mb-1">{story.name}</h3>
                <p className="text-ehef-blue font-medium mb-4">{story.role}</p>
                <p className="text-muted-foreground leading-relaxed italic">&quot;{story.story}&quot;</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
