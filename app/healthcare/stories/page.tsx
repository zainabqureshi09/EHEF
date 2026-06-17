import { PageHero } from "@/components/sections/page-hero";
import { Quote } from "lucide-react";

export default function HealthcareStoriesPage() {
  const stories = [
    {
      name: "Ahmed's Recovery",
      location: "Lahore",
      story: "After a severe accident, Ahmed was unable to walk. Through our Physiotherapy program, he has regained full mobility and returned to work.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=2000&auto=format&fit=crop"
    },
    {
      name: "Zainab's Journey",
      location: "Karachi",
      story: "Zainab received life-saving maternal care during a high-risk pregnancy. Today, both she and her baby are thriving.",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=2000&auto=format&fit=crop"
    },
    {
      name: "Baba Jan's New Lease on Life",
      location: "Peshawar",
      story: "Our elderly care program provided Baba Jan with the specialized treatment he needed for his chronic arthritis, significantly improving his quality of life.",
      image: "https://images.unsplash.com/photo-1544120190-275d3f24300c?q=80&w=2000&auto=format&fit=crop"
    }
  ];

  return (
    <div className="flex flex-col w-full">
      <PageHero 
        title="Healthcare Success Stories" 
        subtitle="Real stories of impact, resilience, and transformed lives."
        image="https://images.unsplash.com/photo-1527613426441-4da17471b66d?q=80&w=2070&auto=format&fit=crop"
      />

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 gap-16">
            {stories.map((story, i) => (
              <div key={i} className={`flex flex-col ${i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 items-center luxury-card p-12`}>
                <div className="w-full lg:w-1/3">
                  <img src={story.image} alt={story.name} className="w-full aspect-square object-cover rounded-3xl" />
                </div>
                <div className="w-full lg:w-2/3">
                  <Quote className="w-12 h-12 text-ehef-green/20 mb-6" />
                  <h3 className="text-3xl font-bold text-ehef-navy mb-2">{story.name}</h3>
                  <p className="text-ehef-blue font-medium mb-6">{story.location}</p>
                  <p className="text-xl text-muted-foreground italic leading-relaxed">&quot;{story.story}&quot;</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
