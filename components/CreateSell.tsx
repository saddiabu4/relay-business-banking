
import React from 'react';
import { motion } from 'framer-motion';

const CreateSell: React.FC = () => {
  return (
    <section className="py-40 max-w-7xl mx-auto px-6 overflow-hidden">
      <div className="grid md:grid-cols-2 gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase leading-[0.9] mb-8">
            Create And Sell <br /> Your <span className="text-[#DFFF00]">Best NFTs</span>
          </h2>
          <p className="text-lg text-white/60 mb-12 max-w-md leading-relaxed">
            Start exploring the world of digital art and NFTs today and take control of your digital assets with confidence!
          </p>
          <div className="flex gap-6">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              className="bg-[#DFFF00] text-black px-10 py-4 font-black uppercase tracking-widest rounded-sm text-sm"
            >
              Create Now
            </motion.button>
            <button className="text-white font-bold border-b border-white/20 pb-1 uppercase tracking-widest text-sm">
              Learn More
            </button>
          </div>
        </motion.div>

        <div className="relative h-[600px] flex items-center justify-center">
           {/* Overlapping Images */}
           <motion.div 
             initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
             whileInView={{ opacity: 1, scale: 1, rotate: -5 }}
             viewport={{ once: true }}
             className="absolute w-[300px] aspect-square rounded-[3rem] overflow-hidden border-8 border-[#020202] shadow-2xl z-20 left-0"
           >
              <img src="https://images.unsplash.com/photo-1614728263952-84ea206f99b6?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover" />
           </motion.div>

           <motion.div 
             initial={{ opacity: 0, scale: 0.8, rotate: 10, x: 100 }}
             whileInView={{ opacity: 1, scale: 1, rotate: 5, x: 50 }}
             viewport={{ once: true }}
             className="absolute w-[350px] aspect-square rounded-[3rem] overflow-hidden border-8 border-[#020202] shadow-2xl z-10"
           >
              <img src="https://images.unsplash.com/photo-1633177317976-3f9bc45e1d1d?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover" />
           </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CreateSell;
