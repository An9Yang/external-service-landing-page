/**
 * Step1 Landing Page - 新设计
 * 核心价值：Clone any website. Make it yours.
 *
 * 页面结构：
 * 1. Hero - 主标题 + 浏览器动画展示
 * 2. How It Works - 三步流程
 * 3. Template Sources - 推荐模板来源
 * 4. Features - AI 编辑能力
 * 5. Final CTA - Chrome 插件下载
 * 6. Footer
 */
import { Header } from "@/components/header";
import { HeroSection } from "@/components/hero-section";
import { HowItWorks } from "@/components/how-it-works";
import { TemplateSources } from "@/components/template-sources";
import { FeaturesSection } from "@/components/features-section";
import { FinalCTA } from "@/components/final-cta";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-sans antialiased selection:bg-violet-500/10">
      {/* Navigation */}
      <Header />

      <main className="overflow-hidden">
        {/* Hero Section - 主标题 + 浏览器动画 */}
        <HeroSection />

        {/* How It Works - 三步流程展示 */}
        <HowItWorks />

        {/* Template Sources - 推荐模板来源 */}
        <TemplateSources />

        {/* Core Features - AI 编辑能力 */}
        <FeaturesSection />

        {/* Final Call to Action - Chrome 插件下载 */}
        <FinalCTA />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
