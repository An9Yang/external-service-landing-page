/**
 * Step1 Hero Section - Refined Design
 * Clean, high-impact introduction with refined typography and subtle mesh gradients.
 */
import { motion } from "framer-motion";
import { ChevronDown, Users, Zap, Shield, ArrowRight, Star } from "lucide-react";
import { BrowserMockup } from "./browser-mockup";
import { ChromeCTA } from "./chrome-cta";
import { Button } from "./ui/button";

const stats = [
  { icon: Users, value: "2,000+", label: "Active Users" },
  { icon: Zap, value: "10s", label: "Copy Speed" },
  { icon: Shield, value: "100%", label: "Pixel Perfect" }
];

export function HeroSection() {
  const scrollToHowItWorks = () => {
    const element = document.getElementById("how-it-works");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-background">
      {/* 
        Background: Custom Mesh Gradient (Blue/Slate) 
        Replacing the old "blobs" with a structured, professional sheen.
      */}
      <div className="absolute inset-0 pointer-events-none fade-in-0 duration-1000">
        <div className="absolute -top-[20%] -left-[10%] w-[70vw] h-[70vw] bg-blue-100/50 rounded-full blur-[100px] opacity-60" />
        <div className="absolute top-[10%] -right-[10%] w-[60vw] h-[60vw] bg-indigo-50/50 rounded-full blur-[100px] opacity-60" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[80vw] h-[40vw] bg-slate-50/80 rounded-full blur-[120px]" />
      </div>

      <div className="container-width relative z-10 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3 py-1 mb-8 rounded-full bg-blue-50 border border-blue-100/50 shadow-sm"
        >
          <span className="flex h-2 w-2 rounded-full bg-blue-600"></span>
          <span className="text-sm font-medium text-slate-700">New: AI Conversational Edits</span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl md:text-7xl font-bold tracking-tight text-slate-900 mb-6 max-w-4xl mx-auto leading-[1.1]"
        >
          Turn any website into <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
            your personal template.
          </span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-xl text-slate-500 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Clone any page design with one click. Customize it with AI.
          Deploy your portfolio or landing page in minutes, not days.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20"
        >
          <Button size="lg" className="h-14 px-8 rounded-full text-base font-semibold bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/30 transition-all hover:scale-105">
            Add to Chrome - It's Free <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
          <Button variant="outline" size="lg" className="h-14 px-8 rounded-full text-base border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900">
            View Demo
          </Button>
        </motion.div>

        {/* Social Proof */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="flex flex-col items-center gap-3"
        >
          <div className="flex -space-x-3">
            {[1, 2, 3, 4, 5].map(i => (
              <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-100 overflow-hidden">
                <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i}`} alt="User" />
              </div>
            ))}
          </div>
          <div className="flex items-center gap-1.5 text-sm font-medium text-slate-600">
            <div className="flex text-amber-400">
              {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-4 h-4 fill-current" />)}
            </div>
            <span>Loved by 10,000+ designers</span>
          </div>
        </motion.div>

        {/* Browser Mockup Container - Visual Anchor */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-20 relative max-w-6xl mx-auto"
        >
          <div className="relative rounded-2xl border border-border/40 bg-white/50 backdrop-blur-xl shadow-2xl overflow-hidden aspect-[16/9] md:aspect-[2/1]">
            <div className="absolute inset-x-0 top-0 h-12 bg-white/80 border-b border-border/50 flex items-center px-4 space-x-2">
              <div className="flex space-x-2">
                <div className="w-3 h-3 rounded-full bg-rose-400/80" />
                <div className="w-3 h-3 rounded-full bg-amber-400/80" />
                <div className="w-3 h-3 rounded-full bg-emerald-400/80" />
              </div>
              <div className="flex-1 max-w-2xl mx-auto h-8 bg-slate-100/50 rounded-lg flex items-center justify-center text-xs text-slate-400 font-medium">
                step1.design/editor
              </div>
            </div>
            <div className="absolute inset-0 top-12 bg-slate-50 flex items-center justify-center">
              <span className="text-slate-300 font-bold text-4xl select-none">App Interface Preview</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ delay: 1.5, duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 cursor-pointer z-20"
        onClick={scrollToHowItWorks}
      >
        <ChevronDown className="w-6 h-6 text-muted-foreground hover:text-primary transition-colors" />
      </motion.div>
    </section>
  );
}
