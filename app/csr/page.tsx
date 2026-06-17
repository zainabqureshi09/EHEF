import { PageHero } from "@/components/sections/page-hero";
import { Building2, PieChart, Users, TrendingUp } from "lucide-react";

export default function CSRPage() {
  return (
    <div className="flex flex-col w-full">
      <PageHero 
        title="CSR Partnership Opportunities" 
        subtitle="Align your corporate values with impactful social initiatives through EHEF."
        image="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop"
      />

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-heading font-bold text-ehef-navy mb-8">Elevate Your Corporate Social Responsibility</h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                EHEF offers customized CSR packages that allow companies to support specific pillars of our work, from adopting a school to sponsoring a mobile medical unit.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  { icon: Building2, title: "Adopt a Program", desc: "Directly fund a specific health or education hub." },
                  { icon: PieChart, title: "Impact Reporting", desc: "Detailed reports on how your contribution is used." },
                  { icon: Users, title: "Employee Engagement", desc: "Volunteer opportunities for your workforce." },
                  { icon: TrendingUp, title: "Brand Alignment", desc: "Showcase your commitment to social good." }
                ].map((item, i) => (
                  <div key={i} className="p-6 bg-ehef-bg rounded-2xl">
                    <item.icon className="w-8 h-8 text-ehef-green mb-4" />
                    <h4 className="font-bold text-ehef-navy mb-2">{item.title}</h4>
                    <p className="text-xs text-muted-foreground">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="luxury-card bg-ehef-navy text-white p-12">
              <h3 className="text-3xl font-bold mb-6">CSR Benefits</h3>
              <ul className="space-y-4 mb-10">
                {[
                  "Tax-deductible contributions",
                  "Co-branded marketing opportunities",
                  "Quarterly impact presentations",
                  "Dedicated relationship manager",
                  "Invitations to exclusive EHEF events"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-ehef-green" />
                    <span className="text-white/70">{item}</span>
                  </li>
                ))}
              </ul>
              <button className="btn-luxury bg-ehef-green w-full">Download CSR Brochure</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
