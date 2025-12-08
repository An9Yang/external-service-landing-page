/**
 * HowItWorks - Service Workflow (Carousel Version)
 * Flow: Discover -> Copy -> Edit
 * User Feedback: Use a carousel with "Pill + Dot" indicators.
 */
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, MousePointerClick, MessageSquare, ArrowRight, LayoutTemplate, Copy, PenTool } from "lucide-react";
import { cn } from "@/lib/utils";

const steps = [
  {
    id: "discover",
    title: "Discover",
    subtitle: "Find inspiration anywhere",
    description: "Browse templates on Webflow, Framer, or any live website. If you can see it, you can start with it.",
    icon: Search,
    color: "bg-blue-500",
    illustration: (
      <div className="w-full h-full bg-slate-50 relative overflow-hidden flex flex-col">
        {/* Browser Chrome */}
        <div className="h-8 bg-white border-b border-border/50 flex items-center px-4 gap-2">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
            <div className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
          </div>
          <div className="flex-1 max-w-md mx-auto h-5 bg-slate-100/50 rounded text-[10px] text-slate-400 flex items-center justify-center">
            awwwards.com/sites/minimal-portfolio
          </div>
        </div>
        {/* Content */}
        <div className="flex-1 p-6 relative">
          <div className="w-full h-full bg-white rounded-lg shadow-sm border border-border/30 overflow-hidden relative">
            {/* Fake Website Content */}
            <div className="h-40 bg-slate-100 w-full mb-4 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-slate-100" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-slate-300 font-bold text-4xl opacity-20">HERO</div>
            </div>
            <div className="px-4 space-y-3">
              <div className="h-4 bg-slate-100 rounded w-2/3" />
              <div className="h-4 bg-slate-100 rounded w-full" />
              <div className="h-4 bg-slate-100 rounded w-5/6" />
            </div>
          </div>

          {/* Floating Cursor/Scanning Effect */}
          <motion.div
            initial={{ x: -20, y: -20, opacity: 0 }}
            animate={{ x: 100, y: 80, opacity: 1 }}
            transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
            className="absolute top-10 left-10 pointer-events-none"
          >
            <div className="relative">
              <MousePointerClick className="w-6 h-6 text-blue-600 fill-blue-600/20" />
              <div className="absolute left-4 top-4 bg-blue-600 text-white text-[10px] px-2 py-0.5 rounded-full whitespace-nowrap shadow-lg">
                Analyzed
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    )
  },
  {
    id: "copy",
    title: "Clone",
    subtitle: "One-click capture",
    description: "Hit the Step1 extension button. We analyze the DOM and recreate the structure instantly.",
    icon: Copy,
    color: "bg-indigo-500",
    illustration: (
      <div className="w-full h-full bg-slate-50 relative overflow-hidden flex items-center justify-center">
        <div className="relative z-10">
          {/* Center Button */}
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-24 h-24 bg-white rounded-3xl shadow-xl flex items-center justify-center border border-indigo-100 relative overflow-hidden group cursor-pointer"
          >
            <div className="absolute inset-0 bg-indigo-50/50 group-hover:bg-indigo-50 transition-colors" />
            <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/30 text-white">
              <Copy className="w-6 h-6" />
            </div>
          </motion.div>

          {/* Particles */}
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute top-1/2 left-1/2 w-2 h-2 rounded-full bg-blue-400"
              initial={{ x: 0, y: 0, opacity: 0 }}
              animate={{
                x: Math.cos(i * 60 * (Math.PI / 180)) * 60,
                y: Math.sin(i * 60 * (Math.PI / 180)) * 60,
                opacity: [0, 1, 0]
              }}
              transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.1 }}
            />
          ))}
        </div>

        {/* Background Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
      </div>
    )
  },
  {
    id: "edit",
    title: "Customize",
    subtitle: "AI conversational edits",
    description: "Tell the AI what to change. 'Replace the hero image', 'Update the copy', 'Change theme to Dark Mode'.",
    icon: MessageSquare,
    color: "bg-emerald-500",
    illustration: (
      <div className="w-full h-full bg-slate-50 relative flex overflow-hidden">
        {/* Sidebar Chat */}
        <div className="w-64 bg-white border-r border-border/50 flex flex-col shadow-sm z-10">
          <div className="p-4 border-b border-border/30">
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Step1 AI</div>
          </div>
          <div className="flex-1 p-4 space-y-4">
            {/* Messages */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-blue-50 text-blue-900 text-xs p-3 rounded-2xl rounded-tl-none self-start max-w-[90%]"
            >
              Change the headline to something more punchy.
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 }}
              className="bg-white border border-slate-100 text-slate-600 text-xs p-3 rounded-2xl rounded-tr-none self-end max-w-[90%] shadow-sm"
            >
              Done! How about "Build Faster"?
            </motion.div>
          </div>
          {/* Input Mock */}
          <div className="p-3 border-t border-border/30">
            <div className="h-8 bg-slate-100 rounded-full w-full" />
          </div>
        </div>

        {/* Preview Area */}
        <div className="flex-1 bg-slate-50/50 p-8 flex items-center justify-center">
          <motion.div
            key="headline"
            initial={{ opacity: 0.5, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 1.5 }}
            className="text-3xl font-bold text-slate-900 text-center"
          >
            Build Faster
          </motion.div>
        </div>
      </div>
    )
  }
];

export function HowItWorks() {
  const [activeStep, setActiveStep] = useState(0);

  // Auto-rotate
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="how-it-works" className="py-24 bg-background">
      <div className="container-width">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
            From Inspiration to Implementation
          </h2>
          <p className="text-lg text-muted-foreground">
            The fastest way to build your portfolio.
          </p>
        </div>

        {/* Carousel Container */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">

          {/* Visual Stage (Desktop: Col 1-7) */}
          <div className="lg:col-span-7 order-2 lg:order-1">
            <div className="relative aspect-[4/3] w-full rounded-2xl border border-border/50 bg-white shadow-2xl shadow-slate-200/50 overflow-hidden ring-1 ring-slate-900/5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStep}
                  initial={{ opacity: 0, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="absolute inset-0 w-full h-full"
                >
                  {steps[activeStep].illustration}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Controls / Indicators (Desktop: Col 8-12) */}
          <div className="lg:col-span-5 order-1 lg:order-2 flex flex-col justify-center space-y-6">

            {/* Pagination Indicators - User Requested "Pill" Style */}
            <div className="flex flex-col gap-4">
              {steps.map((step, index) => {
                const isActive = index === activeStep;
                return (
                  <div
                    key={step.id}
                    onClick={() => setActiveStep(index)}
                    className={cn(
                      "relative pl-6 py-3 cursor-pointer transition-all duration-300 rounded-xl group",
                      isActive ? "bg-slate-50" : "hover:bg-slate-50/50"
                    )}
                  >
                    {/* Active Indicator Line/Dot */}
                    <div className={cn(
                      "absolute left-0 top-1/2 -translate-y-1/2 w-1.5 rounded-full transition-all duration-300",
                      isActive ? "h-12 bg-blue-600" : "h-1.5 bg-slate-200 group-hover:bg-slate-300"
                    )} />

                    <div className="flex items-center gap-3 mb-1">
                      <h3 className={cn(
                        "text-lg font-semibold transition-colors",
                        isActive ? "text-slate-900" : "text-slate-500"
                      )}>
                        {step.title}
                      </h3>
                      {isActive && (
                        <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">
                          Step 0{index + 1}
                        </span>
                      )}
                    </div>

                    <p className={cn(
                      "text-sm transition-colors leading-relaxed",
                      isActive ? "text-slate-600" : "text-slate-400"
                    )}>
                      {isActive ? step.description : step.subtitle}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
