// src/components/Footer.tsx
export default function Footer() {
  return (
    <footer className="bg-neutral-100 border-t border-neutral-200 py-12 mt-12">
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-sm text-neutral-600">
          © {new Date().getFullYear()} Chloe Christina. All rights reserved.
        </p>
        
        <div className="flex gap-6">
          <a href="#" className="text-sm text-neutral-700 hover:text-black">Instagram</a>
          <a href="#" className="text-sm text-neutral-700 hover:text-black">TikTok</a>
          <a href="#" className="text-sm text-neutral-700 hover:text-black">Contact</a>
        </div>
      </div>
    </footer>
  );
}