/**
 * TemplateSources - Inspiration Showcase
 * Where users can find templates (Webflow, Framer, etc.)
 */
import { motion } from "framer-motion";
import { ExternalLink, Sparkles, LayoutTemplate, Palette, Globe2, Monitor, ArrowUpRight } from "lucide-react";

// Updated with "Real" brand colors for less "Plain" look
const sources = [
  {
    name: "Webflow",
    description: "Professional templates",
    url: "https://webflow.com/templates",
    icon: Globe2,
    color: "bg-[#146EF5] text-white", // Webflow Blue
    templates: ["Portfolio", "Agency", "SaaS"]
  },
  {
    name: "Framer",
    description: "Interactive designs",
    url: "https://framer.com/templates",
    icon: LayoutTemplate,
    color: "bg-[#0055FF] text-white", // Framer Blue
    templates: ["Personal", "Portfolio", "Blog"]
  },
  {
    name: "Awwwards",
    description: "Award-winning sites",
    url: "https://awwwards.com",
    icon: Sparkles,
    color: "bg-[#222222] text-white", // Awwwards Black
    templates: ["Creative", "Brand", "Interactive"]
  },
  {
    name: "Dribbble",
    description: "Visual exploration",
    url: "https://dribbble.com",
    icon: Palette,
    color: "bg-[#EA4C89] text-white", // Dribbble Pink
    templates: ["UI Design", "Landing", "App"]
  }
];

// Bento Grid Items
const useCases = [
  {
    title: "Portfolio",
    description: "Showcase your work.",
    image: "linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%)",
    textColor: "text-blue-900",
    colSpan: "col-span-1 md:col-span-2",
  },
  {
    title: "Startup Landing",
    description: "Validate ideas fast.",
    image: "linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)",
    textColor: "text-sky-900",
    colSpan: "col-span-1",
  },
  {
    title: "Personal Blog",
    description: "Share your voice.",
    image: "linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)",
    textColor: "text-slate-900",
    colSpan: "col-span-1",
  },
  {
    title: "Agency Site",
    description: "Professional trust.",
    image: "linear-gradient(135deg, #fff1f2 0%, #ffe4e6 100%)",
    textColor: "text-rose-900",
    colSpan: "col-span-1 md:col-span-2",
  }
];

export function TemplateSources() {
  return (
    <section className="py-24 lg:py-32 bg-slate-50 border-t border-slate-100">
      <div className="container-width">
        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="max-w-xl"
          >
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4 text-slate-900">
              Find Your Next Design
            </h2>
            <p className="text-lg text-slate-600">
              Step1 works with any website. Start with a professionally designed template from these top platforms.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <a href="https://dribbble.com" target="_blank" className="text-blue-600 font-semibold flex items-center gap-2 hover:gap-3 transition-all">
              Browse Inspiration <ArrowUpRight className="w-4 h-4" />
            </a>
          </motion.div>
        </div>

        {/* Sources Grid (More Visual) */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-24">
          {sources.map((source, index) => (
            <motion.a
              key={source.name}
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -4 }}
              className="group flex flex-col justify-between h-48 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg transition-all"
            >
              <div className="flex justify-between items-start">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${source.color} shadow-md`}>
                  <source.icon className="w-6 h-6" />
                </div>
                <ArrowUpRight className="w-5 h-5 text-slate-300 group-hover:text-slate-900 transition-colors" />
              </div>

              <div>
                <h3 className="font-bold text-lg text-slate-900">{source.name}</h3>
                <p className="text-sm text-slate-500">{source.description}</p>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Use Cases Bento Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold tracking-tight text-slate-900">Build Anything</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[12rem]">
            {useCases.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className={`${item.colSpan} relative rounded-2xl p-8 flex flex-col justify-end overflow-hidden group cursor-default`}
                style={{ background: item.image }}
              >
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Monitor className={`w-6 h-6 ${item.textColor} opacity-50`} />
                </div>

                <div className="relative z-10">
                  <h4 className={`text-2xl font-bold mb-1 ${item.textColor}`}>{item.title}</h4>
                  <p className={`text-base font-medium opacity-70 ${item.textColor}`}>{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
