// src/components/ReelEmbed.tsx
export default function ReelEmbed({ url }: { url: string }) {
  return (
    <div className="aspect-[9/16] w-full rounded-2xl overflow-hidden bg-neutral-100 shadow-sm border border-neutral-100">
      <iframe
        src={`${url}/embed`}
        className="w-full h-full"
        frameBorder="0"
        allowTransparency={true}
        allow="encrypted-media"
        title="Instagram Reel"
      ></iframe>
    </div>
  );
}