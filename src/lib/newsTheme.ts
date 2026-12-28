import type { LucideIcon } from 'lucide-react';
import {
  Newspaper,
  Compass,
  ShieldAlert,
  Landmark,
  GraduationCap,
  HeartPulse,
  Megaphone,
  Trees,
} from 'lucide-react';

export interface NewsCategoryStyle {
  icon: LucideIcon;
  bar: string;
  gradient: string;
  pillLight: string;
  pillDark: string;
  ring: string;
  buttonHover: string;
}

const DEFAULT_STYLE: NewsCategoryStyle = {
  icon: Newspaper,
  bar: 'bg-gradient-to-r from-[#072D5B] to-[#1D7EC9]',
  gradient: 'from-[#072D5B] to-[#1D7EC9]',
  pillLight: 'bg-[#EBF4FC] text-[#072D5B]',
  pillDark: 'dark:bg-[#1D7EC9]/20 dark:text-[#7CC4FA]',
  ring: 'hover:border-[#1D7EC9]/45',
  buttonHover: 'hover:bg-[#072D5B] hover:border-[#072D5B] hover:text-white',
};

const CATEGORY_MAP: Record<string, NewsCategoryStyle> = {
  bettiah_latest: {
    icon: Newspaper,
    bar: 'bg-gradient-to-r from-[#2563EB] to-[#06B6D4]',
    gradient: 'from-[#2563EB] to-[#06B6D4]',
    pillLight: 'bg-[#EFF6FF] text-[#1D4ED8]',
    pillDark: 'dark:bg-[#2563EB]/20 dark:text-[#93C5FD]',
    ring: 'hover:border-[#2563EB]/45',
    buttonHover: 'hover:bg-[#2563EB] hover:border-[#2563EB] hover:text-white',
  },
  west_champaran: {
    icon: Compass,
    bar: 'bg-gradient-to-r from-[#072D5B] to-[#1D7EC9]',
    gradient: 'from-[#072D5B] to-[#1D7EC9]',
    pillLight: 'bg-[#EBF4FC] text-[#072D5B]',
    pillDark: 'dark:bg-[#1D7EC9]/20 dark:text-[#7CC4FA]',
    ring: 'hover:border-[#1D7EC9]/45',
    buttonHover: 'hover:bg-[#072D5B] hover:border-[#072D5B] hover:text-white',
  },
  crime_police: {
    icon: ShieldAlert,
    bar: 'bg-gradient-to-r from-[#DC2626] to-[#E11D48]',
    gradient: 'from-[#DC2626] to-[#E11D48]',
    pillLight: 'bg-[#FFF1F2] text-[#BE123C]',
    pillDark: 'dark:bg-[#E11D48]/20 dark:text-[#FDA4AF]',
    ring: 'hover:border-[#E11D48]/45',
    buttonHover: 'hover:bg-[#DC2626] hover:border-[#DC2626] hover:text-white',
  },
  politics: {
    icon: Landmark,
    bar: 'bg-gradient-to-r from-[#7C3AED] to-[#9333EA]',
    gradient: 'from-[#7C3AED] to-[#9333EA]',
    pillLight: 'bg-[#F5F3FF] text-[#6D28D9]',
    pillDark: 'dark:bg-[#7C3AED]/20 dark:text-[#C4B5FD]',
    ring: 'hover:border-[#7C3AED]/45',
    buttonHover: 'hover:bg-[#7C3AED] hover:border-[#7C3AED] hover:text-white',
  },
  education: {
    icon: GraduationCap,
    bar: 'bg-gradient-to-r from-[#4F46E5] to-[#6366F1]',
    gradient: 'from-[#4F46E5] to-[#6366F1]',
    pillLight: 'bg-[#EEF2FF] text-[#4338CA]',
    pillDark: 'dark:bg-[#4F46E5]/20 dark:text-[#A5B4FC]',
    ring: 'hover:border-[#4F46E5]/45',
    buttonHover: 'hover:bg-[#4F46E5] hover:border-[#4F46E5] hover:text-white',
  },
  health: {
    icon: HeartPulse,
    bar: 'bg-gradient-to-r from-[#059669] to-[#10B981]',
    gradient: 'from-[#059669] to-[#10B981]',
    pillLight: 'bg-[#ECFDF5] text-[#047857]',
    pillDark: 'dark:bg-[#10B981]/20 dark:text-[#6EE7B7]',
    ring: 'hover:border-[#10B981]/45',
    buttonHover: 'hover:bg-[#059669] hover:border-[#059669] hover:text-white',
  },
  public_problems: {
    icon: Megaphone,
    bar: 'bg-gradient-to-r from-[#D97706] to-[#EA580C]',
    gradient: 'from-[#D97706] to-[#EA580C]',
    pillLight: 'bg-[#FFF7ED] text-[#C2410C]',
    pillDark: 'dark:bg-[#EA580C]/20 dark:text-[#FDBA74]',
    ring: 'hover:border-[#EA580C]/45',
    buttonHover: 'hover:bg-[#D97706] hover:border-[#D97706] hover:text-white',
  },
  village: {
    icon: Trees,
    bar: 'bg-gradient-to-r from-[#0D9488] to-[#0891B2]',
    gradient: 'from-[#0D9488] to-[#0891B2]',
    pillLight: 'bg-[#F0FDFA] text-[#0F766E]',
    pillDark: 'dark:bg-[#0D9488]/20 dark:text-[#5EEAD4]',
    ring: 'hover:border-[#0D9488]/45',
    buttonHover: 'hover:bg-[#0D9488] hover:border-[#0D9488] hover:text-white',
  },
};

export function getNewsCategoryStyle(key: string): NewsCategoryStyle {
  return CATEGORY_MAP[key] || DEFAULT_STYLE;
}

export function getSourceMonogram(sourceName: string): { code: string; color: string } {
  const s = sourceName.toLowerCase();
  if (s.includes('bhaskar') || s.includes('भास्कर')) {
    return { code: 'DB', color: 'bg-[#EA580C] text-white' };
  }
  if (s.includes('prabhat')) {
    return { code: 'PK', color: 'bg-[#DC2626] text-white' };
  }
  if (s.includes('jagran')) {
    return { code: 'DJ', color: 'bg-[#D97706] text-white' };
  }
  if (s.includes('ndtv')) {
    return { code: 'N', color: 'bg-[#0F172A] text-white' };
  }
  if (s.includes('etv')) {
    return { code: 'ETV', color: 'bg-[#0284C7] text-white' };
  }
  if (s.includes('hindustan')) {
    return { code: 'H', color: 'bg-[#B91C1C] text-white' };
  }
  const letters = sourceName
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
  return { code: letters || 'N', color: 'bg-[#072D5B] text-white' };
}
