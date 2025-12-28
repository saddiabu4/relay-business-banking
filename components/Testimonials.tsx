import React from 'react';
import { motion } from 'framer-motion';

const Testimonials: React.FC = () => {
  return (
    <section className="bg-white py-32 md:py-48">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-6">
            Trusted by <br />
            <span className="text-[#0E2F1F]/40">thousands of owners</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-4">
             <motion.div 
               whileHover={{ scale: 1.02 }}
               className="relative rounded-3xl overflow-hidden shadow-2xl"
             >
                <img 
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=800" 
                  alt="Customer" 
                  className="w-full h-[500px] object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/80 to-transparent text-white">
                  <h4 className="font-black text-xl mb-1 uppercase tracking-tight">Marcus Thompson</h4>
                  <p className="text-white/60 text-xs font-bold uppercase tracking-widest">Founder, Atlas Media</p>
                </div>
             </motion.div>
          </div>
          <div className="lg:col-span-8 lg:pl-16 space-y-10">
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-3xl md:text-5xl font-light text-[#0E2F1F] leading-tight"
            >
              "Relay transformed how we handle our agency's finances. The multi-account setup alone saved us 10+ hours a month on manual bookkeeping. It's the banking experience I always wished for."
            </motion.p>
            <div className="flex items-center gap-8 py-8 border-t border-gray-100">
               <div className="flex gap-1">
                 {[1,2,3,4,5].map(i => <span key={i} className="text-[#C1D72E] text-2xl">★</span>)}
               </div>
               <div className="text-sm font-black uppercase tracking-[0.2em] text-gray-400">
                 Rated Excellent on Trustpilot
               </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 opacity-20 grayscale">
               <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/Shopify_Logo.png/640px-Shopify_Logo.png" alt="Shopify" className="h-6 object-contain" />
               <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Square_Inc._logo.svg/1200px-Square_Inc._logo.svg.png" alt="Square" className="h-6 object-contain" />
               <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/ba/Stripe_Logo%2C_revised_2016.svg/1200px-Stripe_Logo%2C_revised_2016.svg.png" alt="Stripe" className="h-6 object-contain" />
               <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/3/39/PayPal_logo.svg/1200px-PayPal_logo.svg.png" alt="PayPal" className="h-6 object-contain" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;