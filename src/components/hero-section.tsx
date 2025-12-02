/**
 * Step1 Hero Section - Notion-inspired Minimal Design
 */
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { ArrowRight, Globe, Folder, FileText, Sparkles, ChevronDown } from "lucide-react";
import { motion } from "framer-motion";

const features = [
  { icon: Globe, label: "Clone Website", color: "bg-green-500" },
  { icon: Folder, label: "Create Portfolio", color: "bg-blue-500" },
  { icon: FileText, label: "Build Notion Blog", color: "bg-orange-500" }
];

export function HeroSection() {
  const scrollToFeatures = () => {
    const element = document.getElementById('features');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-background overflow-hidden">
      {/* Subtle dot pattern */}
      <div className="absolute inset-0 bg-dot-pattern opacity-[0.4]" />
      
      {/* Gradient overlay for depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/0 via-background/0 to-background pointer-events-none" />

      <div className="container-width relative z-10 pt-20 pb-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl mx-auto text-center space-y-10"
        >
          {/* Main Heading */}
          <div className="space-y-6">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.1]"
            >
              <span className="text-foreground">Step1</span>{" "}
              <span className="text-muted-foreground">to your apps</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
            >
              Ideas to full-stack apps in seconds. <br className="hidden md:block" />
              Powered by your Notion database.
            </motion.p>
          </div>

          {/* Input with AI */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="relative max-w-2xl mx-auto w-full"
          >
            <div className="group relative bg-white rounded-2xl border border-border/60 shadow-sm hover:shadow-md transition-all duration-300 p-2">
              <div className="relative flex items-start">
                <Textarea
                  placeholder="Describe your idea and let Step1 AI bring it to life..."
                  className="border-0 bg-transparent text-lg md:text-xl px-4 py-3 pr-14 min-h-[140px] resize-none focus-visible:ring-0 placeholder:text-muted-foreground/40 leading-relaxed"
                />
                <div className="absolute right-2 bottom-2">
                  <Button 
                    size="icon"
                    className="h-10 w-10 bg-foreground text-background hover:bg-foreground/90 rounded-xl transition-all hover:scale-105"
                  >
                    <ArrowRight className="h-5 w-5" />
                  </Button>
                </div>
              </div>
              
              {/* AI Tag */}
              <div className="absolute -top-3 left-4 bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 shadow-sm">
                <Sparkles className="w-3 h-3" />
                AI POWERED
              </div>
            </div>
          </motion.div>

          {/* Feature Pills */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-wrap items-center justify-center gap-4 pt-4"
          >
            <span className="text-sm font-medium text-muted-foreground/60 uppercase tracking-wider mr-2">Try:</span>
            {features.map((feature, index) => (
              <motion.button
                key={feature.label}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="group flex items-center gap-2.5 px-5 py-2.5 bg-white/50 backdrop-blur-sm rounded-full border border-border/60 hover:border-foreground/20 hover:bg-white transition-all shadow-sm hover:shadow"
              >
                <div className={`w-5 h-5 ${feature.color} rounded-md flex items-center justify-center shadow-sm`}>
                  <feature.icon className="h-3 w-3 text-white" />
                </div>
                <span className="text-sm font-medium text-foreground/80 group-hover:text-foreground">
                  {feature.label}
                </span>
              </motion.button>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 cursor-pointer"
        onClick={scrollToFeatures}
      >
        <div className="flex flex-col items-center gap-2 text-muted-foreground/40 hover:text-foreground/60 transition-colors">
          <span className="text-xs uppercase tracking-widest font-medium">Scroll</span>
          <ChevronDown className="w-5 h-5 animate-bounce" />
        </div>
      </motion.div>
    </section>
  );
}