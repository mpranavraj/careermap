import type { DimensionKey, RoleName } from '../types';

export const ROLE_STYLES: Record<
  RoleName,
  {
    badge: string;
    border: string;
    glow: string;
    text: string;
    gradient: string;
    dot: string;
  }
> = {
  Analysts: {
    badge: 'bg-purple-50 text-purple-800 border-purple-200',
    border: 'border-stone-200 hover:border-purple-400',
    glow: 'from-purple-50/80 to-[#FAF8F5]',
    text: 'text-purple-700',
    gradient: 'from-purple-700 to-purple-600',
    dot: 'bg-purple-600',
  },
  Diplomats: {
    badge: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    border: 'border-stone-200 hover:border-emerald-500',
    glow: 'from-emerald-50/80 to-[#FAF8F5]',
    text: 'text-emerald-700',
    gradient: 'from-emerald-700 to-teal-600',
    dot: 'bg-emerald-600',
  },
  Sentinels: {
    badge: 'bg-sky-50 text-sky-800 border-sky-200',
    border: 'border-stone-200 hover:border-sky-500',
    glow: 'from-sky-50/80 to-[#FAF8F5]',
    text: 'text-sky-700',
    gradient: 'from-sky-700 to-cyan-600',
    dot: 'bg-sky-600',
  },
  Explorers: {
    badge: 'bg-amber-50 text-amber-800 border-amber-200',
    border: 'border-stone-200 hover:border-amber-500',
    glow: 'from-amber-50/80 to-[#FAF8F5]',
    text: 'text-amber-700',
    gradient: 'from-amber-600 to-orange-600',
    dot: 'bg-amber-600',
  },
};

export const DIMENSION_COLORS: Record<DimensionKey, { bar: string; text: string; pill: string }> = {
  mind: { bar: 'bg-sky-600', text: 'text-sky-700', pill: 'bg-sky-50 text-sky-800 border-sky-200' },
  energy: { bar: 'bg-amber-500', text: 'text-amber-700', pill: 'bg-amber-50 text-amber-800 border-amber-200' },
  nature: { bar: 'bg-emerald-600', text: 'text-emerald-700', pill: 'bg-emerald-50 text-emerald-800 border-emerald-200' },
  tactics: { bar: 'bg-purple-600', text: 'text-purple-700', pill: 'bg-purple-50 text-purple-800 border-purple-200' },
  identity: { bar: 'bg-rose-500', text: 'text-rose-700', pill: 'bg-rose-50 text-rose-800 border-rose-200' },
};
