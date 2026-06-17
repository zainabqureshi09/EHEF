"use client"

import { motion } from "framer-motion"
import { PageHero } from "@/components/sections/page-hero";
import { Badge } from "@/components/ui/badge";
import { Activity, Users, Heart, Pill, Calendar, Map, TrendingUp, BarChart3, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export default function HealthcareImpactPage() {
  return (
    <div className="flex flex-col w-full bg-[#FAFBFC]">
      <PageHero 
        title="Impact Intelligence" 
        subtitle="Transparent, real-time data visualisations of our healthcare interventions across Pakistan."
        image="https://images.unsplash.com/photo-1504868584819-f8e905263543?q=80&w=2076&auto=format&fit=crop"
        height="sm"
      />

      <section className="section-padding -mt-24 relative z-20">
        <div className="container-custom">
          {/* Top Level KPIs */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {[
              { label: "Patients Treated", value: "542,890", trend: "+12.5%", icon: Users, color: "text-blue-600", bg: "bg-blue-50" },
              { label: "Medical Camps", value: "284", trend: "+8.2%", icon: Calendar, color: "text-ehef-green", bg: "bg-ehef-green/5" },
              { label: "Lives Impacted", value: "1.2M", trend: "+15.0%", icon: Heart, color: "text-red-500", bg: "bg-red-50" },
              { label: "Operational Reach", value: "45+", trend: "Districts", icon: Map, color: "text-purple-600", bg: "bg-purple-50" },
            ].map((kpi, idx) => (
              <div key={idx} className="card-premium flex flex-col items-start text-left group">
                <div className="flex justify-between items-start w-full mb-8">
                  <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center transition-transform group-hover:rotate-6", kpi.bg)}>
                    <kpi.icon className={cn("w-7 h-7", kpi.color)} />
                  </div>
                  <div className="flex items-center gap-1 text-[10px] font-black text-ehef-green bg-ehef-green/10 px-2 py-1 rounded-full uppercase tracking-widest">
                    <ArrowUpRight size={10} />
                    {kpi.trend}
                  </div>
                </div>
                <h4 className="text-4xl font-heading font-black text-ehef-navy mb-2 tracking-tighter">{kpi.value}</h4>
                <p className="text-[10px] text-muted-foreground uppercase tracking-[0.2em] font-black">{kpi.label}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mb-16">
             {/* Outreach Map Placeholder */}
             <div className="lg:col-span-2 card-premium noise-bg">
                <div className="flex justify-between items-center mb-10">
                  <div>
                    <h3 className="text-2xl font-heading font-black text-ehef-navy mb-1 uppercase tracking-tighter">Geographical Footprint</h3>
                    <p className="text-xs text-muted-foreground font-medium uppercase tracking-widest">Expansion Strategy 2026</p>
                  </div>
                  <Badge variant="outline" className="border-ehef-green/20 text-ehef-green text-[10px] font-black uppercase tracking-widest px-4 py-1.5">Live Operational Status</Badge>
                </div>
                <div className="aspect-[16/9] bg-ehef-bg rounded-[2rem] flex items-center justify-center relative overflow-hidden border border-ehef-navy/5 shadow-inner">
                   <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')] opacity-30" />
                   <Map className="w-32 h-32 text-ehef-navy/5" />
                   
                   {/* Decorative Data Pings */}
                   {[
                     { top: "30%", left: "40%", color: "bg-ehef-green", label: "Karachi HUB" },
                     { top: "60%", left: "70%", color: "bg-ehef-blue", label: "Lahore OPS" },
                     { top: "20%", left: "80%", color: "bg-red-500", label: "Peshawar Camp" },
                   ].map((ping, i) => (
                     <div key={i} className="absolute" style={{ top: ping.top, left: ping.left }}>
                        <div className={cn("w-4 h-4 rounded-full animate-ping opacity-50", ping.color)} />
                        <div className={cn("w-4 h-4 rounded-full relative z-10 shadow-lg", ping.color)} />
                        <div className="absolute top-6 left-1/2 -translate-x-1/2 glass px-3 py-1.5 rounded-lg whitespace-nowrap">
                           <p className="text-[8px] font-black text-ehef-navy uppercase tracking-widest leading-none">{ping.label}</p>
                        </div>
                     </div>
                   ))}
                </div>
             </div>

             {/* Service Distribution */}
             <div className="bg-ehef-navy text-white p-12 rounded-[3rem] shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-3xl" />
                <h3 className="text-2xl font-heading font-black mb-10 uppercase tracking-tighter">Service Utilization</h3>
                <div className="space-y-10">
                   {[
                     { label: "General Medicine", value: 65, color: "bg-ehef-green" },
                     { label: "Maternal Wellness", value: 15, color: "bg-pink-500" },
                     { label: "Pediatric Care", value: 12, color: "bg-blue-400" },
                     { label: "Diagnostic Labs", value: 8, color: "bg-purple-400" },
                   ].map((item, idx) => (
                     <div key={idx} className="space-y-3">
                        <div className="flex justify-between text-[10px] font-black uppercase tracking-[0.2em]">
                           <span className="text-white/40">{item.label}</span>
                           <span className="text-ehef-green">{item.value}%</span>
                        </div>
                        <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                           <motion.div 
                             initial={{ width: 0 }}
                             whileInView={{ width: `${item.value}%` }}
                             transition={{ duration: 1, delay: idx * 0.1 }}
                             className={cn("h-full rounded-full", item.color)} 
                           />
                        </div>
                     </div>
                   ))}
                </div>
                
                <div className="mt-16 pt-10 border-t border-white/5">
                   <p className="text-[10px] font-black text-white/40 uppercase tracking-[0.3em] mb-4">Total Capacity</p>
                   <div className="flex items-end gap-2">
                      <span className="text-5xl font-heading font-black tracking-tighter">12,500</span>
                      <span className="text-ehef-green font-bold text-sm mb-2">Patients / Month</span>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
}
