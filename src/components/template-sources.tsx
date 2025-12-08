/**
 * TemplateSources - Inspiration Showcase
 * Where users can find templates (Webflow, Framer, etc.)
 */
import { motion } from "framer-motion";
import { ExternalLink, Sparkles, LayoutTemplate, Palette, Globe2, Monitor } from "lucide-react";

const sources = [
  {
    name: "Webflow",
    description: "Professional templates",
    url: "https://webflow.com/templates",
    icon: Globe2,
    color: "text-blue-600 bg-blue-50",
    templates: ["Portfolio", "Agency", "SaaS"]
  },
  {
    name: "Framer",
    description: "Designer's choice",
    url: "https://framer.com/templates",
    icon: LayoutTemplate,
    color: "text-violet-600 bg-violet-50",
    templates: ["Personal", "Portfolio", "Blog"]
  },
  {
    name: "Awwwards",
    description: "Award-winning inspiration",
    url: "https://awwwards.com",
    icon: Sparkles,
    color: "text-amber-600 bg-amber-50",
    templates: ["Creative", "Brand", "Interactive"]
  },
  {
    name: "Dribbble",
    description: "Visual design shots",
    url: "https://dribbble.com",
    icon: Palette,
    color: "text-pink-600 bg-pink-50",
    templates: ["UI Design", "Landing", "Dashboard"]
  }
];

const useCases = [
  {
    title: "Portfolio",
    description: "Showcase your work and skills with style.",
    icon: "👤"
  },
  {
    title: "Agency Site",
    description: "Professional presence for your business.",
    icon: "🏢"
  },
  {
    title: "Blog",
    description: "Share your thoughts and insights.",
    icon: "📝"
  },
  {
    title: "Landing Page",
    description: "High-converting product pages.",
    icon: "🚀"
  }
];

export function TemplateSources() {
  return (
    <section className="py-24 lg:py-32 bg-secondary/30">
      <div className="container-width">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white rounded-full border border-border/50 shadow-sm mb-6">
            <Sparkles className="w-3.5 h-3.5 text-primary" />
            <span className="text-xs font-medium text-foreground/80">Inspiration Sources</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
            Find Your Next Design
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Step1 works with any website. Here are some great places to start.
          </p>
        </motion.div>

        {/* Sources Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
          {sources.map((source, index) => (
            <motion.a
              key={source.name}
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -4 }}
              className="group relative bg-background rounded-2xl border border-border/50 p-6 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300"
            >
              {/* Icon */}
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${source.color} bg-opacity-100 group-hover:scale-110 transition-transform`}>
                <source.icon className="w-6 h-6" />
              </div>

              {/* Title & Desc */}
              <h3 className="text-lg font-bold mb-1 flex items-center justify-between">
                {source.name}
                <ExternalLink className="w-4 h-4 text-muted-foreground/50 opacity-0 group-hover:opacity-100 transition-opacity" />
              </h3>
              <p className="text-sm text-muted-foreground mb-4">
                {source.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5">
                {source.templates.map((template) => (
                  <span
                    key={template}
                    className="text-[10px] sm:text-xs px-2.5 py-1 rounded-md bg-secondary text-secondary-foreground font-medium"
                  >
                    {template}
                  </span>
                ))}
              </div>
            </motion.a>
          ))}
        </div>

        {/* Use Cases */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="border-t border-border/40 pt-20"
        >
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold tracking-tight mb-2">Build Anything</h3>
            <p className="text-muted-foreground">From personal sites to enterprise solutions.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {useCases.map((useCase, index) => (
              <motion.div
                key={useCase.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className="bg-background rounded-xl border border-border/50 p-5 text-center hover:border-primary/30 transition-colors cursor-default"
              >
                <div className="text-3xl mb-3 filter grayscale hover:grayscale-0 transition-all duration-300">{useCase.icon}</div>
                <h4 className="font-semibold mb-1">{useCase.title}</h4>
                <p className="text-sm text-muted-foreground">{useCase.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
