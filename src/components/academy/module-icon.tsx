import { BatteryCharging, Bot, Brain, Code2, Compass, Cog, Eye, Factory, Hand, Radar, Radio, Wrench } from "lucide-react";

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
  if (icon === "battery") return <BatteryCharging className={className} aria-hidden />;
  if (icon === "factory") return <Factory className={className} aria-hidden />;
  if (icon === "wrench") return <Wrench className={className} aria-hidden />;
  if (icon === "arm") return <Hand className={className} aria-hidden />;
  if (icon === "eye") return <Eye className={className} aria-hidden />;
  if (icon === "brain") return <Brain className={className} aria-hidden />;
  if (icon === "radio") return <Radio className={className} aria-hidden />;
  return <Bot className={className} aria-hidden />;
}
