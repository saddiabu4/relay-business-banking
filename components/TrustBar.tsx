import React from 'react';
import { motion } from 'framer-motion';

const TrustBar: React.FC = () => {
  return (
    <section className="bg-white py-32 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-24 max-w-2xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-6"
          >
            Total Visibility <br />
            <span className="text-[#C1D72E] bg-[#0E2F1F] px-4 py-1 inline-block">Into your Cash</span>
          </motion.h2>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="relative h-[500px] md:h-[700px] flex items-center justify-center"
        >
          {/* Dashboard Frame */}
          <motion.div 
            initial={{ scale: 0.9, y: 100 }}
            whileInView={{ scale: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full max-w-5xl bg-white rounded-2xl shadow-[0_50px_100px_-20px_rgba(0,0,0,0.15)] border border-gray-100 overflow-hidden"
          >
            <div className="bg-[#0E2F1F] h-12 flex items-center px-6 gap-2">
              <div className="w-3 h-3 rounded-full bg-red-400"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
              <div className="w-3 h-3 rounded-full bg-green-400"></div>
              <div className="ml-4 h-5 w-48 bg-white/10 rounded-full"></div>
            </div>
            <div className="p-8 grid grid-cols-12 gap-8">
               <div className="col-span-3 space-y-6 hidden md:block">
                 <div className="h-40 bg-[#F5F2ED] rounded-xl flex items-center justify-center text-xs font-black uppercase text-[#0E2F1F]/20">Sidebar Navigation</div>
                 <div className="h-60 bg-gray-50 rounded-xl"></div>
               </div>
               <div className="col-span-12 md:col-span-9 space-y-8">
                 <div className="flex justify-between items-end">
                   <div>
                     <div className="text-xs text-gray-400 uppercase font-bold mb-1">Current Balance</div>
                     <div className="text-5xl font-black text-[#0E2F1F]">$124,592.41</div>
                   </div>
                   <div className="flex gap-2">
                     <div className="w-24 h-10 bg-[#C1D72E] rounded-full"></div>
                     <div className="w-24 h-10 bg-gray-100 rounded-full"></div>
                   </div>
                 </div>
                 <div className="grid grid-cols-3 gap-6">
                   {[1,2,3].map(i => (
                     <div key={i} className="h-44 border border-dashed border-gray-200 rounded-2xl p-6 flex flex-col justify-between">
                       <div className="w-10 h-10 rounded-full bg-gray-50"></div>
                       <div className="h-4 w-2/3 bg-gray-100 rounded-full"></div>
                       <div className="h-6 w-1/2 bg-gray-50 rounded-full"></div>
                     </div>
                   ))}
                 </div>
               </div>
            </div>
          </motion.div>

          {/* Floating Accents */}
          <motion.div 
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-20 -left-10 md:left-20 w-64 bg-white p-8 rounded-2xl shadow-2xl border border-gray-100 z-20"
          >
            <div className="flex justify-between items-center mb-6">
              <div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center text-green-600 font-black text-xl">$</div>
              <div className="text-[10px] text-gray-400 font-bold uppercase">Real-time</div>
            </div>
            <div className="text-3xl font-black mb-1">$2,142.00</div>
            <div className="text-xs text-gray-400 font-medium">Payout from Stripe</div>
          </motion.div>

          <motion.div 
            animate={{ y: [0, 20, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute bottom-20 -right-10 md:right-32 w-80 h-48 bg-[#0E2F1F] rounded-2xl shadow-2xl z-20 p-8 text-white flex flex-col justify-between overflow-hidden"
          >
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/5 rounded-full blur-3xl"></div>
            <div className="flex justify-between items-start">
              <div className="text-2xl font-black italic">VISA</div>
              <div className="w-12 h-10 bg-gradient-to-br from-yellow-300 to-yellow-600 rounded-lg shadow-inner"></div>
            </div>
            <div>
              <div className="text-lg tracking-[0.2em] mb-4 font-mono">**** **** **** 8821</div>
              <div className="flex justify-between items-end">
                 <div>
                   <div className="text-[8px] opacity-40 uppercase font-black">Account Holder</div>
                   <div className="text-xs font-bold">RELAY BUSINESS</div>
                 </div>
                 <div className="font-black text-sm tracking-tighter">RELAY</div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default TrustBar;