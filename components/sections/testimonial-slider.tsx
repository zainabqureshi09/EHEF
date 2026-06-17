"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Quote, ChevronLeft, ChevronRight, Star } from "lucide-react"
import { cn } from "@/lib/utils"

const testimonials = [
  {
    quote: "EHEF's medical camp saved my daughter's life. We had no access to a pediatrician in our village, but their specialists diagnosed her just in time.",
    author: "Fatima Bibi",
    role: "Mother of 3, Rural Sindh",
    image: "https://images.unsplash.com/photo-1488421775737-3670b290931c?q=80&w=150&h=150&auto=format&fit=crop",
    rating: 5,
  },
  {
    quote: "The digital literacy program gave me the skills to start my own freelance business. I am now the primary breadwinner for my family.",
    author: "Ahmed Khan",
    role: "Scholarship Recipient, Peshawar",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=150&h=150&auto=format&fit=crop",
    rating: 5,
  },
  {
    quote: "As a CSR partner, we've seen first-hand the transparency and dedication of EHEF. They are true leaders in social impact.",
    author: "Sarah Jenkins",
    role: "Global CSR Director, TechCorp",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=150&h=150&auto=format&fit=crop",
    rating: 5,
  },
]

export function TestimonialSlider() {
  const [current, setCurrent] = useState(0)

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length)
  const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length)

  useEffect(() => {
    const timer = setInterval(next, 8000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section className="section-padding bg-white overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5" />
      
      <div className="container-custom relative z-10">
        <div className="text-center mb-20">
          <span className="text-ehef-green font-black uppercase tracking-[0.4em] text-[10px] mb-4 block">Voice of the Community</span>
          <h2 className="text-4xl md:text-6xl font-heading font-black text-ehef-navy tracking-tighter">Impact Stories from the Grassroots.</h2>
        </div>

        <div className="relative max-w-6xl mx-auto">
          {/* Glass Card Container */}
          <div className="bg-ehef-navy rounded-[4rem] p-12 md:p-24 shadow-[0_50px_100px_-20px_rgba(35,55,77,0.3)] overflow-hidden relative">
            {/* Abstract background shapes */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-ehef-green/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-ehef-blue/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

            <div className="absolute top-12 left-12 text-ehef-green/20">
              <Quote size={120} className="fill-current" />
            </div>
            
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="relative z-10 text-center"
              >
                <div className="flex justify-center gap-1 mb-10">
                  {[...Array(testimonials[current].rating)].map((_, i) => (
                    <Star key={i} size={16} className="fill-ehef-green text-ehef-green" />
                  ))}
                </div>

                <p className="text-2xl md:text-5xl font-heading font-medium text-white italic leading-tight mb-16 tracking-tight">
                  &quot;{testimonials[current].quote}&quot;
                </p>
                
                <div className="flex flex-col items-center">
                  <div className="relative mb-6">
                    <div className="absolute inset-0 bg-ehef-green rounded-full blur-md opacity-30 animate-pulse" />
                    <img 
                      src={testimonials[current].image} 
                      alt={testimonials[current].author} 
                      className="w-24 h-24 rounded-full border-4 border-ehef-green shadow-2xl object-cover relative z-10"
                    />
                  </div>
                  <h4 className="text-2xl font-bold text-white mb-1">{testimonials[current].author}</h4>
                  <p className="text-ehef-green font-black uppercase tracking-widest text-[10px]">{testimonials[current].role}</p>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Premium Navigation Controls */}
            <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex items-center gap-10 z-20">
              <button 
                onClick={prev}
                className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all duration-500 group"
              >
                <ChevronLeft className="w-8 h-8 group-hover:-translate-x-1 transition-transform" />
              </button>
              
              <div className="flex gap-3">
                {testimonials.map((_, i) => (
                  <button 
                    key={i} 
                    onClick={() => setCurrent(i)}
                    className={cn(
                      "w-2 h-2 rounded-full transition-all duration-500",
                      i === current ? "w-10 bg-ehef-green" : "bg-white/20 hover:bg-white/40"
                    )}
                  />
                ))}
              </div>

              <button 
                onClick={next}
                className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all duration-500 group"
              >
                <ChevronRight className="w-8 h-8 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
