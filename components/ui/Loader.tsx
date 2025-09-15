'use client';
export default function Loader({ text='Chargement...' }: any){
  return (
    <div className="flex flex-col items-center justify-center py-6">
      <div className="animate-spin rounded-full h-12 w-12 border-4 border-brand-blue border-t-transparent"></div>
      <p className="mt-4 text-gray-600">{text}</p>
    </div>
  )
}
