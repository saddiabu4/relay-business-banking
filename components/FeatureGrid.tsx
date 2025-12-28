
import React from 'react';
import { motion, Variants } from 'framer-motion';
import { Wallet, CreditCard, Repeat, BarChart3, ShieldCheck, Zap } from 'lucide-react';

const FeatureGrid: React.FC = () => {
  const features = [
    { title: "No monthly fees", desc: "No maintenance fees, no overdraft fees, and no minimum balances.", icon: <Wallet size={32} /> },
    { title: "Smart card control", desc: "Issue physical and virtual Visa® debit cards in seconds with spending limits.", icon: <CreditCard size={32} /> },
    { title: "Seamless sync", desc: "Direct integrations with QuickBooks, Xero, and your favorite tools.", icon: <Repeat size={32} /> },
    { title: "Multiple accounts", desc: "Open up to 20 individual checking accounts for taxes, payroll, and more.", icon: <BarChart3 size={32} /> },
    { title: "Iron-clad security", desc: "FDIC insured up to $250,000 and Visa® Zero Liability protection.", icon: <ShieldCheck size={32} /> },
    { title: "Lightning payments", desc: "Send ACH, wires, and checks with the click of a button.", icon: <Zap size={32} /> },
  ];

  // Fix: Explicitly type variants to avoid 'ease' string inference mismatch
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  // Fix: Explicitly type variants to avoid 'ease' string inference mismatch
  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section className="bg-[#F5F2ED] py-32 border-y border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 mb-24">
          <div className="max-w-2xl">
            <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-none mb-8">
              Everything your <br />
              <span className="text-[#0E2F1F]/40">bank should be</span>
            </h2>
            <p className="text-xl text-gray-600 font-medium">
              We've re-imagined business banking from the ground up to save you time and uncomplicate your cash flow.
            </p>
          </div>
          <button className="h-fit px-8 py-4 bg-[#0E2F1F] text-[#C1D72E] font-black uppercase text-sm tracking-widest rounded-full hover:bg-black transition-colors">
            Explore Features
          </button>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature, idx) => (
            <motion.div 
              key={idx}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="bg-white p-10 rounded-2xl shadow-sm border border-gray-100 hover:shadow-2xl hover:border-[#C1D72E] transition-all duration-300"
            >
              <div className="w-16 h-16 bg-[#F5F2ED] text-[#0E2F1F] rounded-2xl flex items-center justify-center mb-8 transition-colors group-hover:bg-[#C1D72E]">
                {feature.icon}
              </div>
              <h3 className="text-2xl font-black uppercase tracking-tight mb-4">{feature.title}</h3>
              <p className="text-gray-500 leading-relaxed font-medium">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default FeatureGrid;
