import React from 'react';
import { motion } from 'framer-motion';

const CTASection: React.FC = () => {
  return (
    <section className="bg-[#C1D72E] py-32 md:py-48 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#0E2F1F]/10 blur-[120px] rounded-full -mr-64 -mt-64"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-white/30 blur-[120px] rounded-full -ml-64 -mb-64"></div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl md:text-8xl font-black text-[#0E2F1F] uppercase mb-12 leading-[0.9] tracking-tighter">
            Stop banking. <br />
            Start <span className="underline decoration-[#0E2F1F]/20 underline-offset-8">building.</span>
          </h2>
          <p className="text-xl md:text-2xl text-[#0E2F1F]/70 mb-16 font-medium max-w-2xl mx-auto">
            Join 100,000+ business owners who are on the money with Relay. Sign up in 10 minutes.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-[#0E2F1F] text-[#C1D72E] px-12 py-6 rounded-full text-xl font-black uppercase tracking-widest shadow-2xl hover:bg-black transition-all w-full sm:w-auto"
            >
              Get Started Now
            </motion.button>
            <button className="text-[#0E2F1F] font-black uppercase tracking-widest text-sm hover:opacity-60 transition-opacity">
              Contact Sales
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;