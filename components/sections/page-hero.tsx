"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface PageHeroProps {
  title: string
  subtitle?: string
  image?: string
  overlayOpacity?: string
  height?: "sm" | "md" | "lg"
  className?: string
}

export function PageHero({
  title,
  subtitle,
  image = "https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?q=80&w=2070&auto=format&fit=crop",
  overlayOpacity = "bg-ehef-navy/80",
  height = "md",
  className,
}: PageHeroProps) {
  const heightClasses = {
    sm: "min-h-[50vh]",
    md: "min-h-[70vh]",
    lg: "min-h-[90vh]",
  }

  return (
    <section className={cn("relative flex items-center pt-32 overflow-hidden", heightClasses[height], className)}>
      {/* Background Image with Parallax-like effect */}
      <motion.div 
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute inset-0 z-0"
      >
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url('${image}')` }}
        />
        <div className={cn("absolute inset-0 bg-gradient-to-r from-ehef-navy via-ehef-navy/60 to-transparent", overlayOpacity)} />
      </motion.div>

      <div className="container-custom relative z-10 text-white">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
             <span className="text-ehef-green font-black uppercase tracking-[0.4em] text-[10px] mb-6 block">EHEF / Official Platform</span>
             <h1 className="text-5xl md:text-8xl font-heading font-black mb-8 leading-[0.9] tracking-tighter">
               {title}
             </h1>
          </motion.div>
          
          {subtitle && (
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-xl md:text-2xl text-white/70 leading-relaxed max-w-2xl font-medium"
            >
              {subtitle}
            </motion.p>
          )}
        </div>
      </div>
      
      {/* Premium Decorative Line */}
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent z-10" />
      
      {/* Floating Scroll Prompt */}
      <motion.div 
        animate={{ y: [0, 5, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 right-12 hidden lg:flex items-center gap-4 rotate-90 origin-right opacity-40"
      >
        <span className="text-[10px] font-black uppercase tracking-[0.4em] text-white whitespace-nowrap">Explore Content</span>
        <div className="w-12 h-[1px] bg-white" />
      </motion.div>
    </section>
  )
}
