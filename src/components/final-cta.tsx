/**
 * Final CTA Section - Chrome 插件下载引导
 * 页面底部的最终行动号召
 */
import { Button } from "@/components/ui/button";
import { Puzzle, ArrowRight, Clock, Sparkles, Globe } from "lucide-react";
import { motion } from "framer-motion";

const benefits = [
  { icon: Clock, text: "3 分钟完成" },
  { icon: Sparkles, text: "AI 智能编辑" },
  { icon: Globe, text: "免费托管" }
];

export function FinalCTA() {
  const handleInstallClick = () => {
    window.open("https://chrome.google.com/webstore", "_blank");
  };

  return (
    <section className="py-24 md:py-32 bg-background border-t border-border/50">
      <div className="container-width">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-[2.5rem] overflow-hidden px-6 py-16 md:px-16 md:py-24 text-center bg-gradient-to-br from-violet-600 via-violet-500 to-fuchsia-500"
        >
          {/* 背景装饰 */}
          <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl translate-x-1/3 translate-y-1/3 pointer-events-none" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/5 to-transparent pointer-events-none" />

          <div className="relative z-10 max-w-3xl mx-auto space-y-8">
            {/* 标签 */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full"
            >
              <Puzzle className="w-4 h-4 text-white" />
              <span className="text-sm font-medium text-white">Chrome 插件</span>
            </motion.div>

            {/* 主标题 */}
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.1]"
            >
              准备好拥有你的
              <br />
              专属网站了吗？
            </motion.h2>

            {/* 副标题 */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto leading-relaxed"
            >
              安装 Step1 Chrome 插件，开始复制你喜欢的网站设计，用 AI 对话快速定制成你自己的版本。
            </motion.p>

            {/* 优势标签 */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="flex flex-wrap items-center justify-center gap-4"
            >
              {benefits.map((benefit) => (
                <div
                  key={benefit.text}
                  className="flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full"
                >
                  <benefit.icon className="w-4 h-4 text-white/80" />
                  <span className="text-sm text-white/90">{benefit.text}</span>
                </div>
              ))}
            </motion.div>

            {/* CTA 按钮 */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
            >
              <Button
                size="lg"
                onClick={handleInstallClick}
                className="w-full sm:w-auto h-14 px-8 rounded-full bg-white text-violet-600 hover:bg-white/90 text-base font-semibold transition-all hover:scale-105 shadow-lg shadow-violet-900/20"
              >
                <Puzzle className="w-5 h-5 mr-2" />
                免费安装 Chrome 插件
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>

              <Button
                variant="outline"
                size="lg"
                className="w-full sm:w-auto h-14 px-8 rounded-full border-white/30 text-white hover:bg-white/10 hover:text-white text-base font-medium"
              >
                查看使用教程
              </Button>
            </motion.div>

            {/* 底部说明 */}
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="text-sm text-white/60"
            >
              完全免费使用 · 无需信用卡 · 支持所有现代浏览器
            </motion.p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
