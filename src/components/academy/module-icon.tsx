import { Bot, Code2, Compass, Cog, Radar } from "lucide-react";

interface ModuleIconProps {
  icon: string;
  className?: string;
}

/**
 * Static, rule-safe icon renderer for module icons.
 * Uses conditional JSX instead of dynamic component aliasing during render.
 */
export function ModuleIcon({ icon, className }: ModuleIconProps) {
  if (icon === "sensor") return <Radar className={className} aria-hidden />;
  if (icon === "motor") return <Cog className={className} aria-hidden />;
  if (icon === "code") return <Code2 className={className} aria-hidden />;
  if (icon === "compass") return <Compass className={className} aria-hidden />;
  return <Bot className={className} aria-hidden />;
}
