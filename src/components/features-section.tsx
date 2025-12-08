/**
 * Features Section - AI Capabilities Showcase
 * Key Step1 features: Smart Recognition, Chat Edit, One-Click Publish
 */
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Image as ImageIcon,
  Link2,
  MessageSquare,
  Rocket,
  Scan,
  Sparkles,
  Type
} from "lucide-react";

export function FeaturesSection() {
  const features = [
    {
      badge: "Smart Recognition",
      title: "AI Automatically Identifies Elements",
      description: "Step1's AI intelligently recognizes every element on the page—text, images, links, buttons—giving you precise control to modify anything.",
      points: ["Auto-detect text & images", "Analyze page structure", "Preserve design fidelity"],
      icon: Scan,
      imageSide: "right",
      mockup: (
        <div className="w-full h-full bg-background rounded-xl shadow-2xl border border-border/50 p-6 relative overflow-hidden flex flex-col items-center justify-center">
          {/* Abstract Representation of Scanning */}
          <div className="relative w-full max-w-sm aspect-video bg-muted/30 rounded-lg border border-border/60 p-4 space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/20 animate-pulse relative">
                <div className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-[10px] px-1.5 rounded-full">IMG</div>
              </div>
              <div className="flex-1 space-y-2">
                <div className="h-4 w-3/4 bg-muted rounded relative overflow-hidden">
                  <div className="absolute inset-0 bg-primary/10 animate-scan" style={{ animationDuration: '3s' }} />
                </div>
                <div className="h-3 w-1/2 bg-muted/60 rounded" />
              </div>
            </div>
            <div className="space-y-2">
              <div className="h-20 w-full bg-muted/40 rounded border border-dashed border-primary/30 flex items-center justify-center">
                <span className="text-xs text-primary font-medium">Section Identified</span>
              </div>
            </div>
            {/* Floating Labels */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 }}
              className="absolute top-2 right-2 bg-emerald-100 text-emerald-700 text-[10px] uppercase font-bold px-2 py-1 rounded"
            >
              Button
            </motion.div>
          </div>
        </div>
      )
    },
    {
      badge: "Conversational Edit",
      title: "Modify Usage Natural Language",
      description: "No need to learn complex tools. Just tell AI what you want in plain English. 'Change name to John', 'Swap photo for a professional one'—it's that simple.",
      points: ["Natural language understanding", "Real-time preview", "Batch modifications"],
      icon: MessageSquare,
      imageSide: "left",
      mockup: (
        <div className="w-full h-full bg-background rounded-xl shadow-2xl border border-border/50 overflow-hidden flex flex-col md:flex-row">
          <div className="flex-1 p-6 border-b md:border-b-0 md:border-r border-border/40 bg-secondary/20">
            <div className="space-y-4">
              <div className="bg-primary text-primary-foreground p-3 rounded-2xl rounded-br-sm text-sm self-end max-w-[90%] ml-auto shadow-sm">
                Change the headline to "Build Fast"
              </div>
              <div className="bg-white border border-border/50 p-3 rounded-2xl rounded-bl-sm text-sm self-start max-w-[90%] shadow-sm flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                Headline updated!
              </div>
              <div className="bg-primary text-primary-foreground p-3 rounded-2xl rounded-br-sm text-sm self-end max-w-[90%] ml-auto shadow-sm">
                Make the button blue.
              </div>
            </div>
            <div className="mt-4 relative">
              <div className="h-10 w-full bg-white rounded-full border border-border/50 shadow-sm flex items-center px-4 text-muted-foreground text-sm">
                Type a command...
              </div>
              <div className="absolute right-1 top-1 w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <ArrowRight className="w-4 h-4 text-primary-foreground" />
              </div>
            </div>
          </div>
          <div className="flex-1 p-6 flex flex-col justify-center items-center bg-white/50">
            {/* Preview */}
            <div className="text-center space-y-4 w-full">
              <h4 className="text-2xl font-bold text-foreground">Build Fast</h4>
              <p className="text-muted-foreground text-sm">Ship your projects at lightspeed.</p>
              <Button className="bg-blue-600 hover:bg-blue-700 w-full rounded-full">
                Get Started
              </Button>
            </div>
          </div>
        </div>
      )
    },
    {
      badge: "One-Click Publish",
      title: "Edit Finished? Ship It.",
      description: "Happy with your changes? Publish instantly. We generate a unique URL for you to share with anyone immediately.",
      points: ["Free hosting included", "Custom domain support", "Global CDN acceleration"],
      icon: Rocket,
      imageSide: "right",
      mockup: (
        <div className="w-full h-full bg-background rounded-xl shadow-2xl border border-border/50 p-6 relative overflow-hidden flex flex-col items-center justify-center text-center">
          <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mb-6">
            <Rocket className="w-10 h-10 text-emerald-600" />
          </div>
          <h3 className="text-xl font-bold text-foreground mb-2">Deployed Successfully!</h3>
          <p className="text-muted-foreground mb-6">Your site is live worldwide.</p>

          <div className="w-full bg-secondary/50 border border-border/50 rounded-xl p-3 flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-emerald-500" />
            <code className="text-xs md:text-sm font-mono text-foreground flex-1 text-left">project-delta.step1.app</code>
            <Button size="sm" variant="outline" className="h-7 text-xs">Copy</Button>
          </div>
        </div>
      )
    }
  ];

  return (
    <section id="features" className="py-24 lg:py-32 bg-secondary/20 relative overflow-hidden">
      <div className="container-width">
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <Badge variant="secondary" className="px-4 py-1.5 text-sm font-medium rounded-full border border-primary/20 bg-primary/5 text-primary">
            Core Features
          </Badge>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground">
            AI-Powered Web Editing
          </h2>
          <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            No design skills? No code? No problem. Customize your site with simple conversation.
          </p>
        </div>

        <div className="space-y-32">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.6 }}
              className={`flex flex-col ${feature.imageSide === "left" ? "lg:flex-row-reverse" : "lg:flex-row"
                } gap-12 lg:gap-24 items-center`}
            >
              {/* Text Content */}
              <div className="flex-1 space-y-8">
                <div className="space-y-4">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-white border border-border/60 shadow-sm text-primary">
                    <feature.icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-3xl font-bold tracking-tight">{feature.title}</h3>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>

                <ul className="space-y-4">
                  {feature.points.map((point, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-base">
                      <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                      <span className="text-foreground/90 font-medium">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Visual Content */}
              <div className="flex-1 w-full">
                <div className="relative aspect-[4/3] rounded-3xl overflow-hidden p-2 bg-gradient-to-br from-white to-secondary border border-white/50 shadow-2xl">
                  <div className="w-full h-full rounded-2xl overflow-hidden bg-background/50">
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
