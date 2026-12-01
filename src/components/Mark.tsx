import type { ComponentType, SVGProps } from "react";
import type { ClientConfig, InfoIcon } from "@/config/types";
import {
  Anchor,
  Calendar,
  Car,
  Clock,
  Flame,
  Glass,
  Leaf,
  MapPin,
  Music,
  Phone,
  Sparkle,
  Star,
  Users,
  Utensils,
  Wallet,
} from "./icons";

export const ICONS: Record<InfoIcon, ComponentType<SVGProps<SVGSVGElement>>> = {
  users: Users,
  car: Car,
  leaf: Leaf,
  music: Music,
  utensils: Utensils,
  wallet: Wallet,
  pin: MapPin,
  sparkle: Sparkle,
  calendar: Calendar,
  clock: Clock,
  phone: Phone,
  anchor: Anchor,
  star: Star,
  glass: Glass,
  flame: Flame,
};

/** The venue's small bullet icon (`branding.mark`), a leaf by default. */
export function Mark({ config, ...props }: { config: ClientConfig } & SVGProps<SVGSVGElement>) {
  const Icon = ICONS[config.branding.mark ?? "leaf"];
  return <Icon {...props} />;
}
