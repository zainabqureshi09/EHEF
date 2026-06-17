"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowRight, Play, Heart, Users, Activity, GraduationCap } from "lucide-react"

const floatingItems = [
  { icon: Heart, label: "Compassion", color: "text-red-500", pos: "top-20 left-10" },
  { icon: Users, label: "Community", color: "text-blue-500", pos: "bottom-40 left-20" },
  { icon: Activity, label: "Health", color: "text-ehef-green", pos: "top-40 right-10" },
  { icon: GraduationCap, label: "Education", color: "text-purple-500", pos: "bottom-20 right-20" },
]

export function Hero() {
  return (
    <section className="relative min-h-[95vh] flex items-center pt-24 overflow-hidden bg-ehef-navy">
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-40 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ehef-navy/80 via-ehef-navy/60 to-ehef-navy" />
        
        {/* Animated Orbs */}
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 -left-20 w-96 h-96 bg-ehef-green/30 rounded-full blur-[120px]" 
        />
        <motion.div 
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-1/4 -right-20 w-[500px] h-[500px] bg-ehef-blue/20 rounded-full blur-[150px]" 
        />
      </div>

      {/* Floating Indicators (Premium Touch) */}
      <div className="absolute inset-0 z-10 pointer-events-none hidden lg:block">
        {floatingItems.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ 
              opacity: 1, 
              y: [0, -20, 0],
              rotate: [0, 5, -5, 0]
            }}
            transition={{ 
              opacity: { delay: 1 + idx * 0.2, duration: 1 },
              y: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: idx * 0.5 },
              rotate: { duration: 6, repeat: Infinity, ease: "easeInOut" }
            }}
            className={`absolute ${item.pos} glass-dark px-6 py-4 rounded-2xl flex items-center gap-4 shadow-2xl`}
          >
            <div className={`w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center ${item.color}`}>
              <item.icon size={20} />
            </div>
            <span className="text-white font-bold text-sm tracking-wide uppercase">{item.label}</span>
          </motion.div>
        ))}
      </div>

      <div className="container-custom relative z-20">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-flex items-center gap-2 bg-ehef-green/20 text-ehef-green px-6 py-3 rounded-full text-xs font-black uppercase tracking-[0.2em] mb-10 backdrop-blur-xl border border-ehef-green/30 shadow-lg shadow-ehef-green/10">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-ehef-green opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-ehef-green"></span>
              </span>
              Leading Social Change
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-6xl md:text-8xl font-heading font-black text-white leading-[0.95] tracking-tighter mb-10"
          >
            Empowering the <span className="text-gradient-green">Underserved</span>, Transforming the Future.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl text-white/70 leading-relaxed mb-14 max-w-3xl mx-auto font-medium"
          >
            EHEF is a premium foundation dedicated to providing world-class healthcare and quality education to communities across Pakistan.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-8"
          >
            <Button size="lg" className="bg-ehef-green hover:bg-ehef-green-light text-white rounded-full px-12 py-8 text-xl font-bold shadow-2xl shadow-ehef-green/20 transition-all hover:-translate-y-1 active:scale-95 group">
              Start Your Impact
              <ArrowRight className="ml-3 w-6 h-6 group-hover:translate-x-2 transition-transform" />
            </Button>
            
            <button className="flex items-center gap-6 text-white/80 hover:text-white transition-all group">
              <div className="w-16 h-16 rounded-full glass flex items-center justify-center group-hover:bg-white group-hover:text-ehef-navy transition-all duration-500 shadow-xl">
                <Play size={24} className="fill-current ml-1" />
              </div>
              <div className="text-left">
                <p className="text-[10px] font-black uppercase tracking-widest text-ehef-green mb-0.5">Watch Video</p>
                <p className="font-bold text-lg">Our Mission Story</p>
              </div>
            </button>
          </motion.div>
        </div>
      </div>

      {/* Luxury Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-30"
      >
        <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white">Scroll</span>
        <div className="w-[1px] h-16 bg-gradient-to-b from-white to-transparent" />
      </motion.div>
    </section>
  )
}
