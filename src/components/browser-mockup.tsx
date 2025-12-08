/**
 * BrowserMockup - 模拟浏览器窗口组件
 * 用于展示网页复制流程的动画演示
 */
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { Puzzle, MousePointer2, Sparkles } from "lucide-react";

// 动画阶段
type AnimationStage = "browsing" | "clicking" | "copying" | "editing";

interface BrowserMockupProps {
  autoPlay?: boolean;
  className?: string;
}

export function BrowserMockup({ autoPlay = true, className = "" }: BrowserMockupProps) {
  const [stage, setStage] = useState<AnimationStage>("browsing");
  const [showCursor, setShowCursor] = useState(false);

  // 自动播放动画循环
  useEffect(() => {
    if (!autoPlay) return;

    const stages: AnimationStage[] = ["browsing", "clicking", "copying", "editing"];
    const durations = [3000, 1500, 2000, 4000]; // 每个阶段持续时间

    let currentIndex = 0;

    const runAnimation = () => {
      setStage(stages[currentIndex]);
      if (stages[currentIndex] === "clicking") {
        setShowCursor(true);
      } else if (stages[currentIndex] === "copying") {
        setShowCursor(false);
      }

      currentIndex = (currentIndex + 1) % stages.length;
    };

    runAnimation();

    let timeout: NodeJS.Timeout;
    const scheduleNext = (index: number) => {
      timeout = setTimeout(() => {
        runAnimation();
        scheduleNext((index + 1) % stages.length);
      }, durations[index]);
    };

    scheduleNext(0);

    return () => clearTimeout(timeout);
  }, [autoPlay]);

  return (
    <div className={`relative ${className}`}>
      {/* 浏览器窗口外框 */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="relative bg-white rounded-xl shadow-2xl border border-border/40 overflow-hidden"
      >
        {/* 浏览器顶栏 */}
        <div className="flex items-center gap-2 px-4 py-3 bg-gray-50/80 border-b border-border/40">
          {/* 窗口控制按钮 */}
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-400" />
            <div className="w-3 h-3 rounded-full bg-yellow-400" />
            <div className="w-3 h-3 rounded-full bg-green-400" />
          </div>

          {/* 地址栏 */}
          <div className="flex-1 mx-4">
            <div className="flex items-center gap-2 bg-white rounded-lg px-3 py-1.5 border border-border/60">
              <div className="w-4 h-4 rounded bg-gray-200" />
              <AnimatePresence mode="wait">
                <motion.span
                  key={stage}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-sm text-muted-foreground truncate"
                >
                  {stage === "editing"
                    ? "step1.app/editor"
                    : "framer.com/templates/portfolio"}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>

          {/* Step1 插件图标 */}
          <motion.div
            animate={{
              scale: stage === "clicking" ? [1, 1.2, 1] : 1,
              backgroundColor: stage === "clicking" ? "#7C3AED" : "#E5E7EB"
            }}
            transition={{ duration: 0.3 }}
            className="relative w-8 h-8 rounded-lg flex items-center justify-center cursor-pointer"
          >
            <Puzzle className={`w-4 h-4 ${stage === "clicking" ? "text-white" : "text-gray-500"}`} />

            {/* 点击高亮效果 */}
            {stage === "clicking" && (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1.5, opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0 rounded-lg bg-violet-500"
              />
            )}
          </motion.div>
        </div>

        {/* 浏览器内容区域 */}
        <div className="relative h-[280px] md:h-[340px] bg-gradient-to-br from-gray-50 to-white overflow-hidden">
          <AnimatePresence mode="wait">
            {/* 阶段 1 & 2: 模板网站预览 */}
            {(stage === "browsing" || stage === "clicking") && (
              <motion.div
                key="template"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="absolute inset-0 p-6"
              >
                {/* 模拟的 Portfolio 模板 */}
                <div className="h-full flex flex-col">
                  {/* 模板头部 */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-violet-400 to-fuchsia-400" />
                      <div>
                        <div className="w-24 h-4 bg-gray-200 rounded mb-1" />
                        <div className="w-16 h-3 bg-gray-100 rounded" />
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <div className="w-16 h-8 bg-gray-100 rounded-lg" />
                      <div className="w-16 h-8 bg-violet-500 rounded-lg" />
                    </div>
                  </div>

                  {/* 模板主内容 */}
                  <div className="flex-1 grid grid-cols-2 gap-4">
                    <div className="space-y-3">
                      <div className="w-3/4 h-6 bg-gray-200 rounded" />
                      <div className="w-full h-3 bg-gray-100 rounded" />
                      <div className="w-5/6 h-3 bg-gray-100 rounded" />
                      <div className="w-2/3 h-3 bg-gray-100 rounded" />
                      <div className="mt-4 flex gap-2">
                        <div className="w-20 h-8 bg-violet-500 rounded-lg" />
                        <div className="w-20 h-8 bg-gray-100 rounded-lg" />
                      </div>
                    </div>
                    <div className="bg-gradient-to-br from-violet-100 to-fuchsia-100 rounded-xl" />
                  </div>
                </div>

                {/* 模板标签 */}
                <div className="absolute top-4 right-4 bg-violet-500 text-white text-xs px-2 py-1 rounded-full">
                  Portfolio Template
                </div>
              </motion.div>
            )}

            {/* 阶段 3: 复制中动画 */}
            {stage === "copying" && (
              <motion.div
                key="copying"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 flex items-center justify-center bg-white"
              >
                <div className="text-center">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="w-12 h-12 mx-auto mb-4 border-3 border-violet-200 border-t-violet-500 rounded-full"
                  />
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-sm font-medium text-muted-foreground"
                  >
                    正在复制页面...
                  </motion.p>
                </div>
              </motion.div>
            )}

            {/* 阶段 4: Step1 编辑器界面 */}
            {stage === "editing" && (
              <motion.div
                key="editor"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0 flex"
              >
                {/* 左侧：对话区 */}
                <div className="w-2/5 border-r border-border/40 bg-gray-50/50 p-4 flex flex-col">
                  <div className="text-xs font-medium text-muted-foreground mb-3">AI 对话</div>

                  {/* 对话消息 */}
                  <div className="flex-1 space-y-3 overflow-hidden">
                    {/* 用户消息 */}
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                      className="bg-violet-500 text-white text-xs p-2 rounded-lg rounded-br-none ml-4"
                    >
                      把名字改成"张小明"
                    </motion.div>

                    {/* AI 回复 */}
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.8 }}
                      className="bg-white text-xs p-2 rounded-lg rounded-bl-none mr-4 border border-border/60"
                    >
                      <div className="flex items-center gap-1 text-violet-500 mb-1">
                        <Sparkles className="w-3 h-3" />
                        <span className="font-medium">已完成</span>
                      </div>
                      名字已更新为"张小明"
                    </motion.div>

                    {/* 用户消息 2 */}
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1.5 }}
                      className="bg-violet-500 text-white text-xs p-2 rounded-lg rounded-br-none ml-4"
                    >
                      头像换成这张照片
                    </motion.div>
                  </div>

                  {/* 输入框 */}
                  <div className="mt-3 flex items-center gap-2 bg-white rounded-lg border border-border/60 px-2 py-1.5">
                    <div className="flex-1 text-xs text-muted-foreground/50">输入修改指令...</div>
                    <div className="w-5 h-5 bg-violet-500 rounded flex items-center justify-center">
                      <motion.div
                        animate={{ x: [0, 2, 0] }}
                        transition={{ duration: 0.5, repeat: Infinity }}
                        className="w-2 h-2 border-r border-b border-white rotate-[-45deg]"
                      />
                    </div>
                  </div>
                </div>

                {/* 右侧：预览区 */}
                <div className="flex-1 p-4 bg-white">
                  <div className="text-xs font-medium text-muted-foreground mb-3">实时预览</div>

                  {/* 简化的预览内容 */}
                  <div className="h-full flex flex-col">
                    <div className="flex items-center gap-3 mb-4">
                      <motion.div
                        className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-400 to-fuchsia-400"
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ delay: 1.8, duration: 0.3 }}
                      />
                      <div>
                        <motion.div
                          initial={{ width: "4rem" }}
                          animate={{
                            backgroundColor: ["#E5E7EB", "#7C3AED", "#E5E7EB"]
                          }}
                          transition={{ delay: 0.5, duration: 0.5 }}
                          className="h-3 bg-gray-200 rounded mb-1 overflow-hidden"
                        >
                          <motion.span
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.8 }}
                            className="text-[8px] font-medium text-gray-700"
                          >
                            张小明
                          </motion.span>
                        </motion.div>
                        <div className="w-12 h-2 bg-gray-100 rounded" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="w-3/4 h-4 bg-gray-200 rounded" />
                      <div className="w-full h-2 bg-gray-100 rounded" />
                      <div className="w-5/6 h-2 bg-gray-100 rounded" />
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* 鼠标指针动画 */}
          {showCursor && (
            <motion.div
              initial={{ x: "50%", y: "50%", opacity: 0 }}
              animate={{
                x: "calc(100% - 60px)",
                y: "24px",
                opacity: 1
              }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
              className="absolute pointer-events-none z-50"
            >
              <MousePointer2 className="w-6 h-6 text-gray-800 fill-white drop-shadow-lg" />
            </motion.div>
          )}
        </div>
      </motion.div>

      {/* 阶段指示器 */}
      <div className="flex items-center justify-center gap-2 mt-6">
        {[
          { key: "browsing", label: "浏览模板" },
          { key: "clicking", label: "点击复制" },
          { key: "copying", label: "页面复制中" },
          { key: "editing", label: "对话编辑" }
        ].map((item, index) => (
          <div key={item.key} className="flex items-center">
            <motion.div
              animate={{
                backgroundColor: stage === item.key ? "#7C3AED" : "#E5E7EB",
                scale: stage === item.key ? 1.1 : 1
              }}
              className="w-2 h-2 rounded-full"
            />
            <span className={`ml-1.5 text-xs ${
              stage === item.key ? "text-violet-600 font-medium" : "text-muted-foreground"
            }`}>
              {item.label}
            </span>
            {index < 3 && (
              <div className="w-8 h-px bg-border mx-2" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
