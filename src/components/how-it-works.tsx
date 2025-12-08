/**
 * HowItWorks - 三步流程展示组件
 * 展示：发现 → 复制 → 编辑 的完整流程
 */
import { motion } from "framer-motion";
import { Search, MousePointerClick, MessageSquare, ArrowRight } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Search,
    title: "发现模板",
    description: "在 Webflow、Framer、Awwwards 等网站找到你喜欢的设计",
    color: "from-rose-500 to-orange-500",
    bgColor: "bg-rose-50",
    illustration: (
      <div className="relative h-32 bg-gradient-to-br from-gray-50 to-white rounded-lg border border-border/40 p-3 overflow-hidden">
        {/* 模拟搜索结果 */}
        <div className="flex items-center gap-2 mb-3">
          <div className="w-full h-6 bg-gray-100 rounded-lg flex items-center px-2">
            <Search className="w-3 h-3 text-gray-400" />
            <span className="ml-1 text-[10px] text-gray-400">portfolio templates</span>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {[1, 2, 3].map((i) => (
            <div key={i} className={`h-16 rounded-md ${i === 2 ? "ring-2 ring-violet-500 bg-violet-50" : "bg-gray-100"}`} />
          ))}
        </div>
        {/* 选中高亮 */}
        <motion.div
          animate={{ scale: [1, 1.02, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute top-[52px] left-[calc(33.33%+8px)] w-[calc(33.33%-8px)] h-16 border-2 border-violet-500 rounded-md pointer-events-none"
        />
      </div>
    )
  },
  {
    number: "02",
    icon: MousePointerClick,
    title: "一键复制",
    description: "点击浏览器中的 Step1 插件按钮，整个页面瞬间复制",
    color: "from-violet-500 to-purple-500",
    bgColor: "bg-violet-50",
    illustration: (
      <div className="relative h-32 bg-gradient-to-br from-gray-50 to-white rounded-lg border border-border/40 p-3 overflow-hidden">
        {/* 模拟浏览器 */}
        <div className="flex items-center gap-1.5 mb-2">
          <div className="flex gap-1">
            <div className="w-2 h-2 rounded-full bg-red-400" />
            <div className="w-2 h-2 rounded-full bg-yellow-400" />
            <div className="w-2 h-2 rounded-full bg-green-400" />
          </div>
          <div className="flex-1 h-4 bg-gray-100 rounded mx-2" />
          {/* 插件按钮 */}
          <motion.div
            animate={{ scale: [1, 1.3, 1], backgroundColor: ["#E5E7EB", "#7C3AED", "#E5E7EB"] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-5 h-5 rounded bg-gray-200 flex items-center justify-center"
          >
            <div className="w-2.5 h-2.5 border-2 border-current rounded-sm" />
          </motion.div>
        </div>
        {/* 页面内容 */}
        <div className="space-y-1.5">
          <div className="w-3/4 h-3 bg-gray-200 rounded" />
          <div className="w-full h-2 bg-gray-100 rounded" />
          <div className="w-5/6 h-2 bg-gray-100 rounded" />
        </div>
        {/* 复制动画 */}
        <motion.div
          animate={{ opacity: [0, 1, 0], y: [-10, 0, -10] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-violet-500 text-white text-[10px] px-2 py-1 rounded-full font-medium"
        >
          Copying...
        </motion.div>
      </div>
    )
  },
  {
    number: "03",
    icon: MessageSquare,
    title: "对话编辑",
    description: "在 Step1 编辑器中，用自然语言替换内容：\"把名字改成...\"",
    color: "from-emerald-500 to-teal-500",
    bgColor: "bg-emerald-50",
    illustration: (
      <div className="relative h-32 bg-gradient-to-br from-gray-50 to-white rounded-lg border border-border/40 overflow-hidden">
        {/* 模拟编辑器 */}
        <div className="flex h-full">
          {/* 对话区 */}
          <div className="w-2/5 border-r border-border/40 p-2 bg-gray-50/50">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="bg-violet-500 text-white text-[8px] p-1.5 rounded-md rounded-br-none mb-1.5 ml-2"
            >
              把头像换成这张
            </motion.div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5, duration: 0.5 }}
              className="bg-white text-[8px] p-1.5 rounded-md rounded-bl-none mr-2 border border-border/60"
            >
              <span className="text-emerald-500">✓</span> 已更新头像
            </motion.div>
          </div>
          {/* 预览区 */}
          <div className="flex-1 p-2">
            <div className="flex items-center gap-1.5 mb-2">
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ delay: 1.8, duration: 0.3, repeat: Infinity, repeatDelay: 5 }}
                className="w-6 h-6 rounded-full bg-gradient-to-br from-violet-400 to-fuchsia-400"
              />
              <div className="space-y-1">
                <div className="w-12 h-2 bg-gray-200 rounded" />
                <div className="w-8 h-1.5 bg-gray-100 rounded" />
              </div>
            </div>
            <div className="space-y-1">
              <div className="w-full h-1.5 bg-gray-100 rounded" />
              <div className="w-3/4 h-1.5 bg-gray-100 rounded" />
            </div>
          </div>
        </div>
      </div>
    )
  }
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 lg:py-32 bg-background">
      <div className="container-width">
        {/* 标题 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
            如何使用 Step1
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            只需三步，将任意网站变成你的专属页面
          </p>
        </motion.div>

        {/* 三步流程 */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="relative"
            >
              {/* 连接线 */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-20 left-full w-full z-0">
                  <div className="flex items-center justify-center h-0.5">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: "80%" }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: 0.5 + index * 0.2 }}
                      className="h-full bg-gradient-to-r from-border to-border/0"
                    />
                    <ArrowRight className="w-4 h-4 text-muted-foreground/30 -ml-2" />
                  </div>
                </div>
              )}

              {/* 卡片 */}
              <div className="relative bg-white rounded-2xl border border-border/60 p-6 hover:shadow-lg transition-shadow duration-300">
                {/* 步骤编号 */}
                <div className={`inline-flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br ${step.color} text-white font-bold text-sm mb-4`}>
                  {step.number}
                </div>

                {/* 图标和标题 */}
                <div className="flex items-center gap-3 mb-3">
                  <div className={`w-10 h-10 rounded-lg ${step.bgColor} flex items-center justify-center`}>
                    <step.icon className="w-5 h-5 text-foreground" />
                  </div>
                  <h3 className="text-xl font-semibold">{step.title}</h3>
                </div>

                {/* 描述 */}
                <p className="text-muted-foreground text-sm leading-relaxed mb-5">
                  {step.description}
                </p>

                {/* 插图 */}
                {step.illustration}
              </div>
            </motion.div>
          ))}
        </div>

        {/* 底部 CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-16"
        >
          <p className="text-muted-foreground mb-4">
            准备好开始了吗？
          </p>
          <a
            href="#"
            className="inline-flex items-center gap-2 text-violet-600 font-medium hover:text-violet-700 transition-colors"
          >
            安装 Chrome 插件开始使用
            <ArrowRight className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
