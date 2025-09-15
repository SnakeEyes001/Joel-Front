'use client';
import { cn } from '@/lib/utils';
export default function Button({ children, variant='primary', className, ...props }: any){
  const base = 'px-4 py-2 rounded-xl font-semibold transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 shadow-soft';
  const variants: any = {
    primary: 'bg-brand-blue text-white hover:bg-blue-700 focus:ring-brand-blue',
    secondary: 'bg-brand-gray text-gray-800 hover:bg-gray-300 focus:ring-gray-400',
    danger: 'bg-brand-red text-white hover:bg-red-700 focus:ring-brand-red',
    success: 'bg-brand-green text-white hover:bg-green-700 focus:ring-brand-green',
    accent: 'bg-brand-orange text-white hover:bg-orange-700 focus:ring-brand-orange',
  };
  return <button className={cn(base, variants[variant], className)} {...props}>{children}</button>
}
