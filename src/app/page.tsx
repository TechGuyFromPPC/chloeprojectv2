// src/app/page.tsx
import dynamic from 'next/dynamic';
import BentoCard from '../components/ui/BentoCard';
import Image from 'next/image';
import MapWrapper from '../components/MapWrapper'; // Import the wrapper instead
import StatsCard from '../components/StatsCard';
import PartnershipLogo from '../components/PartnershipLogo';
import Footer from '../components/Footer';
import ReelCard from '../components/ReelCard';

export default function Home() {

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900">
      {/* 1. Desktop Optimized Navbar */}
      <header className="bg-neutral-500 border-b border-neutral-100 py-6">
      <nav className="fixed top-0 w-full z-50 bg-neutral-50/80 backdrop-blur-md border-b border-neutral-200">
      
  <div className="max-w-7xl mx-auto px-12 py-6 flex justify-between items-center">
    
   {/* Logo */}
<a href="/" className="font-extrabold text-2xl tracking-tighter hover:opacity-70 transition-opacity flex items-center gap-2">
  <span className="text-neutral-900">CHLOE'S</span>
  <span className="text-neutral-400 font-light italic">JOURNEY</span>
</a>

    {/* Links */}
    <div className="flex items-center gap-8">
      {['About', 'Journey', 'Collaborate'].map((item) => (
        <a 
          key={item} 
          href={`#${item.toLowerCase()}`} 
          className="text-sm font-medium uppercase tracking-widest text-neutral-500 hover:text-black transition-colors relative group"
        >
          {item}
          <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-black transition-all group-hover:w-full" />
        </a>
      ))}
      
      {/* Engaging CTA Button */}
      <a 
        href="#contact" 
        className="bg-black text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-neutral-800 transition-all hover:scale-105 active:scale-95"
      >
        Let's Talk
      </a>
    </div>
  </div>
</nav>
</header>

      <main className="max-w-7xl mx-auto px-12 pt-32 pb-24">
        
        {/* Adjusted Hero: Balanced 50/50 split */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Image Column: Spans 5 columns */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] w-full">
              <Image 
                src="https://fluujwsloefyylebqmfy.supabase.co/storage/v1/object/public/assets/istockphoto-2216878599-1024x1024.jpg"
                alt="Chloe Christina" 
                fill 
                className="object-cover rounded-3xl shadow-xl"
                priority
              />
            </div>
          </div>

          {/* Text Column: Spans 7 columns */}
          <div className="lg:col-span-7 space-y-8">
            <h1 className="text-6xl lg:text-7xl font-extrabold tracking-tighter leading-[0.95]">
              Documenting the raw heart of <span className="text-neutral-400">local culture.</span>
            </h1>
            <p className="text-lg lg:text-xl text-neutral-600 leading-relaxed max-w-2xl">
              Bridging the gap between global flavors and local heritage. I travel to capture the human element of destinations—the stories often overlooked by mainstream travel media.
            </p>
            <button className="bg-neutral-900 text-white px-10 py-4 rounded-full font-semibold text-lg hover:bg-neutral-700 transition-all shadow-lg">
              Explore My Journey
            </button>
          </div>
        </section>
        {/* 3. Separator */}
        <div className="h-px w-full bg-neutral-200" />

{/* Experience Categories Section */}
<section className="mt-24 space-y-12">
  <div className="flex justify-between items-end">
    <h2 className="text-sm font-bold uppercase tracking-widest text-neutral-400">The Travel Edit</h2>
    <div className="flex gap-4">
      {/* These could be filters or jump-links to sections below */}
      {['Scenery', 'Food', 'Accommodation'].map((cat) => (
        <button key={cat} className="text-sm font-medium hover:underline underline-offset-4">
          {cat}
        </button>
      ))}
    </div>
  </div>

  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
    {/* Scenery Card */}
 <div className="group relative h-96 rounded-2xl overflow-hidden shadow-lg">
  {/* Add the Image component here */}
  <Image 
    src="https://fluujwsloefyylebqmfy.supabase.co/storage/v1/object/public/assets/mario-von-rotz-TpLA7gYjZSk-unsplash.jpg" 
    alt="Scenery" 
    fill 
    className="object-cover transition-transform group-hover:scale-105 duration-500" 
  />
  
  {/* Keep your text and gradient overlay on top */}
  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10" />
  <div className="absolute bottom-6 left-6 z-20 text-white">
    <h3 className="text-xl font-bold">Scenery</h3>
    <p className="text-sm opacity-90">Capturing the raw majesty of landscapes.</p>
  </div>
</div>

    {/* Food Card */}
    <div className="group relative h-96 rounded-2xl overflow-hidden shadow-lg">
      <Image 
    src="https://fluujwsloefyylebqmfy.supabase.co/storage/v1/object/public/assets/joshua-rawson-harris-Pq4amYMlSPM-unsplash.jpg" 
    alt="Culinary" 
    fill 
    className="object-cover transition-transform group-hover:scale-105 duration-500" 
  />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10" />
      <div className="absolute bottom-6 left-6 z-20 text-white">
        <h3 className="text-xl font-bold">Culinary Heritage</h3>
        <p className="text-sm opacity-90">Stories told through local ingredients.</p>
      </div>
    </div>

    {/* Accommodation Card */}
    <div className="group relative h-96 rounded-2xl overflow-hidden shadow-lg">
  <Image 
    src="https://fluujwsloefyylebqmfy.supabase.co/storage/v1/object/public/assets/zoshua-colah-TzMGehZmocI-unsplash.jpg" 
    alt="Culinary" 
    fill 
    className="object-cover transition-transform group-hover:scale-105 duration-500" 
  />
      
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10" />
      <div className="absolute bottom-6 left-6 z-20 text-white">
        <h3 className="text-xl font-bold">Stays & Spaces</h3>
        <p className="text-sm opacity-90">Curated hideaways and local dwellings.</p>
      </div>
    </div>
  </div>
</section>
        {/* 4. Journey/Map Section */}
        <section id="map" className="space-y-8">
      <h2 className="text-sm font-bold uppercase tracking-widest text-neutral-400">The Nomad Map</h2>
      <div className="h-96 w-full rounded-2xl overflow-hidden border border-neutral-200 shadow-sm">
        <MapWrapper /> {/* Use the wrapper here */}
      </div>
    </section>


   <section className="py-12 border-t border-neutral-100">
  <h2 className="text-sm font-bold uppercase tracking-widest text-neutral-400 mb-8">Featured Reels</h2>
  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
  <ReelCard 
    thumbnail="https://fluujwsloefyylebqmfy.supabase.co/storage/v1/object/public/assets/Screenshot%202026-06-03%20052506.png" 
    url="https://www.instagram.com/reel/DYSQfFiTKKk/" 
  />
  <ReelCard 
    thumbnail="https://fluujwsloefyylebqmfy.supabase.co/storage/v1/object/public/assets/Screenshot%202026-06-03%20052747.png" 
    url="https://www.instagram.com/reel/DYfGQUIz2-2/" 
  />
  <ReelCard 
    thumbnail="https://fluujwsloefyylebqmfy.supabase.co/storage/v1/object/public/assets/Screenshot%202026-06-03%20052808.png" 
    url="https://www.instagram.com/reel/DVQ86Ryk_RX/" 
  />
  {/* Add other two cards here... */}
</div>
</section>

<section className="py-12">
  <h2 className="text-sm font-bold uppercase tracking-widest text-neutral-400 mb-8">Reach & Impact</h2>
  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
    <StatsCard label="Accounts Reached" value="5.98M" growth="957.4%" />
    <StatsCard label="Profile Visits" value="216K" growth="722.0%" />
    <StatsCard label="External Link Taps" value="19.8K" growth="1152.6%" />
  </div>
</section>
       
<section className="py-12 border-t border-neutral-100">
  <h2 className="text-sm font-bold uppercase tracking-widest text-neutral-400 mb-8">Trusted Partnerships</h2>
  
  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
    {/* Add your logo paths here */}
<PartnershipLogo 
  url="https://fluujwsloefyylebqmfy.supabase.co/storage/v1/object/public/assets/images.png" 
  name="GetYourGuide" 
/>  
<PartnershipLogo 
  url="https://fluujwsloefyylebqmfy.supabase.co/storage/v1/object/public/assets/images%20(1).png" 
  name="WorldPackers" 
/>  
<PartnershipLogo 
  url="https://fluujwsloefyylebqmfy.supabase.co/storage/v1/object/public/assets/images%20(2).png" 
  name="Holicay" 
/>  
  </div>

</section>


<section className="py-12 border-t border-neutral-100">
  <h2 className="text-sm font-bold uppercase tracking-widest text-neutral-400 mb-8">Previous Partnerships</h2>
  
  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
    {/* Add your logo paths here */}
<PartnershipLogo 
  url="https://fluujwsloefyylebqmfy.supabase.co/storage/v1/object/public/assets/images.png" 
  name="GetYourGuide" 
/>  
<PartnershipLogo 
  url="https://fluujwsloefyylebqmfy.supabase.co/storage/v1/object/public/assets/images%20(1).png" 
  name="WorldPackers" 
/>  
<PartnershipLogo 
  url="https://fluujwsloefyylebqmfy.supabase.co/storage/v1/object/public/assets/images%20(2).png" 
  name="Holicay" 
/>  
  </div>

</section>

<section className="py-12 border-t border-neutral-100">
  <h2 className="text-sm font-bold uppercase tracking-widest text-neutral-400 mb-8">Upcoming Partnerships</h2>
  
  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
    {/* Add your logo paths here */}
<PartnershipLogo 
  url="https://fluujwsloefyylebqmfy.supabase.co/storage/v1/object/public/assets/images.png" 
  name="GetYourGuide" 
/>  
<PartnershipLogo 
  url="https://fluujwsloefyylebqmfy.supabase.co/storage/v1/object/public/assets/images%20(1).png" 
  name="WorldPackers" 
/>  
<PartnershipLogo 
  url="https://fluujwsloefyylebqmfy.supabase.co/storage/v1/object/public/assets/images%20(2).png" 
  name="Holicay" 
/>  
  </div>

</section>

<Footer />
      </main>
    </div>
  );
}