"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, ChevronDown, Heart, Globe, Search, User } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

const navItems = [
  {
    title: "About",
    href: "/about",
    children: [
      { title: "Our Story", href: "/about", description: "The journey of EHEF from inception to impact." },
      { title: "Founder's Message", href: "/founder-message", description: "A vision for a healthier, educated Pakistan." },
      { title: "Leadership & Governance", href: "/leadership", description: "The team driving our mission forward." },
      { title: "Mission & Values", href: "/mission-vision", description: "The core principles that guide us." },
    ],
  },
  {
    title: "Healthcare",
    href: "/healthcare",
    children: [
      { title: "Overview", href: "/healthcare", description: "Our comprehensive healthcare model." },
      { title: "Medical Camps", href: "/healthcare/medical-camps", description: "Free healthcare at the grassroots level." },
      { title: "Women & Child Health", href: "/healthcare/women-child", description: "Specialized care for the most vulnerable." },
      { title: "Impact Dashboard", href: "/healthcare/impact", description: "Real-time statistics of our medical outreach." },
      { title: "Success Stories", href: "/healthcare/stories", description: "Lives transformed through medical intervention." },
    ],
  },
  {
    title: "Education",
    href: "/education",
    children: [
      { title: "Overview", href: "/education", description: "Our philosophy on transformative education." },
      { title: "Scholarships", href: "/education/scholarships", description: "Empowering bright minds with opportunities." },
      { title: "Digital Literacy", href: "/education/digital-literacy", description: "Preparing the youth for a tech-driven future." },
      { title: "Skills Development", href: "/education/skills", description: "Vocational training for sustainable livelihoods." },
      { title: "Education Impact", href: "/education/impact", description: "Measuring our educational footprint." },
    ],
  },
  {
    title: "Partner",
    href: "/partnerships",
    children: [
      { title: "Corporate CSR", href: "/csr", description: "Aligning business goals with social impact." },
      { title: "Volunteer Network", href: "/volunteer", description: "Join our global family of change-makers." },
      { title: "Our Partners", href: "/partners", description: "Organizations we collaborate with." },
      { title: "Sustainability", href: "/sustainability", description: "Our roadmap for long-term growth." },
    ],
  },
]

export function Navbar() {
  const [isScrolled, setIsScrolled] = React.useState(false)
  const pathname = usePathname()

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-500 ease-in-out",
        isScrolled
          ? "bg-white/80 backdrop-blur-xl shadow-2xl shadow-ehef-navy/5 py-4 border-b border-ehef-navy/5"
          : "bg-transparent py-8"
      )}
    >
      <div className="container-custom flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-12 h-12 bg-gradient-to-br from-ehef-green to-ehef-green-light rounded-2xl flex items-center justify-center shadow-2xl group-hover:rotate-[15deg] transition-all duration-500 group-hover:scale-110">
            <span className="text-white font-black text-2xl tracking-tighter">E</span>
          </div>
          <div className="flex flex-col">
            <span className={cn(
              "font-heading font-black text-2xl leading-none tracking-tighter transition-all duration-500",
              isScrolled ? "text-ehef-navy" : "text-white"
            )}>
              EHEF
            </span>
            <span className={cn(
              "text-[10px] font-black tracking-[0.4em] uppercase transition-all duration-500 mt-0.5",
              isScrolled ? "text-ehef-green" : "text-ehef-green-light"
            )}>
              Foundation
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-12">
          <NavigationMenu>
            <NavigationMenuList className="gap-2">
              {navItems.map((item) => (
                <NavigationMenuItem key={item.title}>
                  <NavigationMenuTrigger className={cn(
                    "bg-transparent hover:bg-white/10 focus:bg-white/10 data-[active]:bg-white/10 data-[state=open]:bg-white/10 transition-all duration-300 font-bold uppercase tracking-widest text-[11px]",
                    isScrolled ? "text-ehef-navy hover:bg-ehef-navy/5" : "text-white/80 hover:text-white"
                  )}>
                    {item.title}
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                      {item.children.map((child) => (
                        <ListItem
                          key={child.title}
                          title={child.title}
                          href={child.href}
                        >
                          {child.description}
                        </ListItem>
                      ))}
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>

          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className={cn(
              isScrolled ? "text-ehef-navy" : "text-white"
            )}>
              <Search className="w-5 h-5" />
            </Button>
            <Button variant="default" className="bg-ehef-green hover:bg-ehef-green/90 text-white rounded-full px-6 shadow-md hover:shadow-lg transition-all">
              Donate Now
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="lg:hidden flex items-center gap-4">
           <Button variant="default" size="sm" className="bg-ehef-green hover:bg-ehef-green/90 text-white rounded-full text-xs">
              Donate
            </Button>
          <Sheet>
            <SheetTrigger render={(
              <Button variant="ghost" size="icon" className={cn(
                isScrolled ? "text-ehef-navy" : "text-white"
              )}>
                <Menu className="w-6 h-6" />
              </Button>
            )} />
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <SheetHeader>
                <SheetTitle className="text-left">EHEF Menu</SheetTitle>
              </SheetHeader>
              <div className="mt-8 flex flex-col gap-6">
                {navItems.map((item) => (
                  <div key={item.title} className="flex flex-col gap-3">
                    <h3 className="font-heading font-bold text-ehef-navy uppercase text-xs tracking-wider">
                      {item.title}
                    </h3>
                    <div className="flex flex-col gap-2 pl-2">
                      {item.children.map((child) => (
                        <Link
                          key={child.title}
                          href={child.href}
                          className="text-sm text-muted-foreground hover:text-ehef-green transition-colors"
                        >
                          {child.title}
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
                <div className="pt-6 border-t flex flex-col gap-4">
                  <Button className="w-full bg-ehef-navy text-white rounded-xl">
                    Partner With Us
                  </Button>
                  <Button className="w-full bg-ehef-green text-white rounded-xl">
                    Donate Now
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}

const ListItem = React.forwardRef<
  React.ElementRef<"a">,
  React.ComponentPropsWithoutRef<"a">
>(({ className, title, children, ...props }, ref) => {
  return (
    <li>
      <NavigationMenuLink render={(
        <a
          ref={ref}
          className={cn(
            "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
            className
          )}
          {...props}
        >
          <div className="text-sm font-bold leading-none text-ehef-navy">{title}</div>
          <p className="line-clamp-2 text-xs leading-snug text-muted-foreground mt-1">
            {children}
          </p>
        </a>
      )} />
    </li>
  )
})
ListItem.displayName = "ListItem"
