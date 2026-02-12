import { Link as ScrollLink } from "react-scroll";
import { motion } from "framer-motion";
import { ArrowRight, Monitor, Search, Share2, Video, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ServiceCard } from "@/components/ServiceCard";
import { ContactForm } from "@/components/ContactForm";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background font-sans overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-border/40">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-white font-bold text-xl">A</span>
            </div>
            <span className="text-xl font-bold tracking-tight text-foreground">AI-BusinessFlow</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            {["Services", "Process", "Contact"].map((item) => (
              <ScrollLink
                key={item}
                to={item.toLowerCase()}
                smooth={true}
                duration={500}
                className="text-sm font-medium text-muted-foreground hover:text-primary cursor-pointer transition-colors"
              >
                {item}
              </ScrollLink>
            ))}
            <ScrollLink to="contact" smooth={true} duration={500}>
              <Button size="sm" className="rounded-full px-6 font-semibold">
                Get Started
              </Button>
            </ScrollLink>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        {/* Abstract Background Shapes */}
        <div className="absolute top-0 right-0 -z-10 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl translate-x-1/2 -translate-y-1/4" />
        <div className="absolute bottom-0 left-0 -z-10 w-[600px] h-[600px] bg-secondary/10 rounded-full blur-3xl -translate-x-1/2 translate-y-1/4" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/50 text-accent-foreground text-sm font-semibold mb-8 border border-accent">
                <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
                Elevate Your Digital Presence
              </div>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-foreground mb-6 leading-[1.1]">
                Scale Your Business with <br />
                <span className="text-gradient">Data-Driven Marketing</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
                We craft high-converting websites, powerful SEO strategies, and engaging content that turns visitors into loyal customers.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <ScrollLink to="contact" smooth={true} duration={500}>
                  <Button size="lg" className="h-14 px-8 text-lg rounded-full shadow-xl shadow-primary/20 hover:shadow-2xl hover:shadow-primary/30 transition-all hover:-translate-y-1">
                    Book a Free Consultation
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </ScrollLink>
                <ScrollLink to="services" smooth={true} duration={500}>
                  <Button variant="outline" size="lg" className="h-14 px-8 text-lg rounded-full border-2 hover:bg-muted/50">
                    Explore Services
                  </Button>
                </ScrollLink>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-white relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Comprehensive Digital Solutions</h2>
            <p className="text-lg text-muted-foreground">
              Everything you need to grow your online presence, all under one roof.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <ServiceCard 
              title="Website Design" 
              description="Stunning, responsive websites optimized for conversions and built for speed."
              icon={Monitor}
              delay={0.1}
              colorClass="from-blue-500 to-indigo-500"
            />
            <ServiceCard 
              title="SEO Packages" 
              description="Rank higher on Google with our proven data-driven SEO strategies."
              icon={Search}
              delay={0.2}
              colorClass="from-green-500 to-emerald-500"
            />
            <ServiceCard 
              title="Social Media" 
              description="Engage your audience with curated content and strategic community management."
              icon={Share2}
              delay={0.3}
              colorClass="from-purple-500 to-pink-500"
            />
            <ServiceCard 
              title="Short Video" 
              description="Viral-ready short-form content for TikTok, Reels, and YouTube Shorts."
              icon={Video}
              delay={0.4}
              colorClass="from-orange-500 to-red-500"
            />
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section id="process" className="py-24 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-6">Our Proven Process for Success</h2>
              <p className="text-lg text-muted-foreground mb-8">
                We don't just guess; we follow a strategic roadmap tailored to your specific business goals.
              </p>
              
              <div className="space-y-6">
                {[
                  { title: "Discovery & Strategy", desc: "We analyze your market and define clear KPIs." },
                  { title: "Execution & Creation", desc: "Our experts build your assets and launch campaigns." },
                  { title: "Optimization & Scale", desc: "We monitor performance and refine for maximum ROI." }
                ].map((step, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center mt-1">
                      <CheckCircle2 className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1">{step.title}</h4>
                      <p className="text-muted-foreground">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-square rounded-3xl bg-gradient-to-br from-gray-100 to-gray-200 shadow-inner overflow-hidden relative">
                {/* Abstract visual representation instead of stock image */}
                <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.5)_25%,rgba(255,255,255,0.5)_50%,transparent_50%,transparent_75%,rgba(255,255,255,0.5)_75%,rgba(255,255,255,0.5)_100%)] bg-[length:24px_24px] opacity-20" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-2/3 h-2/3 bg-white rounded-2xl shadow-2xl flex flex-col items-center justify-center p-8 text-center rotate-3 hover:rotate-0 transition-transform duration-500">
                    <div className="text-5xl font-bold text-primary mb-2">300%</div>
                    <div className="text-muted-foreground font-medium">Average ROI Increase</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 relative bg-primary/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
            <div>
              <h2 className="text-4xl font-bold mb-6">Ready to Grow?</h2>
              <p className="text-lg text-muted-foreground mb-8">
                Let's discuss how we can help your business thrive in the digital landscape. Fill out the form, and our team will be in touch shortly.
              </p>
              
              <div className="space-y-8 mt-12">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-border/50">
                  <h4 className="font-bold text-lg mb-2">Direct Contact</h4>
                  <p className="text-muted-foreground mb-1">info@ai-businessflow.com</p>
                  <p className="text-muted-foreground">+44 07872 535 507</p>
                </div>
                
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-border/50">
                  <h4 className="font-bold text-lg mb-2">Office Hours</h4>
                  <p className="text-muted-foreground">Monday - Friday</p>
                  <p className="text-muted-foreground">9:00 AM - 6:00 PM</p>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-12 border-t border-white/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-white font-bold text-xl">A</span>
              </div>
              <span className="text-xl font-bold tracking-tight text-white">AI-BusinessFlow</span>
            </div>
            
            <div className="text-sm text-gray-400">
              © {new Date().getFullYear()} AI-BusinessFlow Agency. All rights reserved.
            </div>
            
            <div className="flex gap-6">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Twitter</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">LinkedIn</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Instagram</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
