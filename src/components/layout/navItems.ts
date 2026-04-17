import { Compass, BookOpen, MessageCircleHeart, User } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
}

export const NAV_ITEMS: NavItem[] = [
  { href: "/", label: "Discover", icon: Compass },
  { href: "/content", label: "Content", icon: BookOpen },
  { href: "/chat", label: "Chat", icon: MessageCircleHeart },
  { href: "/me", label: "Me", icon: User },
];
