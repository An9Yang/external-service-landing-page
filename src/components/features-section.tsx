import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { 
  BarChart3, 
  ShieldCheck, 
  Zap, 
  ArrowRight, 
  CheckCircle2,
  LineChart
} from "lucide-react";

export function FeaturesSection() {
  const features = [
    {
      badge: "Analytics",
      title: "Real-time Insights",
      description: "Gain deep visibility into your business performance with our advanced analytics dashboard. Track key metrics, visualize trends, and make data-driven decisions instantly.",
      points: ["Real-time data processing", "Customizable report generation", "Predictive trend analysis"],
      icon: LineChart,
      imageSide: "right",
      gradient: "from-blue-500/10 via-indigo-500/5 to-transparent",
      mockup: (
        <div className="w-full h-full bg-background rounded-xl shadow-2xl border border-border/50 p-6 relative overflow-hidden flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
             <div className="space-y-1">
               <div className="text-sm font-semibold text-muted-foreground">Total Revenue</div>
               <div className="text-3xl font-bold">$124,500.00</div>
             </div>
             <div className="flex gap-2">
               <div className="w-8 h-8 rounded-lg bg-muted/50" />
               <div className="w-8 h-8 rounded-lg bg-muted/50" />
             </div>
          </div>
          
          {/* Main Chart Area */}
          <div className="flex-1 flex items-end justify-between gap-4 px-2 pb-2">
             {[40, 65, 45, 80, 55, 90, 70, 85, 60, 75].map((h, i) => (
               <div key={i} className="relative w-full group">
                 <motion.div 
                   initial={{ height: 0 }}
                   whileInView={{ height: `${h}%` }}
                   transition={{ duration: 1, delay: i * 0.05 }}
                   className="bg-foreground rounded-t-sm w-full absolute bottom-0 opacity-80 group-hover:opacity-100 transition-opacity"
                 />
                 <div className="bg-foreground/10 rounded-t-sm w-full h-full absolute bottom-0" />
               </div>
             ))}
          </div>
        </div>
      )
    },
    {
      badge: "Security",
      title: "Enterprise-grade Security",
      description: "Your data safety is our top priority. We employ bank-level encryption and advanced security protocols to ensure your sensitive information remains protected.",
      points: ["End-to-end encryption", "SOC 2 Type II compliant", "24/7 Threat monitoring"],
      icon: ShieldCheck,
      imageSide: "left",
      gradient: "from-emerald-500/10 via-teal-500/5 to-transparent",
      mockup: (
        <div className="w-full h-full bg-slate-950 rounded-xl shadow-2xl border border-slate-800 p-8 relative overflow-hidden flex items-center justify-center">
           <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-emerald-900/10 via-slate-900/50 to-slate-950" />
           
           <div className="relative z-10 w-full max-w-sm space-y-6">
             <div className="flex items-center justify-between p-4 bg-slate-900/50 rounded-lg border border-slate-800 backdrop-blur-sm">
               <div className="flex items-center gap-3">
                 <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                 <span className="text-slate-300 font-mono text-sm">System Secure</span>
               </div>
               <ShieldCheck className="w-5 h-5 text-emerald-500" />
             </div>
             
             <div className="space-y-3">
               {[1, 2, 3].map((i) => (
                 <div key={i} className="h-10 w-full bg-slate-900/30 rounded border border-slate-800/50 flex items-center px-4 gap-3">
                   <div className="w-1.5 h-1.5 rounded-full bg-slate-700" />
                   <div className="h-1.5 w-24 bg-slate-800 rounded" />
                   <div className="flex-1" />
                   <div className="text-[10px] text-emerald-500 font-mono">ENCRYPTED</div>
                 </div>
               ))}
             </div>
           </div>
        </div>
      )
    },
    {
      badge: "Performance",
      title: "Lightning Fast Speed",
      description: "Optimized for speed and efficiency. Our platform ensures that your workflow remains uninterrupted, handling millions of requests with sub-millisecond latency.",
      points: ["Global CDN distribution", "Automatic scaling", "<50ms response time"],
      icon: Zap,
      imageSide: "right",
      gradient: "from-orange-500/10 via-amber-500/5 to-transparent",
      mockup: (
        <div className="w-full h-full bg-background rounded-xl shadow-2xl border border-border/50 p-6 relative overflow-hidden">
           <div className="absolute top-0 right-0 p-6">
             <div className="flex items-center gap-2 px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-full text-xs font-medium">
               <div className="w-1.5 h-1.5 rounded-full bg-current" />
               Operational
             </div>
           </div>
           
           <div className="mt-8 space-y-6">
             <div className="flex items-end gap-4">
               <div className="text-6xl font-bold tracking-tighter">99.9<span className="text-muted-foreground">%</span></div>
               <div className="pb-2 text-muted-foreground font-medium">Uptime Guarantee</div>
             </div>
             
             <div className="space-y-4">
               <div>
                 <div className="flex justify-between text-sm mb-2">
                   <span className="font-medium">API Latency</span>
                   <span className="text-muted-foreground">12ms</span>
                 </div>
                 <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                   <div className="h-full bg-orange-500 w-[15%] rounded-full" />
                 </div>
               </div>
               <div>
                 <div className="flex justify-between text-sm mb-2">
                   <span className="font-medium">Page Load</span>
                   <span className="text-muted-foreground">0.4s</span>
                 </div>
                 <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                   <div className="h-full bg-amber-500 w-[25%] rounded-full" />
                 </div>
               </div>
             </div>
           </div>
        </div>
      )
    }
  ];

  return (
    <section id="features" className="py-32 lg:py-40 bg-background relative overflow-hidden">
      <div className="container-width">
        <div className="text-center max-w-3xl mx-auto mb-32">
          <Badge variant="outline" className="mb-6 px-4 py-1.5 text-sm font-normal uppercase tracking-wider">Why Choose Step1</Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight leading-tight">
            Built for modern product teams
          </h2>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Everything you need to build, scale, and manage your business operations without the complexity.
          </p>
        </div>

        <div className="space-y-40">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-20%" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className={`flex flex-col ${
                feature.imageSide === "left" ? "lg:flex-row-reverse" : "lg:flex-row"
              } gap-16 lg:gap-32 items-center`}
            >
              {/* Text Content */}
              <div className="flex-1 space-y-10">
                <div className="space-y-6">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-muted text-foreground">
                    <feature.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-3xl md:text-4xl font-bold tracking-tight">{feature.title}</h3>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
                
                <ul className="space-y-5">
                  {feature.points.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-base">
                      <CheckCircle2 className="w-5 h-5 text-foreground mt-0.5 flex-shrink-0" />
                      <span className="text-foreground/80">{point}</span>
                    </li>
                  ))}
                </ul>

                <Button variant="link" className="group px-0 text-base font-semibold h-auto p-0 hover:no-underline text-foreground">
                  Learn more
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>

              {/* Visual Content */}
              <div className="flex-1 w-full">
                <div className={
                  `relative aspect-square lg:aspect-[5/4] rounded-[2.5rem] overflow-hidden p-8 lg:p-12 transition-all duration-500 hover:shadow-2xl bg-gradient-to-br ${feature.gradient}`
                }>
                   <div className="w-full h-full transform transition-transform duration-700 hover:scale-[1.02] hover:-rotate-1">
                     {feature.mockup}
                   </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

