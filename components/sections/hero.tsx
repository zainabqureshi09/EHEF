"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowRight, Heart, Sparkles, Activity } from "lucide-react"
import Link from "next/link"

const stats = [
  { label: "Clinical Consultations", value: "150k+", icon: Activity, color: "text-ehef-green" },
  { label: "Mental Health Reach", value: "85k+", icon: Heart, color: "text-ehef-blue" },
  { label: "Educational Impact", value: "50k+", icon: Sparkles, color: "text-ehef-navy" },
]

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-32 pb-20 overflow-hidden bg-white noise-overlay">
      {/* Background Gradients */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-ehef-green/5 rounded-full blur-[120px]" />
        <div className="absolute top-[20%] -right-[5%] w-[30%] h-[30%] bg-ehef-blue/5 rounded-full blur-[100px]" />
      </div>

      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Content Column */}
          <div className="lg:col-span-7 space-y-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-3 bg-ehef-navy/5 px-4 py-2 rounded-full border border-ehef-navy/10"
            >
              <img src="/logo.png" className="w-5 h-5 object-contain" alt="EHEF" />
              <span className="text-[11px] font-black uppercase tracking-[0.2em] text-ehef-navy">Structured For Global Impact</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-6xl md:text-8xl font-heading font-black text-ehef-navy leading-[0.9] tracking-tighter"
            >
              Precision <br/>
              <span className="gradient-text">Humanitarian</span> <br/>
              Wellness.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl md:text-2xl text-ehef-text/70 leading-relaxed max-w-2xl font-medium text-balance"
            >
              Pioneering a data-driven approach to healthcare and psychological well-being, empowering underserved communities through clinical excellence.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center gap-6"
            >
              <Link href="/donate" className="w-full sm:w-auto">
                <Button size="lg" className="w-full sm:w-auto bg-ehef-green hover:bg-ehef-navy text-white rounded-full px-10 py-8 text-lg font-bold shadow-2xl shadow-ehef-green/20 transition-all">
                  Support Our Mission
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link href="/volunteer" className="w-full sm:w-auto">
                <Button variant="outline" size="lg" className="w-full sm:w-auto border-2 border-ehef-navy/5 bg-white text-ehef-navy hover:bg-ehef-navy hover:text-white rounded-full px-10 py-8 text-lg font-bold transition-all">
                  Join Our Team
                </Button>
              </Link>
            </motion.div>
          </div>

          {/* Visual Column */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="relative rounded-[3rem] overflow-hidden aspect-[4/5] shadow-2xl shadow-ehef-navy/10"
            >
              <img 
                src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=2070&auto=format&fit=crop" 
                alt="Impact Image" 
                className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ehef-navy/60 via-transparent to-transparent" />
              
              {/* Floating Stat Card inside Image */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-8 left-8 right-8 glass-nav p-6 rounded-3xl backdrop-blur-xl border border-white/10"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-ehef-blue/20 flex items-center justify-center text-ehef-blue">
                    <Heart className="w-6 h-6 fill-current" />
                  </div>
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-ehef-navy/50">Wellness Impact</p>
                    <p className="text-ehef-navy font-bold text-lg">85k+ Counseling Sessions</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Orbiting Elements */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -top-10 -right-10 w-32 h-32 border-2 border-dashed border-ehef-navy/10 rounded-full flex items-center justify-center"
            >
               <div className="w-4 h-4 bg-ehef-blue rounded-full animate-pulse" />
            </motion.div>
          </div>
        </div>

        {/* Impact Stats Grid (Floating Style) */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24"
        >
          {stats.map((stat, idx) => (
            <div key={idx} className="luxury-card group">
              <div className={`w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500`}>
                <stat.icon className={`w-7 h-7 ${stat.color}`} />
              </div>
              <h3 className="text-4xl font-heading font-black text-ehef-navy mb-1 tracking-tighter">{stat.value}</h3>
              <p className="text-xs font-black uppercase tracking-[0.2em] text-ehef-text/40">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
