// src/components/ReelCard.tsx
import Image from 'next/image';

export default function ReelCard({ thumbnail, url }: { thumbnail: string, url: string }) {
  return (
    <a 
      href={url} 
      target="_blank" 
      rel="noopener noreferrer"
      className="block aspect-[9/16] w-full rounded-2xl overflow-hidden shadow-sm border border-neutral-100 group relative"
    >
      <Image 
        src={thumbnail} 
        alt="Reel Thumbnail" 
        fill 
        className="object-cover group-hover:scale-105 transition-transform duration-500" 
      />
      {/* Play Icon Overlay */}
      <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/10 transition-colors">
        <div className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center">
          <div className="w-0 h-0 border-t-[8px] border-t-transparent border-l-[14px] border-l-black border-b-[8px] border-b-transparent ml-1" />
        </div>
      </div>
    </a>
  );
}