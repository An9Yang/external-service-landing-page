/**
 * Final CTA Section - Chrome Extension Download
 */
import { Button } from "@/components/ui/button";
import { Puzzle, ArrowRight, Clock, Sparkles, Globe } from "lucide-react";
import { motion } from "framer-motion";

const benefits = [
  { icon: Clock, text: "Wait less, build more" },
  { icon: Sparkles, text: "AI-Powered" },
  { icon: Globe, text: "Free Hosting" }
];

export function FinalCTA() {
  const handleInstallClick = () => {
    window.open("https://chrome.google.com/webstore", "_blank");
  };

  return (
    <section className="py-24 md:py-32 bg-background border-t border-secondary">
      <div className="container-width">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-[2.5rem] overflow-hidden px-6 py-16 md:px-16 md:py-24 text-center bg-gradient-to-br from-blue-700 via-blue-600 to-slate-900 shadow-2xl shadow-blue-900/20"
        >
          {/* Background Decor */}
          <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl translate-x-1/3 translate-y-1/3 pointer-events-none" />

          <div className="relative z-10 max-w-4xl mx-auto space-y-8">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/10 backdrop-blur-md rounded-full border border-white/20"
            >
              <Puzzle className="w-4 h-4 text-white" />
              <span className="text-sm font-medium text-white">Version 2.0 Now Available</span>
            </motion.div>

            {/* Heading */}
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.1]"
            >
              Ready to claim your
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/80">
                corner of the internet?
              </span>
            </motion.h2>

            {/* Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto leading-relaxed font-light"
            >
              Install the Step1 Chrome Extension today. Clone, edit, and publish in minutes.
            </motion.p>

            {/* Benefits */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="flex flex-wrap items-center justify-center gap-3 sm:gap-4"
            >
              {benefits.map((benefit) => (
                <div
                  key={benefit.text}
                  className="flex items-center gap-2 px-4 py-2 bg-white/5 backdrop-blur-sm rounded-full border border-white/10"
                >
                  <benefit.icon className="w-3.5 h-3.5 text-white/90" />
                  <span className="text-sm text-white/90 font-medium">{benefit.text}</span>
                </div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6"
            >
              <Button
                size="lg"
                onClick={handleInstallClick}
                className="w-full sm:w-auto h-14 px-8 rounded-full bg-white text-primary hover:bg-white/95 text-base font-bold transition-all hover:scale-105 shadow-xl"
              >
                <Puzzle className="w-5 h-5 mr-2" />
                Add to Chrome - Free
              </Button>

              <Button
                variant="outline"
                size="lg"
                className="w-full sm:w-auto h-14 px-8 rounded-full border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white text-base font-medium"
              >
                Watch Tutorial
              </Button>
            </motion.div>

            {/* Footer Text */}
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="text-sm text-white/50"
            >
              No credit card required · Works on all Chromium browsers
            </motion.p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
