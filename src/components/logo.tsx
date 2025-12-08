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
        "relative flex items-center justify-center bg-white rounded shadow-sm select-none overflow-hidden p-1.5 border border-slate-200",
        sizeClasses[size]
      )}>
        <img src="/step1-logo.png" alt="Step1" className="w-full h-full object-contain" />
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
