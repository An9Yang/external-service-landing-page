/**
 * TemplateSources - 推荐模板来源展示
 * 展示用户可以从哪些网站找到模板
 */
import { motion } from "framer-motion";
import { ExternalLink, Sparkles } from "lucide-react";

const sources = [
  {
    name: "Webflow",
    description: "专业级网站模板",
    url: "https://webflow.com/templates",
    color: "from-blue-500 to-blue-600",
    bgColor: "bg-blue-50",
    templates: ["Portfolio", "Agency", "SaaS"]
  },
  {
    name: "Framer",
    description: "设计师首选模板",
    url: "https://framer.com/templates",
    color: "from-violet-500 to-purple-600",
    bgColor: "bg-violet-50",
    templates: ["个人主页", "作品集", "博客"]
  },
  {
    name: "Awwwards",
    description: "获奖网站灵感",
    url: "https://awwwards.com",
    color: "from-amber-500 to-orange-600",
    bgColor: "bg-amber-50",
    templates: ["创意", "品牌", "互动"]
  },
  {
    name: "Dribbble",
    description: "设计社区精选",
    url: "https://dribbble.com",
    color: "from-pink-500 to-rose-600",
    bgColor: "bg-pink-50",
    templates: ["UI 设计", "着陆页", "仪表盘"]
  }
];

const useCases = [
  {
    title: "个人作品集",
    description: "展示你的项目和技能",
    icon: "👤"
  },
  {
    title: "公司官网",
    description: "专业的企业形象展示",
    icon: "🏢"
  },
  {
    title: "博客网站",
    description: "分享你的想法和见解",
    icon: "📝"
  },
  {
    title: "产品着陆页",
    description: "推广你的产品或服务",
    icon: "🚀"
  }
];

export function TemplateSources() {
  return (
    <section className="py-24 lg:py-32 bg-muted/30">
      <div className="container-width">
        {/* 标题 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-violet-100 rounded-full mb-4">
            <Sparkles className="w-4 h-4 text-violet-600" />
            <span className="text-sm font-medium text-violet-700">灵感来源</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
            从这些地方找到你的下一个设计
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Step1 支持复制任意网站，这里是一些推荐的高质量模板来源
          </p>
        </motion.div>

        {/* 模板来源卡片 */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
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
              className="group relative bg-white rounded-2xl border border-border/60 p-6 hover:shadow-lg transition-all duration-300"
            >
              {/* 渐变头部 */}
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${source.color} flex items-center justify-center mb-4 shadow-lg shadow-${source.color.split('-')[1]}-500/20`}>
                <span className="text-xl font-bold text-white">{source.name[0]}</span>
              </div>

              {/* 名称和描述 */}
              <h3 className="text-lg font-semibold mb-1 flex items-center gap-2">
                {source.name}
                <ExternalLink className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
              </h3>
              <p className="text-sm text-muted-foreground mb-4">
                {source.description}
              </p>

              {/* 模板类型标签 */}
              <div className="flex flex-wrap gap-1.5">
                {source.templates.map((template) => (
                  <span
                    key={template}
                    className={`text-xs px-2 py-1 rounded-full ${source.bgColor} text-foreground/70`}
                  >
                    {template}
                  </span>
                ))}
              </div>

              {/* Hover 指示器 */}
              <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="text-xs text-muted-foreground">访问 →</div>
              </div>
            </motion.a>
          ))}
        </div>

        {/* 使用场景 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <h3 className="text-2xl font-bold tracking-tight mb-3">
            你可以用 Step1 创建
          </h3>
          <p className="text-muted-foreground">
            无论你需要什么类型的网站，Step1 都能帮你快速实现
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {useCases.map((useCase, index) => (
            <motion.div
              key={useCase.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="bg-white rounded-xl border border-border/60 p-5 text-center hover:shadow-md transition-all"
            >
              <div className="text-3xl mb-3">{useCase.icon}</div>
              <h4 className="font-semibold mb-1">{useCase.title}</h4>
              <p className="text-sm text-muted-foreground">{useCase.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
