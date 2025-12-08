/**
 * ChromeCTA - Chrome 插件下载按钮组件
 * 主要用于 Hero 和 Final CTA 区域
 */
import { motion } from "framer-motion";
import { Puzzle, Play, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ChromeCTAProps {
  variant?: "primary" | "secondary";
  showDemo?: boolean;
  className?: string;
}

export function ChromeCTA({
  variant = "primary",
  showDemo = true,
  className = ""
}: ChromeCTAProps) {
  const handleInstallClick = () => {
    // TODO: 替换为实际的 Chrome Web Store 链接
    window.open("https://chrome.google.com/webstore", "_blank");
  };

  const handleDemoClick = () => {
    // TODO: 替换为实际的演示视频链接或打开演示模态框
    const demoSection = document.getElementById("how-it-works");
    if (demoSection) {
      demoSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className={`flex flex-col sm:flex-row items-center gap-4 ${className}`}>
      {/* 主按钮：安装 Chrome 插件 */}
      <motion.div
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <Button
          onClick={handleInstallClick}
          size="lg"
          className={`
            relative overflow-hidden group
            ${variant === "primary"
              ? "bg-gradient-to-r from-violet-600 to-violet-500 hover:from-violet-700 hover:to-violet-600 text-white shadow-lg shadow-violet-500/25"
              : "bg-white text-violet-600 border-2 border-violet-200 hover:border-violet-300 hover:bg-violet-50"
            }
            h-12 px-6 rounded-xl font-semibold text-base
          `}
        >
          {/* Chrome 图标 */}
          <div className="flex items-center gap-2.5">
            <div className={`
              w-6 h-6 rounded-lg flex items-center justify-center
              ${variant === "primary" ? "bg-white/20" : "bg-violet-100"}
            `}>
              <Puzzle className={`w-4 h-4 ${variant === "primary" ? "text-white" : "text-violet-600"}`} />
            </div>
            <span>安装 Chrome 插件</span>
            <ExternalLink className="w-4 h-4 opacity-60 group-hover:opacity-100 transition-opacity" />
          </div>

          {/* 闪光效果 */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12"
            initial={{ x: "-100%" }}
            whileHover={{ x: "100%" }}
            transition={{ duration: 0.6 }}
          />
        </Button>
      </motion.div>

      {/* 次按钮：观看演示 */}
      {showDemo && (
        <motion.div
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <Button
            onClick={handleDemoClick}
            variant="ghost"
            size="lg"
            className="h-12 px-6 rounded-xl font-medium text-base text-muted-foreground hover:text-foreground hover:bg-muted/50"
          >
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                <Play className="w-4 h-4 ml-0.5" />
              </div>
              <span>观看 30 秒演示</span>
            </div>
          </Button>
        </motion.div>
      )}
    </div>
  );
}

/**
 * ChromeCTACompact - 紧凑版 Chrome 插件下载按钮
 * 用于 Header 或其他空间有限的地方
 */
export function ChromeCTACompact({ className = "" }: { className?: string }) {
  const handleInstallClick = () => {
    window.open("https://chrome.google.com/webstore", "_blank");
  };

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <Button
        onClick={handleInstallClick}
        size="sm"
        className={`
          bg-violet-600 hover:bg-violet-700 text-white
          h-9 px-4 rounded-lg font-medium text-sm
          ${className}
        `}
      >
        <Puzzle className="w-4 h-4 mr-1.5" />
        安装插件
      </Button>
    </motion.div>
  );
}
