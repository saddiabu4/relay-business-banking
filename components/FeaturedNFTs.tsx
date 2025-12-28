
import React from 'react';
import { motion } from 'framer-motion';

const FeaturedNFTs: React.FC = () => {
  const nfts = [
    {
      title: "Cyberpunk Cocomo",
      img: "https://images.unsplash.com/photo-1635322966219-b75ed372eb01?auto=format&fit=crop&q=80&w=800",
      price: "490ETH",
      timer: "03:24:56"
    },
    {
      title: "Charge, Qi tiao yu",
      img: "https://images.unsplash.com/photo-1634986666676-ec8fd927c23d?auto=format&fit=crop&q=80&w=800",
      price: "490ETH",
      timer: "03:24:56"
    },
    {
      title: "Surgeon, Josh Rife",
      img: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&q=80&w=800",
      price: "490ETH",
      timer: "03:24:56"
    }
  ];

  return (
    <section className="py-20 max-w-7xl mx-auto px-6" id="marketplace">
      <div className="flex justify-between items-end mb-12">
        <h2 className="text-4xl md:text-5xl font-black tracking-tighter uppercase leading-none">
          Amazing <span className="text-white/40">and Super</span> <br /> 
          Unique Art <span className="text-white/40">of This</span> <span className="text-[#DFFF00]">Week</span>
        </h2>
        <motion.button 
          whileHover={{ scale: 1.05 }}
          className="bg-[#DFFF00] text-black px-8 py-2.5 rounded-sm font-bold text-xs uppercase tracking-widest"
        >
          See All
        </motion.button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {nfts.map((nft, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="glass-card p-4 rounded-3xl hover:border-[#DFFF00]/50 transition-all group"
          >
            <div className="aspect-square rounded-2xl overflow-hidden mb-6">
              <img src={nft.img} alt={nft.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
            </div>
            
            <div className="flex justify-between items-start mb-6 px-1">
              <div>
                <h3 className="font-bold text-lg">{nft.title}</h3>
                <div className="text-[10px] text-white/40 font-bold uppercase tracking-widest mt-1">Ending In</div>
                <div className="text-sm font-mono mt-1 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#DFFF00] animate-pulse"></span>
                  {nft.timer}
                </div>
              </div>
              <div className="text-right">
                <div className="text-[#DFFF00] font-black text-sm flex items-center justify-end gap-1">
                   <div className="w-3 h-3 bg-[#DFFF00] rotate-45"></div>
                   {nft.price}
                </div>
                <motion.button 
                  whileTap={{ scale: 0.95 }}
                  className="mt-4 px-6 py-2 border border-white/20 rounded-lg text-[10px] font-black uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-all"
                >
                  Place A Bid
                </motion.button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default FeaturedNFTs;
