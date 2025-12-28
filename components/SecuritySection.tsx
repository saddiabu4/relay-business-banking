import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Lock, CreditCard } from 'lucide-react';

const SecuritySection: React.FC = () => {
  return (
    <section className="bg-[#0E2F1F] text-white py-32 md:py-48 overflow-hidden relative">
      {/* Decorative Text */}
      <motion.div 
        style={{ x: '-10%' }}
        animate={{ x: '-20%' }}
        transition={{ duration: 40, repeat: Infinity, repeatType: 'reverse', ease: 'linear' }}
        className="absolute top-0 left-0 text-[20rem] font-black uppercase text-white/[0.03] whitespace-nowrap leading-none select-none pointer-events-none"
      >
        SECURITY TRUST PRIVACY SAFETY
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-8xl font-black uppercase tracking-tighter leading-none mb-10">
              Your money, <br />
              <span className="text-[#C1D72E]">Fortified.</span>
            </h2>
            <p className="text-xl text-white/60 mb-12 max-w-lg leading-relaxed font-light">
              We employ military-grade encryption and partner with industry leaders to ensure your business assets are always protected.
            </p>
            <div className="space-y-6">
              {[
                { icon: <Shield size={24} />, title: "FDIC Insured", desc: "Your deposits are protected up to $250,000." },
                { icon: <Lock size={24} />, title: "Bank-Grade Encryption", desc: "256-bit AES encryption for all sensitive data." },
                { icon: <CreditCard size={24} />, title: "Card Freeze", desc: "Instantly freeze lost or stolen cards via the app." }
              ].map((item, i) => (
                <div key={i} className="flex gap-6 group">
                  <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center text-[#C1D72E] group-hover:bg-[#C1D72E] group-hover:text-[#0E2F1F] transition-all duration-300">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">{item.title}</h4>
                    <p className="text-white/40 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="aspect-square bg-[#C1D72E] rounded-[4rem] flex items-center justify-center rotate-3 relative overflow-hidden">
               <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent"></div>
               <Shield size={200} className="text-[#0E2F1F] relative z-10" />
            </div>
            {/* Abstract elements */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 blur-3xl rounded-full"></div>
            <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-[#C1D72E]/20 blur-[80px] rounded-full"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SecuritySection;