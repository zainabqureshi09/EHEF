import { PageHero } from "@/components/sections/page-hero";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Phone, Mail, Clock, Send, MessageSquare } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="flex flex-col w-full">
      <PageHero 
        title="Get in Touch" 
        subtitle="Have questions? Want to collaborate? Our team is here to help you make an impact."
        image="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?q=80&w=2074&auto=format&fit=crop"
        height="sm"
      />

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div>
              <div className="mb-10">
                <h2 className="text-3xl font-heading font-bold text-ehef-navy mb-4">Send us a Message</h2>
                <p className="text-muted-foreground">Fill out the form below and we&apos;ll get back to you within 24 hours.</p>
              </div>

              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-ehef-navy">Full Name</label>
                    <Input placeholder="John Doe" className="bg-ehef-bg border-none focus-visible:ring-ehef-green h-12" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-ehef-navy">Email Address</label>
                    <Input placeholder="john@example.com" className="bg-ehef-bg border-none focus-visible:ring-ehef-green h-12" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-ehef-navy">Subject</label>
                  <Input placeholder="How can we help?" className="bg-ehef-bg border-none focus-visible:ring-ehef-green h-12" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-ehef-navy">Message</label>
                  <Textarea placeholder="Tell us more..." className="bg-ehef-bg border-none focus-visible:ring-ehef-green min-h-[150px] pt-4" />
                </div>
                <Button className="w-full bg-ehef-navy text-white h-14 rounded-xl font-bold shadow-lg hover:bg-ehef-navy/90 transition-all group">
                  Send Message
                  <Send className="ml-2 w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </Button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-12">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="p-8 bg-ehef-bg rounded-3xl">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-ehef-green mb-6 shadow-sm">
                    <Phone className="w-6 h-6" />
                  </div>
                  <h4 className="font-bold text-ehef-navy mb-2">Phone</h4>
                  <p className="text-sm text-muted-foreground">+92 21 3456 7890</p>
                  <p className="text-sm text-muted-foreground">+92 300 123 4567</p>
                </div>
                <div className="p-8 bg-ehef-bg rounded-3xl">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-ehef-blue mb-6 shadow-sm">
                    <Mail className="w-6 h-6" />
                  </div>
                  <h4 className="font-bold text-ehef-navy mb-2">Email</h4>
                  <p className="text-sm text-muted-foreground">impact@ehef.org</p>
                  <p className="text-sm text-muted-foreground">info@ehef.org</p>
                </div>
                <div className="p-8 bg-ehef-bg rounded-3xl">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-purple-500 mb-6 shadow-sm">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <h4 className="font-bold text-ehef-navy mb-2">Head Office</h4>
                  <p className="text-sm text-muted-foreground">EHEF House, Phase 6, DHA, Karachi, Pakistan.</p>
                </div>
                <div className="p-8 bg-ehef-bg rounded-3xl">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-orange-500 mb-6 shadow-sm">
                    <Clock className="w-6 h-6" />
                  </div>
                  <h4 className="font-bold text-ehef-navy mb-2">Working Hours</h4>
                  <p className="text-sm text-muted-foreground">Mon - Fri: 9am - 5pm</p>
                  <p className="text-sm text-muted-foreground">Sat: 10am - 2pm</p>
                </div>
              </div>

              {/* FAQ Preview */}
              <div className="p-10 bg-ehef-navy text-white rounded-[2rem] shadow-xl relative overflow-hidden">
                <div className="absolute -right-10 -bottom-10 opacity-10">
                  <MessageSquare size={200} />
                </div>
                <h3 className="text-2xl font-bold mb-4 relative z-10">Have a specific question?</h3>
                <p className="text-white/70 mb-8 relative z-10">Check our frequently asked questions for quick answers about donations, volunteering, and programs.</p>
                <Button variant="outline" className="border-white/20 text-white hover:bg-white/10 relative z-10">
                  Browse FAQs
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
