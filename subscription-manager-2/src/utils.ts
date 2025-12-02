import { differenceInDays, addMonths, isValid, startOfMonth, subMonths } from 'date-fns';
import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const formatMoney = (amount: number, currency: string = 'KRW') => {
  return new Intl.NumberFormat('ko-KR', { style: 'currency', currency }).format(amount);
};

export const getPositionPercentage = (date: Date, timelineStart: Date, totalDays: number): number => {
  if (date < timelineStart) return 0;
  const diffDays = differenceInDays(date, timelineStart);
  return (diffDays / totalDays) * 100;
};

export const getWidthPercentage = (start: Date, end: Date | undefined, timelineStart: Date, timelineEnd: Date, totalDays: number): number => {
  const effectiveStart = start < timelineStart ? timelineStart : start;
  const effectiveEnd = !end || end > timelineEnd ? timelineEnd : end;
  
  if (effectiveEnd < effectiveStart) return 0;

  const durationDays = differenceInDays(effectiveEnd, effectiveStart);
  return ((durationDays + 1) / totalDays) * 100;
};

export const calculateRenewalDate = (start: Date, cycle: string): Date => {
    // Simple logic to find next renewal based on today
    // For visual purposes in this simplified version, we just project out one cycle if needed
    // In a real app, this would loop until > today
    return cycle === 'Monthly' ? addMonths(start, 1) : addMonths(start, 12);
};