/**
 * Step1 Header Component - Modern SaaS Design
 */
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { Menu } from "lucide-react";
import { useState, useEffect } from "react";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-transparent",
        isScrolled ? "bg-white/80 backdrop-blur-md border-border/40 shadow-sm py-3" : "bg-transparent py-5"
      )}
    >
      <div className="container-width">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="/" className="group flex items-center gap-2 relative z-50">
            <Logo />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 bg-secondary/50 backdrop-blur-sm px-2 py-1.5 rounded-full border border-white/10 shadow-sm">
            {[
              { label: "Features", href: "#features" },
              { label: "Showcase", href: "#showcase" },
              { label: "Pricing", href: "#pricing" }
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-white px-4 py-1.5 rounded-full transition-all duration-200"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Button variant="ghost" className="text-sm font-medium hover:bg-secondary/80">
              Sign In
            </Button>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/20 rounded-full px-6 transition-all duration-200 hover:-translate-y-0.5">
              Get Started
            </Button>
          </div>

          {/* Mobile Menu */}
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon" className="h-10 w-10 rounded-full hover:bg-secondary">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[360px] p-0">
              <div className="flex flex-col h-full bg-background">
                <div className="p-6 border-b">
                  <Logo />
                </div>
                <nav className="flex-1 flex flex-col p-6 gap-2">
                  {[
                    { label: "Features", href: "#features" },
                    { label: "Showcase", href: "#showcase" },
                    { label: "Pricing", href: "#pricing" }
                  ].map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      className="flex items-center h-12 px-4 rounded-xl text-lg font-medium text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {item.label}
                    </a>
                  ))}
                </nav>
                <div className="p-6 border-t space-y-3 bg-secondary/30">
                  <Button variant="outline" className="w-full h-11 rounded-xl bg-background hover:bg-secondary" onClick={() => setIsMobileMenuOpen(false)}>
                    Sign In
                  </Button>
                  <Button className="w-full h-11 rounded-xl bg-primary text-primary-foreground shadow-lg shadow-primary/20" onClick={() => setIsMobileMenuOpen(false)}>
                    Get Started
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}