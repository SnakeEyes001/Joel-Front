'use client';
import { cn } from '@/lib/utils';
export default function Card({ children, className }: any){
  return <div className={cn('rounded-2xl shadow-soft border border-gray-200 bg-white p-6', className)}>{children}</div>
}
