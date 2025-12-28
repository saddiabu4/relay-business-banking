
import React from 'react';
import { motion } from 'framer-motion';

const Newsletter: React.FC = () => {
  return (
    <section className="py-40 max-w-7xl mx-auto px-6 relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-purple-600/10 blur-[150px] rounded-full pointer-events-none"></div>
      
      <div className="glass-card rounded-[4rem] p-12 md:p-24 overflow-hidden relative border-white/5">
        <div className="grid md:grid-cols-2 gap-20 items-center">
          <div className="relative h-[300px]">
             {/* Decorative NFT images */}
             <motion.div 
               animate={{ y: [0, -20, 0] }}
               transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
               className="absolute top-0 left-0 w-[200px] aspect-square rounded-[3rem] overflow-hidden rotate-12 border-4 border-white/10 z-20"
             >
                <img src="https://images.unsplash.com/photo-1634157703702-3c124b455499?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover" />
             </motion.div>
             <motion.div 
               animate={{ y: [0, 20, 0] }}
               transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
               className="absolute bottom-0 right-10 w-[220px] aspect-square rounded-[3rem] overflow-hidden -rotate-12 border-4 border-white/10 z-10"
             >
                <img src="https://images.unsplash.com/photo-1635322966219-b75ed372eb01?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover" />
             </motion.div>
          </div>

          <div>
            <h2 className="text-5xl font-black uppercase tracking-tighter leading-[0.9] mb-8">
              Subscribe And <span className="text-[#DFFF00]">get our Updates</span> Every Week
            </h2>
            <p className="text-white/40 font-medium mb-12">
              We have a blog related to NFT so we can share thoughts and routines on our blog which is updated weekly.
            </p>
            <div className="relative flex items-center">
               <input 
                 type="text" 
                 placeholder="Enter your e-mail" 
                 className="w-full bg-white/5 border border-white/10 py-5 px-8 rounded-2xl focus:outline-none focus:border-[#DFFF00] transition-colors font-medium"
               />
               <motion.button 
                 whileHover={{ scale: 1.05 }}
                 className="absolute right-2 bg-[#DFFF00] text-black px-8 py-3 rounded-xl font-bold uppercase tracking-widest text-xs"
               >
                 Subscribe
               </motion.button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
