import React from 'react';
import { motion } from 'framer-motion';

const Step: React.FC<{ 
  number: string, 
  title: string, 
  desc: string, 
  img: string, 
  reverse?: boolean 
}> = ({ number, title, desc, img, reverse }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true, margin: "-100px" }}
      className={`flex flex-col ${reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-16 md:gap-32 mb-40 last:mb-0`}
    >
      <div className="flex-1 space-y-8">
        <div className="flex items-center gap-6">
          <div className="w-16 h-16 flex items-center justify-center border-4 border-[#C1D72E] text-3xl font-black text-[#0E2F1F]">
            {number}
          </div>
          <h3 className="text-4xl md:text-5xl font-black uppercase tracking-tighter leading-tight">{title}</h3>
        </div>
        <p className="text-xl text-gray-500 leading-relaxed font-medium max-w-lg">
          {desc}
        </p>
        <button className="flex items-center gap-2 font-black uppercase text-sm tracking-widest text-[#0E2F1F] hover:text-[#C1D72E] transition-colors">
          Learn More <span>→</span>
        </button>
      </div>
      <div className="flex-1 group">
        <div className="relative rounded-[2rem] overflow-hidden shadow-[0_40px_80px_-20px_rgba(0,0,0,0.1)] transition-transform duration-500 group-hover:scale-[1.02]">
          <img src={img} alt={title} className="w-full h-[450px] object-cover" />
          <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors"></div>
        </div>
      </div>
    </motion.div>
  );
};

const StepsSection: React.FC = () => {
  return (
    <section className="bg-white py-32 md:py-48">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-32 max-w-3xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="inline-block bg-[#C1D72E] px-4 py-1 text-[10px] font-black uppercase tracking-[0.3em] mb-6"
          >
            How it works
          </motion.div>
          <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-8">
            Manage your money <br /> 
            <span className="text-[#0E2F1F]/40">like a pro</span>
          </h2>
        </div>

        <Step 
          number="01"
          title="Collect your income"
          desc="Connect all your sales channels and payout accounts. See your total revenue flow into one dashboard, updated in real-time."
          img="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1000"
        />
        <Step 
          number="02"
          title="Earmark the essentials"
          desc="Automate transfers into separate accounts for taxes, payroll, and growth. Never wonder if you have enough saved for Uncle Sam again."
          img="https://images.unsplash.com/photo-1553729459-efe14ef6055d?auto=format&fit=crop&q=80&w=1000"
          reverse
        />
        <Step 
          number="03"
          title="Analyze and grow"
          desc="Deep dive into your spending patterns with detailed transaction data. Identify savings and reinvest into your business growth."
          img="https://images.unsplash.com/photo-1543286386-713bdd548da4?auto=format&fit=crop&q=80&w=1000"
        />
      </div>
    </section>
  );
};

export default StepsSection;