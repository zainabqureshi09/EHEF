import { PageHero } from "@/components/sections/page-hero";
import { Button } from "@/components/ui/button";
import { Heart, CreditCard, Banknote, Landmark, Gift, ArrowRight, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";

export default function DonatePage() {
  return (
    <div className="flex flex-col w-full">
      <PageHero 
        title="Give a Gift of Hope" 
        subtitle="Your contribution can save a life or empower a student to build a better future."
        image="https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?q=80&w=2070&auto=format&fit=crop"
        height="sm"
      />

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Donation Form Column */}
            <div className="lg:col-span-2">
              <div className="bg-ehef-bg p-8 md:p-12 rounded-[2rem] shadow-sm border border-ehef-navy/5">
                <h2 className="text-3xl font-heading font-bold text-ehef-navy mb-8">Choose Your Impact</h2>
                
                {/* Amount Selector */}
                <div className="mb-10">
                  <p className="font-bold text-ehef-navy mb-4">Select Donation Amount (PKR)</p>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {["2,000", "5,000", "10,000", "Custom"].map((amount, idx) => (
                      <button 
                        key={idx}
                        className={cn(
                          "py-4 rounded-xl font-bold transition-all border-2",
                          idx === 1 
                            ? "bg-ehef-green border-ehef-green text-white shadow-lg shadow-ehef-green/20" 
                            : "bg-white border-transparent text-ehef-navy hover:border-ehef-green/30"
                        )}
                      >
                        {amount === "Custom" ? amount : `Rs. ${amount}`}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Program Selector */}
                <div className="mb-10">
                  <p className="font-bold text-ehef-navy mb-4">Direct Your Gift To</p>
                  <div className="space-y-3">
                    {[
                      "Healthcare: Medical Camps & Supplies",
                      "Education: Scholarships & Skills Training",
                      "Community Welfare: Emergency Aid",
                      "General Fund: Where it's needed most",
                    ].map((program, idx) => (
                      <label key={idx} className="flex items-center p-4 bg-white rounded-xl cursor-pointer border-2 border-transparent hover:border-ehef-green/20 transition-all">
                        <input type="radio" name="program" className="w-5 h-5 accent-ehef-green mr-4" defaultChecked={idx === 3} />
                        <span className="text-ehef-navy font-medium">{program}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Frequency */}
                <div className="mb-10">
                  <p className="font-bold text-ehef-navy mb-4">Donation Frequency</p>
                  <div className="flex gap-4">
                    <button className="flex-1 py-3 bg-ehef-navy text-white rounded-xl font-bold">One-Time</button>
                    <button className="flex-1 py-3 bg-white text-ehef-navy rounded-xl font-bold border border-ehef-navy/10 hover:bg-ehef-navy/5">Monthly</button>
                  </div>
                </div>

                <Button className="w-full bg-ehef-green hover:bg-ehef-green/90 text-white py-8 text-xl rounded-2xl shadow-xl transition-all group">
                  Proceed to Secure Payment
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
                
                <div className="mt-6 flex items-center justify-center gap-4 text-muted-foreground text-xs font-medium">
                  <ShieldCheck className="w-4 h-4 text-ehef-green" />
                  <span>100% Secure SSL Encrypted Transaction</span>
                </div>
              </div>
            </div>

            {/* Side Info Column */}
            <div className="space-y-8">
              <div className="bg-ehef-navy text-white p-8 rounded-[2rem] shadow-xl">
                <Heart className="w-10 h-10 text-ehef-green mb-6" />
                <h3 className="text-xl font-bold mb-4">Transparency Matters</h3>
                <p className="text-white/70 text-sm leading-relaxed mb-6">
                  92% of your donation goes directly to our healthcare and education programs. We maintain strict audit protocols to ensure every rupee is accounted for.
                </p>
                <Link href="#" className="text-ehef-green font-bold text-sm flex items-center gap-2 group">
                  View Annual Reports <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>

              <div className="p-8 rounded-[2rem] border-2 border-ehef-bg bg-white">
                <h3 className="text-xl font-bold text-ehef-navy mb-6">Other Ways to Give</h3>
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="w-10 h-10 bg-ehef-bg rounded-full flex items-center justify-center text-ehef-navy shrink-0">
                      <Landmark className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-ehef-navy">Bank Transfer</h4>
                      <p className="text-xs text-muted-foreground">Donate directly via wire transfer.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-10 h-10 bg-ehef-bg rounded-full flex items-center justify-center text-ehef-navy shrink-0">
                      <Gift className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-ehef-navy">Zakat & Sadaqah</h4>
                      <p className="text-xs text-muted-foreground">Fulfill your religious obligations.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-10 h-10 bg-ehef-bg rounded-full flex items-center justify-center text-ehef-navy shrink-0">
                      <Users className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-ehef-navy">Corporate Giving</h4>
                      <p className="text-xs text-muted-foreground">Strategic CSR partnerships.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

import { Users as LucideUsers } from "lucide-react";
const Users = LucideUsers;
