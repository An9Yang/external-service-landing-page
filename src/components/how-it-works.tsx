/**
 * HowItWorks - Service Workflow
 * Flow: Discover -> Copy -> Edit
 */
import { motion } from "framer-motion";
import { Search, MousePointerClick, MessageSquare, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Discover Templates",
    description: "Find a design you love on Webflow, Framer, Awwwards, or any live website.",
    color: "bg-red-500/10 text-red-600",
    illustration: (
      <div className="relative h-40 bg-white rounded-xl border border-border/40 p-3 overflow-hidden shadow-sm">
        {/* Mock Search UI */}
        <div className="flex items-center gap-2 mb-3">
          <div className="w-full h-8 bg-secondary/50 rounded-lg flex items-center px-3">
            <Search className="w-3.5 h-3.5 text-muted-foreground" />
            <span className="ml-2 text-xs text-muted-foreground/50">portfolio landing page</span>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {[1, 2, 3].map((i) => (
            <div key={i} className={`h-24 rounded-lg bg-secondary/30 ${i === 2 ? "ring-2 ring-primary/20 bg-primary/5" : ""}`} />
          ))}
        </div>
        {/* Highlight Effect */}
        <motion.div
          animate={{ scale: [1, 1.02, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute top-[56px] left-[calc(33.33%+8px)] w-[calc(33.33%-8px)] h-24 border-2 border-primary rounded-lg pointer-events-none"
        />
      </div>
    )
  },
  {
    number: "02",
    icon: MousePointerClick,
    title: "One-Click Copy",
    description: "Click the Step1 extension button. The entire page structure is cloned instantly.",
    color: "bg-primary/10 text-primary",
    illustration: (
      <div className="relative h-40 bg-white rounded-xl border border-border/40 p-3 overflow-hidden shadow-sm">
        {/* Browser Mockup */}
        <div className="flex items-center gap-1.5 mb-3">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-border" />
            <div className="w-2.5 h-2.5 rounded-full bg-border" />
            <div className="w-2.5 h-2.5 rounded-full bg-border" />
          </div>
          <div className="flex-1 h-6 bg-secondary/50 rounded-md mx-2" />
          {/* Extension Icon */}
          <motion.div
            animate={{ scale: [1, 1.1, 1], backgroundColor: ["#f3f4f6", "#7c3aed", "#f3f4f6"], color: ["#6b7280", "#ffffff", "#6b7280"] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-6 h-6 rounded-md bg-secondary flex items-center justify-center text-muted-foreground"
          >
            <div className="w-3 h-3 border-2 border-current rounded-[2px]" />
          </motion.div>
        </div>
        {/* Page Skeleton */}
        <div className="space-y-2">
          <div className="w-3/4 h-8 bg-secondary/50 rounded-lg" />
          <div className="w-full h-16 bg-secondary/30 rounded-lg" />
        </div>
        {/* Copy Status */}
        <motion.div
          animate={{ opacity: [0, 1, 0], y: [10, 0, -10] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute inset-0 flex items-center justify-center backdrop-blur-[1px]"
        >
          <div className="bg-foreground text-background text-xs px-3 py-1.5 rounded-full font-medium shadow-xl">
            Copied!
          </div>
        </motion.div>
      </div>
    )
  },
  {
    number: "03",
    icon: MessageSquare,
    title: "Conversational Edit",
    description: "Use natural language in Step1 editor to customize content: 'Change name to...'",
    color: "bg-emerald-500/10 text-emerald-600",
    illustration: (
      <div className="relative h-40 bg-white rounded-xl border border-border/40 overflow-hidden shadow-sm flex">
        {/* Chat UI */}
        <div className="w-2/5 border-r border-border/40 p-2.5 bg-secondary/20 flex flex-col justify-end gap-2">
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-primary text-primary-foreground text-[8px] p-2 rounded-lg rounded-br-none shadow-sm"
          >
            Update photo
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 1 }}
            className="bg-white text-[8px] p-2 rounded-lg rounded-bl-none ml-auto border border-border/50 shadow-sm"
          >
            Done ✓
          </motion.div>
        </div>
        {/* Preview UI */}
        <div className="flex-1 p-3 flex flex-col justify-center gap-2">
          <div className="flex items-center gap-3">
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 0.5, delay: 1 }}
              className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-indigo-400"
            />
            <div className="space-y-1.5 flex-1">
              <div className="h-2 w-2/3 bg-secondary rounded" />
              <div className="h-1.5 w-1/2 bg-secondary/50 rounded" />
            </div>
          </div>
        </div>
      </div>
    )
  }
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 lg:py-32 bg-background flex flex-col items-center">
      <div className="container-width">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20 max-w-2xl mx-auto"
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">
            How Step1 Works
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Three simple steps to transform any website into your own personal page.
          </p>
        </motion.div>

        {/* Steps Grid */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12 relative">

          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="group relative z-10"
            >
              {/* Connector Line (Desktop) */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-[2.5rem] left-[calc(100%-1rem)] w-[calc(100%+2rem)] -z-10">
                  <div className="h-[1px] w-full bg-gradient-to-r from-border/50 via-border to-border/50" />
                </div>
              )}

              <div className="bg-background rounded-2xl p-2 transition-all duration-300">
                <div className="mb-6 relative">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-lg mb-6 border border-border/50 shadow-sm ${step.color} bg-white`}>
                    {step.number}
                  </div>
                  <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6 min-h-[3rem]">
                    {step.description}
                  </p>
                </div>

                {/* Illustration Card */}
                <div className="transform transition-transform duration-300 group-hover:-translate-y-1">
                  {step.illustration}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-20"
        >
          <Button variant="link" className="text-primary text-base h-auto p-0 hover:no-underline group">
            <span className="border-b border-primary/30 group-hover:border-primary transition-colors pb-0.5">
              Install Chrome Extension to Start
            </span>
            <ArrowRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
