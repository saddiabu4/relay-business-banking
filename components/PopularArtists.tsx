
import React from 'react';
import { motion } from 'framer-motion';

const PopularArtists: React.FC = () => {
  const artists = [
    { name: "Osvaldo Percy", img: "https://images.unsplash.com/photo-1634157703702-3c124b455499?auto=format&fit=crop&q=80&w=600", large: false },
    { name: "Ranson Sqiure", img: "https://images.unsplash.com/photo-1620121692029-d088224efc74?auto=format&fit=crop&q=80&w=1000", large: false },
    { name: "Cristio leo", img: "https://images.unsplash.com/photo-1614850523296-d8c1af93d400?auto=format&fit=crop&q=80&w=800", large: true },
    { name: "Sebastian waltan", img: "https://images.unsplash.com/photo-1634195130430-2be61200b66a?auto=format&fit=crop&q=80&w=800", large: false },
    { name: "Abraham Zack", img: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=800", large: false },
  ];

  return (
    <section className="py-20 max-w-7xl mx-auto px-6" id="artists">
      <div className="flex justify-between items-end mb-16">
        <h2 className="text-4xl md:text-5xl font-black tracking-tighter uppercase leading-tight">
          Popular <span className="text-[#DFFF00]">Artists</span> <br /> 
          <span className="text-white/40">On This Week</span>
        </h2>
        <motion.button 
          whileHover={{ scale: 1.05 }}
          className="bg-[#DFFF00] text-black px-8 py-2.5 rounded-sm font-bold text-xs uppercase tracking-widest"
        >
          See All
        </motion.button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-6 gap-6 h-auto md:h-[600px]">
         {/* Custom Grid for the specific look */}
         <div className="md:col-span-2 flex flex-col gap-6">
            {artists.slice(0, 2).map((a, i) => (
              <ArtistCard key={i} artist={a} />
            ))}
         </div>
         <div className="md:col-span-2 lg:col-span-2">
            <ArtistCard artist={artists[2]} />
         </div>
         <div className="md:col-span-2 flex flex-col gap-6">
            {artists.slice(3, 5).map((a, i) => (
              <ArtistCard key={i} artist={a} />
            ))}
         </div>
      </div>
    </section>
  );
};

const ArtistCard = ({ artist }: { artist: any }) => (
  <motion.div 
    initial={{ opacity: 0, scale: 0.95 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    whileHover={{ y: -10 }}
    className={`glass-card flex-1 rounded-3xl overflow-hidden relative group cursor-pointer ${artist.large ? 'h-full' : 'h-1/2 md:h-full'}`}
  >
    <img src={artist.img} className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-500" />
    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent pointer-events-none"></div>
    <div className="absolute bottom-6 left-6 flex items-center gap-4">
      <div className="w-12 h-12 rounded-full border-2 border-[#DFFF00] overflow-hidden">
        <img src={artist.img} className="w-full h-full object-cover" />
      </div>
      <div>
        <div className="text-[10px] text-white/40 font-bold uppercase tracking-widest">Owner</div>
        <div className="font-bold text-sm">{artist.name}</div>
      </div>
    </div>
  </motion.div>
);

export default PopularArtists;
