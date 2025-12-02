/**
 * Step1 Final CTA Section
 * Call-to-action for outsourcing services
 */
import { Button } from "@/components/ui/button";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

export function FinalCTA() {
  return (
    <section className="py-24 md:py-32 bg-background border-t border-border/50">
      <div className="container-width">
        <div className="relative rounded-[2.5rem] bg-foreground overflow-hidden px-6 py-16 md:px-16 md:py-24 text-center">
          {/* Abstract Background Shapes */}
          <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl translate-x-1/3 translate-y-1/3 pointer-events-none" />
          
          <div className="relative z-10 max-w-3xl mx-auto space-y-8">
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight text-background leading-[1.1]">
              Ready to ship your next big idea?
            </h2>
            
            <p className="text-lg md:text-xl text-background/70 max-w-2xl mx-auto leading-relaxed font-light">
              Join thousands of developers and founders who are building the future with Step1 today.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Button 
                size="lg" 
                className="w-full sm:w-auto h-14 px-8 rounded-full bg-background text-foreground hover:bg-white text-base font-semibold transition-all hover:scale-105"
              >
                Start building for free
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              
              <Button 
                variant="outline" 
                size="lg"
                className="w-full sm:w-auto h-14 px-8 rounded-full border-background/20 text-background hover:bg-background/10 hover:text-white text-base font-medium"
              >
                View Documentation
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}