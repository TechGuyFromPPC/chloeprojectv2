// src/components/PartnershipLogo.tsx
import Image from 'next/image';

export default function PartnershipLogo({ url, name }: { url: string, name: string }) {
  return (
    // Removed: grayscale and hover:grayscale-0
    <div className="flex items-center justify-center p-4 bg-white border border-neutral-100 rounded-xl hover:shadow-md transition-shadow">
      <Image 
        src={url} 
        alt={name} 
        width={120} 
        height={60} 
        className="object-contain h-12 w-auto" 
        unoptimized 
      />
    </div>
  );
}