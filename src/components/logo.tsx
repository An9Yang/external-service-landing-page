import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  withText?: boolean;
}

export function Logo({ className, size = "md", withText = true }: LogoProps) {
  const sizeClasses = {
    sm: "w-6 h-6 text-xs",
    md: "w-8 h-8 text-sm",
    lg: "w-10 h-10 text-base"
  };

  const textClasses = {
    sm: "text-base",
    md: "text-lg",
    lg: "text-xl"
  };

  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <div className={cn(
        "relative flex items-center justify-center font-bold text-background bg-foreground rounded shadow-sm select-none overflow-hidden",
        sizeClasses[size]
      )}>
        <span className="relative z-10">S1</span>
        
        {/* Cube-like effects */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent pointer-events-none" />
        <div className="absolute inset-0 border border-white/10 rounded pointer-events-none" />
        <div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-white/5 rotate-45 pointer-events-none" />
      </div>
      
      {withText && (
        <span className={cn(
          "font-semibold tracking-tight text-foreground",
          textClasses[size]
        )}>
          Step1
        </span>
      )}
    </div>
  );
}
