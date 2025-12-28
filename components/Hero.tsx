
import React from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 md:pt-56 md:pb-40 bg-[#F5F2ED] overflow-hidden">
      {/* Decorative background shape */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-[#EBE7DF] -skew-x-12 translate-x-1/4 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="inline-block bg-[#C1D72E] px-4 py-1 text-[10px] font-black uppercase tracking-[0.3em] mb-8 rounded-sm">
            Business Banking
          </div>
          <h1 className="text-6xl md:text-8xl font-black leading-[0.9] tracking-tighter mb-8 text-[#0E2F1F]">
            The bank <br /> 
            for modern <br />
            <span className="text-[#0E2F1F]/30 italic underline decoration-[#C1D72E] decoration-8 underline-offset-8">owners.</span>
          </h1>
          <p className="text-xl text-[#0E2F1F]/70 mb-12 max-w-lg leading-relaxed font-medium">
            Relay is online banking that gives small business owners complete control over their cash flow.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-6 mb-16">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto bg-[#0E2F1F] text-white px-10 py-5 rounded-full font-black uppercase tracking-widest text-sm shadow-xl hover:bg-black transition-all"
            >
              Get Started Now
            </motion.button>
            <div className="flex items-center gap-3">
              <div className="flex -space-x-3">
                {[1,2,3].map(i => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-white overflow-hidden bg-gray-200">
                    <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="user" />
                  </div>
                ))}
              </div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#0E2F1F]/50">
                Join 100k+ owners
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95, x: 50 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative"
        >
          {/* Main Mockup Image */}
          <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(14,47,31,0.2)] border-8 border-white">
            <img 
              src="https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=1200" 
              alt="Fintech App Dashboard" 
              className="w-full h-auto"
            />
          </div>

          {/* Floating Card UI */}
          <motion.div 
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-12 -left-12 bg-white p-6 rounded-2xl shadow-2xl z-20 hidden md:block border border-gray-100"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-10 h-10 bg-[#C1D72E] rounded-full flex items-center justify-center text-[#0E2F1F] font-black">↑</div>
              <div>
                <p className="text-[10px] uppercase font-black text-gray-400">Total Profit</p>
                <p className="text-lg font-black">$42,892.00</p>
              </div>
            </div>
            <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
              <div className="h-full w-[70%] bg-[#0E2F1F]"></div>
            </div>
          </motion.div>
          
          <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-[#C1D72E] rounded-full blur-[80px] opacity-30"></div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
