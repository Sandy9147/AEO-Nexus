'use client';

import * as React from 'react';
import {
  BarChart2,
  BookOpen,
  Bot,
  Briefcase,
  CheckSquare,
  Code2,
  Compass,
  FileCheck,
  FileText,
  Globe,
  GraduationCap,
  Image as ImageIcon,
  Kanban,
  LucideIcon,
  Mail,
  Megaphone,
  MessageCircle,
  MessageSquare,
  Mic,
  Palette,
  Puzzle,
  Scissors,
  Share2,
  ShoppingBag,
  Smartphone,
  Sparkles,
  TrendingUp,
  Video,
  Zap,
} from 'lucide-react';
import { cn } from '../lib/utils';

export const STUDIO_ICON_MAP: Record<string, LucideIcon> = {
  MessageSquare,
  FileText,
  Image: ImageIcon,
  Video,
  Mic,
  Palette,
  Globe,
  Smartphone,
  BookOpen,
  FileCheck,
  Scissors,
  Sparkles,
  Compass,
  TrendingUp,
  BarChart2,
  GraduationCap,
  Briefcase,
  Kanban,
  Megaphone,
  Share2,
  CheckSquare,
  Mail,
  ShoppingBag,
  MessageCircle,
  Bot,
  Zap,
  Code2,
  Puzzle,
};

export interface StudioIconProps extends React.SVGProps<SVGSVGElement> {
  name?: string;
  className?: string;
}

export function getStudioIconComponent(name?: string): LucideIcon {
  if (!name) return Sparkles;
  return STUDIO_ICON_MAP[name] ?? Sparkles;
}

export function StudioIcon({ name, className, ...props }: StudioIconProps) {
  const Icon = getStudioIconComponent(name);
  return <Icon className={cn('w-5 h-5', className)} aria-hidden="true" {...props} />;
}
