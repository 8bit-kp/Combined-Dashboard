import { FileCheck2, Gauge, Headset, LayoutDashboard, Plug, Radar, ShieldCheck, Users, type LucideIcon } from "lucide-react";
import type { NavIconKey } from "@/types/navigation";

export const navIcons: Record<NavIconKey, LucideIcon> = {
  overview: LayoutDashboard,
  score: Gauge,
  protection: ShieldCheck,
  human: Users,
  detection: Radar,
  services: Headset,
  compliance: FileCheck2,
  integrations: Plug,
};
