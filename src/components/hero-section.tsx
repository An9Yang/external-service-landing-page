/**
 * Step1 Hero Section - 新设计
 * 核心信息：Clone any website. Make it yours.
 * 展示浏览器窗口动画演示复制流程
 */
import { motion } from "framer-motion";
import { ChevronDown, Users, Zap, Shield } from "lucide-react";
import { BrowserMockup } from "./browser-mockup";
import { ChromeCTA } from "./chrome-cta";

const stats = [
  { icon: Users, value: "2,000+", label: "用户" },
  { icon: Zap, value: "10秒", label: "复制速度" },
  { icon: Shield, value: "100%", label: "样式还原" }
];

export function HeroSection() {
  const scrollToHowItWorks = () => {
    const element = document.getElementById("how-it-works");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-background overflow-hidden">
      {/* 背景装饰 */}
      <div className="absolute inset-0 bg-dot-pattern opacity-[0.3]" />
      <div className="absolute inset-0 bg-gradient-to-b from-violet-50/50 via-background to-background pointer-events-none" />

      {/* 左上角装饰光晕 */}
      <div className="absolute -top-40 -left-40 w-80 h-80 bg-violet-200/30 rounded-full blur-3xl" />
      <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-fuchsia-200/20 rounded-full blur-3xl" />

      <div className="container-width relative z-10 pt-24 pb-16 lg:pt-32 lg:pb-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* 左侧：文案和 CTA */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center lg:text-left"
          >
            {/* 标签 */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 bg-violet-100 rounded-full mb-6"
            >
              <div className="w-2 h-2 bg-violet-500 rounded-full animate-pulse" />
              <span className="text-sm font-medium text-violet-700">Chrome 插件现已上线</span>
            </motion.div>

            {/* 主标题 */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] mb-6"
            >
              <span className="text-foreground">Clone any website.</span>
              <br />
              <span className="bg-gradient-to-r from-violet-600 to-fuchsia-600 bg-clip-text text-transparent">
                Make it yours.
              </span>
            </motion.h1>

            {/* 副标题 */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0 leading-relaxed mb-8"
            >
              发现喜欢的网站设计？安装我们的 Chrome 插件，一键复制整个页面。
              然后通过 AI 对话，轻松替换成你自己的内容。
            </motion.p>

            {/* CTA 按钮 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex justify-center lg:justify-start"
            >
              <ChromeCTA />
            </motion.div>

            {/* 数据统计 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex items-center justify-center lg:justify-start gap-8 mt-10 pt-10 border-t border-border/40"
            >
              {stats.map((stat, index) => (
                <div key={stat.label} className="flex items-center gap-2">
                  <stat.icon className="w-5 h-5 text-violet-500" />
                  <div>
                    <div className="text-lg font-bold text-foreground">{stat.value}</div>
                    <div className="text-xs text-muted-foreground">{stat.label}</div>
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* 右侧：浏览器模拟动画 */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="relative"
          >
            <BrowserMockup autoPlay className="w-full max-w-2xl mx-auto" />
          </motion.div>
        </div>
      </div>

      {/* 滚动指示器 */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 cursor-pointer"
        onClick={scrollToHowItWorks}
      >
        <div className="flex flex-col items-center gap-2 text-muted-foreground/40 hover:text-foreground/60 transition-colors">
          <span className="text-xs uppercase tracking-widest font-medium">了解更多</span>
          <ChevronDown className="w-5 h-5 animate-bounce" />
        </div>
      </motion.div>
    </section>
  );
}
