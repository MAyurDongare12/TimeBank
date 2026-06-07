import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface BadgeIconProps {
  icon: LucideIcon;
  variant?: "gold" | "silver" | "bronze" | "default";
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function BadgeIcon({ 
  icon: Icon, 
  variant = "default", 
  size = "md",
  className 
}: BadgeIconProps) {
  const variants = {
    gold: "bg-gold text-white shadow-lg",
    silver: "bg-silver text-white shadow-lg", 
    bronze: "bg-bronze text-white shadow-lg",
    default: "bg-muted text-muted-foreground"
  };
  
  const sizes = {
    sm: "w-6 h-6",
    md: "w-8 h-8", 
    lg: "w-12 h-12"
  };
  
  const iconSizes = {
    sm: "w-3 h-3",
    md: "w-4 h-4",
    lg: "w-6 h-6"
  };

  return (
    <div className={cn(
      "rounded-full flex items-center justify-center",
      variants[variant],
      sizes[size],
      className
    )}>
      <Icon className={iconSizes[size]} />
    </div>
  );
}