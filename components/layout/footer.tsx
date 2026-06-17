import Link from "next/link"
import { Mail, Phone, MapPin, Heart, ArrowRight, MessageCircle, Send, Camera, Globe } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

// Generic fallbacks for brand icons
const Facebook = MessageCircle
const Twitter = Send
const Instagram = Camera
const Linkedin = Globe

export function Footer() {
  return (
    <footer className="bg-ehef-navy text-white pt-32 pb-12 overflow-hidden relative">
      {/* Decorative Background */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-ehef-green/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-ehef-blue/5 rounded-full blur-[120px] translate-y-1/2 -translate-x-1/2" />

      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-16 mb-24">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-10">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-12 h-12 bg-gradient-to-br from-ehef-green to-ehef-green-light rounded-2xl flex items-center justify-center shadow-2xl transition-transform group-hover:rotate-12">
                <span className="text-white font-black text-2xl">E</span>
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-black text-2xl leading-none text-white tracking-tighter">EHEF</span>
                <span className="text-[10px] font-black tracking-[0.4em] uppercase text-ehef-green-light mt-1">Foundation</span>
              </div>
            </Link>
            <p className="text-white/50 text-lg leading-relaxed max-w-sm font-medium italic">
              "Building a resilient future through the relentless pursuit of medical excellence and educational empowerment."
            </p>
            <div className="flex items-center gap-6">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, idx) => (
                <Link key={idx} href="#" className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center hover:bg-ehef-green hover:scale-110 transition-all duration-500 border border-white/10">
                  <Icon className="w-5 h-5 text-white" />
                </Link>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-black uppercase tracking-[0.3em] text-ehef-green-light mb-10">Programs</h3>
            <ul className="space-y-6">
              {["Medical Camps", "Women's Health", "Digital Literacy", "Scholarships", "Vocational"].map((link) => (
                <li key={link}>
                  <Link href="#" className="text-white/60 hover:text-white text-sm font-bold flex items-center gap-3 transition-all group">
                    <div className="w-1.5 h-[1px] bg-white/20 group-hover:w-4 group-hover:bg-ehef-green transition-all" />
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-black uppercase tracking-[0.3em] text-ehef-green-light mb-10">Engagement</h3>
            <ul className="space-y-6">
              {["Donate Now", "CSR Partners", "Volunteer", "Zakat Fund", "Transparency"].map((link) => (
                <li key={link}>
                  <Link href="#" className="text-white/60 hover:text-white text-sm font-bold flex items-center gap-3 transition-all group">
                    <div className="w-1.5 h-[1px] bg-white/20 group-hover:w-4 group-hover:bg-ehef-green transition-all" />
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-4 space-y-10">
            <h3 className="text-xs font-black uppercase tracking-[0.3em] text-ehef-green-light mb-10">Global Updates</h3>
            <div className="space-y-6 bg-white/5 p-8 rounded-[2rem] border border-white/10 backdrop-blur-sm">
              <p className="text-white/60 text-sm font-medium leading-relaxed">
                Join our executive mailing list for strategic impact reports and policy briefs.
              </p>
              <div className="flex gap-2">
                <Input
                  placeholder="Official Email"
                  className="bg-white/5 border-white/10 text-white placeholder:text-white/20 focus-visible:ring-ehef-green h-12 rounded-xl"
                />
                <Button className="bg-ehef-green hover:bg-ehef-green-light text-white h-12 px-6 rounded-xl font-black uppercase tracking-widest text-[10px]">
                  Join
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Office Info Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-12 border-t border-white/5 mb-12">
            <div className="flex items-center gap-4 group">
               <div className="w-10 h-10 rounded-xl bg-ehef-green/10 flex items-center justify-center text-ehef-green group-hover:bg-ehef-green group-hover:text-white transition-all duration-500">
                  <MapPin size={18} />
               </div>
               <span className="text-white/60 text-xs font-bold leading-tight">EHEF House, Phase 6, DHA,<br/>Karachi, Pakistan.</span>
            </div>
            <div className="flex items-center gap-4 group">
               <div className="w-10 h-10 rounded-xl bg-ehef-blue/10 flex items-center justify-center text-ehef-blue group-hover:bg-ehef-blue group-hover:text-white transition-all duration-500">
                  <Phone size={18} />
               </div>
               <span className="text-white/60 text-xs font-bold leading-tight">+92 21 3456 7890<br/>+92 300 123 4567</span>
            </div>
            <div className="flex items-center gap-4 group">
               <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-500 group-hover:bg-purple-500 group-hover:text-white transition-all duration-500">
                  <Mail size={18} />
               </div>
               <span className="text-white/60 text-xs font-bold leading-tight">impact@ehef.org<br/>partners@ehef.org</span>
            </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-white/30 text-[10px] font-black uppercase tracking-[0.3em]">
            © {new Date().getFullYear()} Ezaan Health & Education Foundation / Registered NGO
          </p>
          <div className="flex items-center gap-10 text-[10px] font-black uppercase tracking-[0.2em] text-white/30">
            <Link href="#" className="hover:text-ehef-green transition-colors">Privacy</Link>
            <Link href="#" className="hover:text-ehef-green transition-colors">Audit</Link>
            <Link href="#" className="hover:text-ehef-green transition-colors">Governance</Link>
          </div>
          <div className="flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.2em] text-white/20">
            <span>Built for Impact</span>
            <div className="w-1 h-1 rounded-full bg-red-500" />
            <span>2026 Version</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
