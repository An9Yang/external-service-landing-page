/**
 * Features Section - AI 编辑能力展示
 * 展示 Step1 的核心功能：智能识别、对话编辑、一键发布
 */
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import {
  Scan,
  MessageSquare,
  Rocket,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Image,
  Type,
  Link2
} from "lucide-react";

export function FeaturesSection() {
  const features = [
    {
      badge: "智能识别",
      title: "AI 自动识别页面元素",
      description: "Step1 的 AI 能够智能识别页面上的所有元素——文字、图片、链接、按钮，让你可以精准地修改任何内容。",
      points: ["自动识别文字和图片", "智能分析页面结构", "保持原有设计风格"],
      icon: Scan,
      imageSide: "right",
      gradient: "from-violet-500/10 via-purple-500/5 to-transparent",
      mockup: (
        <div className="w-full h-full bg-background rounded-xl shadow-2xl border border-border/50 p-6 relative overflow-hidden">
          {/* 模拟页面元素识别 */}
          <div className="space-y-4">
            {/* 识别的头像 */}
            <div className="flex items-center gap-4">
              <motion.div
                animate={{ boxShadow: ["0 0 0 0 rgba(124, 58, 237, 0)", "0 0 0 8px rgba(124, 58, 237, 0.3)", "0 0 0 0 rgba(124, 58, 237, 0)"] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-16 h-16 rounded-full bg-gradient-to-br from-violet-400 to-fuchsia-400 relative"
              >
                <div className="absolute -top-1 -right-1 bg-violet-500 text-white text-[8px] px-1.5 py-0.5 rounded-full flex items-center gap-0.5">
                  <Image className="w-2 h-2" /> 图片
                </div>
              </motion.div>
              <div className="space-y-2">
                <motion.div
                  animate={{ boxShadow: ["0 0 0 0 rgba(59, 130, 246, 0)", "0 0 0 4px rgba(59, 130, 246, 0.3)", "0 0 0 0 rgba(59, 130, 246, 0)"] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                  className="h-5 w-32 bg-gray-200 rounded relative"
                >
                  <div className="absolute -top-1 -right-1 bg-blue-500 text-white text-[8px] px-1.5 py-0.5 rounded-full flex items-center gap-0.5">
                    <Type className="w-2 h-2" /> 标题
                  </div>
                </motion.div>
                <div className="h-3 w-24 bg-gray-100 rounded" />
              </div>
            </div>

            {/* 识别的文字段落 */}
            <div className="space-y-2">
              <motion.div
                animate={{ boxShadow: ["0 0 0 0 rgba(59, 130, 246, 0)", "0 0 0 4px rgba(59, 130, 246, 0.2)", "0 0 0 0 rgba(59, 130, 246, 0)"] }}
                transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                className="h-3 w-full bg-gray-100 rounded"
              />
              <div className="h-3 w-5/6 bg-gray-100 rounded" />
              <div className="h-3 w-4/6 bg-gray-100 rounded" />
            </div>

            {/* 识别的按钮 */}
            <div className="flex gap-3">
              <motion.div
                animate={{ boxShadow: ["0 0 0 0 rgba(16, 185, 129, 0)", "0 0 0 4px rgba(16, 185, 129, 0.3)", "0 0 0 0 rgba(16, 185, 129, 0)"] }}
                transition={{ duration: 2, repeat: Infinity, delay: 1.5 }}
                className="h-10 w-28 bg-violet-500 rounded-lg relative"
              >
                <div className="absolute -top-1 -right-1 bg-emerald-500 text-white text-[8px] px-1.5 py-0.5 rounded-full flex items-center gap-0.5">
                  <Link2 className="w-2 h-2" /> 按钮
                </div>
              </motion.div>
              <div className="h-10 w-28 bg-gray-100 rounded-lg" />
            </div>
          </div>

          {/* AI 分析提示 */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="absolute bottom-4 left-4 right-4 bg-violet-50 border border-violet-200 rounded-lg p-3"
          >
            <div className="flex items-center gap-2 text-sm text-violet-700">
              <Sparkles className="w-4 h-4" />
              <span className="font-medium">已识别 12 个可编辑元素</span>
            </div>
          </motion.div>
        </div>
      )
    },
    {
      badge: "对话编辑",
      title: "用自然语言修改内容",
      description: "不需要学习任何工具，只需要用日常语言告诉 AI 你想要什么改变。\"把名字改成张三\"、\"换一张更专业的头像\"——就这么简单。",
      points: ["自然语言理解", "实时预览修改效果", "支持批量修改操作"],
      icon: MessageSquare,
      imageSide: "left",
      gradient: "from-emerald-500/10 via-teal-500/5 to-transparent",
      mockup: (
        <div className="w-full h-full bg-background rounded-xl shadow-2xl border border-border/50 overflow-hidden flex">
          {/* 对话区 */}
          <div className="w-1/2 border-r border-border/40 bg-gray-50/50 p-4 flex flex-col">
            <div className="text-xs font-medium text-muted-foreground mb-3 flex items-center gap-1.5">
              <MessageSquare className="w-3.5 h-3.5" />
              AI 对话
            </div>

            <div className="flex-1 space-y-3 overflow-hidden">
              {/* 对话历史 */}
              <motion.div
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-violet-500 text-white text-xs p-2.5 rounded-xl rounded-br-none ml-6"
              >
                把介绍改成"资深前端工程师，专注于 React 生态"
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 }}
                className="bg-white text-xs p-2.5 rounded-xl rounded-bl-none mr-6 border border-border/60"
              >
                <div className="flex items-center gap-1.5 text-emerald-600 mb-1">
                  <CheckCircle2 className="w-3 h-3" />
                  <span className="font-medium">已完成</span>
                </div>
                介绍已更新为您指定的内容
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.2 }}
                className="bg-violet-500 text-white text-xs p-2.5 rounded-xl rounded-br-none ml-6"
              >
                头像换成这张 📷
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.7 }}
                className="bg-white text-xs p-2.5 rounded-xl rounded-bl-none mr-6 border border-border/60"
              >
                <div className="flex items-center gap-1.5 text-emerald-600 mb-1">
                  <CheckCircle2 className="w-3 h-3" />
                  <span className="font-medium">已完成</span>
                </div>
                头像已替换
              </motion.div>
            </div>

            {/* 输入框 */}
            <div className="mt-3 flex items-center gap-2 bg-white rounded-xl border border-border/60 px-3 py-2">
              <input
                type="text"
                placeholder="输入修改指令..."
                className="flex-1 text-xs bg-transparent outline-none"
                disabled
              />
              <div className="w-6 h-6 bg-violet-500 rounded-lg flex items-center justify-center">
                <ArrowRight className="w-3 h-3 text-white" />
              </div>
            </div>
          </div>

          {/* 预览区 */}
          <div className="flex-1 p-4 bg-white">
            <div className="text-xs font-medium text-muted-foreground mb-3">实时预览</div>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <motion.div
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ delay: 2, duration: 0.3 }}
                  className="w-14 h-14 rounded-full bg-gradient-to-br from-violet-400 to-fuchsia-400"
                />
                <div className="space-y-1.5">
                  <div className="h-4 w-24 bg-gray-200 rounded" />
                  <motion.div
                    initial={{ backgroundColor: "#F3F4F6" }}
                    animate={{ backgroundColor: ["#F3F4F6", "#DDD6FE", "#F3F4F6"] }}
                    transition={{ delay: 0.8, duration: 0.5 }}
                    className="h-3 w-40 rounded text-[9px] text-gray-600 flex items-center"
                  >
                    资深前端工程师
                  </motion.div>
                </div>
              </div>
              <div className="space-y-2">
                <div className="h-3 w-full bg-gray-100 rounded" />
                <div className="h-3 w-5/6 bg-gray-100 rounded" />
                <div className="h-3 w-4/6 bg-gray-100 rounded" />
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      badge: "一键发布",
      title: "编辑完成，立即上线",
      description: "满意你的修改后，一键即可发布。我们会为你生成一个独立的网址，你可以直接分享给任何人。",
      points: ["免费托管服务", "独立域名支持", "全球 CDN 加速"],
      icon: Rocket,
      imageSide: "right",
      gradient: "from-orange-500/10 via-amber-500/5 to-transparent",
      mockup: (
        <div className="w-full h-full bg-background rounded-xl shadow-2xl border border-border/50 p-6 relative overflow-hidden">
          {/* 发布成功界面 */}
          <div className="text-center space-y-6">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", delay: 0.2 }}
              className="w-20 h-20 mx-auto bg-emerald-100 rounded-full flex items-center justify-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.5 }}
              >
                <CheckCircle2 className="w-10 h-10 text-emerald-600" />
              </motion.div>
            </motion.div>

            <div>
              <motion.h4
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="text-xl font-bold mb-2"
              >
                发布成功!
              </motion.h4>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="text-sm text-muted-foreground"
              >
                你的网站已上线
              </motion.p>
            </div>

            {/* 网址展示 */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="bg-gray-50 border border-border/60 rounded-xl p-4"
            >
              <div className="text-xs text-muted-foreground mb-2">你的网站地址</div>
              <div className="flex items-center gap-2 bg-white border border-border/60 rounded-lg px-3 py-2">
                <div className="w-4 h-4 rounded bg-emerald-100 flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-emerald-500" />
                </div>
                <span className="text-sm font-mono text-foreground flex-1">zhangsan.step1.app</span>
                <Button variant="ghost" size="sm" className="h-7 px-2 text-xs">
                  复制
                </Button>
              </div>
            </motion.div>

            {/* 分享按钮 */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
              className="flex justify-center gap-3"
            >
              <Button variant="outline" size="sm" className="rounded-lg">
                分享到微信
              </Button>
              <Button variant="outline" size="sm" className="rounded-lg">
                分享到微博
              </Button>
            </motion.div>
          </div>
        </div>
      )
    }
  ];

  return (
    <section id="features" className="py-24 lg:py-32 bg-background relative overflow-hidden">
      <div className="container-width">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <Badge variant="outline" className="mb-6 px-4 py-1.5 text-sm font-normal">
            核心功能
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-6 tracking-tight">
            AI 驱动的网页编辑体验
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            无需设计技能，无需编程知识，用对话的方式定制你的专属网站
          </p>
        </motion.div>

        <div className="space-y-32">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.6 }}
              className={`flex flex-col ${
                feature.imageSide === "left" ? "lg:flex-row-reverse" : "lg:flex-row"
              } gap-12 lg:gap-20 items-center`}
            >
              {/* 文字内容 */}
              <div className="flex-1 space-y-8">
                <div className="space-y-4">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-violet-100 text-violet-600">
                    <feature.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold tracking-tight">{feature.title}</h3>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>

                <ul className="space-y-4">
                  {feature.points.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-base">
                      <CheckCircle2 className="w-5 h-5 text-violet-500 mt-0.5 flex-shrink-0" />
                      <span className="text-foreground/80">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 视觉内容 */}
              <div className="flex-1 w-full">
                <div className={`relative aspect-[4/3] rounded-2xl overflow-hidden p-6 lg:p-8 bg-gradient-to-br ${feature.gradient}`}>
                  <div className="w-full h-full">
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
