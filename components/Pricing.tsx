
import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const Pricing: React.FC = () => {
  const plans = [
    {
      name: "Standard",
      price: "0",
      desc: "Perfect for new founders getting started.",
      features: ["Unlimited accounts", "Physical & virtual cards", "Automated transfers", "Team access (5 users)"],
      highlight: false
    },
    {
      name: "Relay Pro",
      price: "30",
      desc: "For growing teams needing more control.",
      features: ["All Standard features", "Same-day ACH", "Free outgoing wires", "Priority support", "Accounts Payable suite"],
      highlight: true
    }
  ];

  return (
    <section className="py-32 bg-[#F5F2ED]">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-6">Simple Pricing</h2>
          <p className="text-xl text-gray-500 font-medium">No hidden fees. No surprises.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {plans.map((plan, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className={`p-10 md:p-16 rounded-[3rem] border ${
                plan.highlight 
                ? 'bg-[#0E2F1F] text-white border-[#0E2F1F] shadow-2xl scale-105 relative z-10' 
                : 'bg-white text-[#0E2F1F] border-gray-100'
              }`}
            >
              {plan.highlight && (
                <div className="absolute top-8 right-8 bg-[#C1D72E] text-[#0E2F1F] text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full">
                  Recommended
                </div>
              )}
              <h3 className="text-2xl font-black uppercase tracking-tighter mb-2">{plan.name}</h3>
              <p className={`text-sm mb-10 font-medium ${plan.highlight ? 'text-white/60' : 'text-gray-400'}`}>
                {plan.desc}
              </p>
              <div className="flex items-baseline gap-2 mb-12">
                <span className="text-6xl font-black tracking-tighter">${plan.price}</span>
                <span className="font-bold text-sm uppercase opacity-40">/ Month</span>
              </div>
              
              <ul className="space-y-6 mb-16">
                {plan.features.map((f, j) => (
                  <li key={j} className="flex items-center gap-4 font-bold text-sm uppercase tracking-tight">
                    <Check size={18} className={plan.highlight ? 'text-[#C1D72E]' : 'text-green-500'} />
                    {f}
                  </li>
                ))}
              </ul>

              <button className={`w-full py-5 rounded-full font-black uppercase tracking-widest text-sm transition-all ${
                plan.highlight 
                ? 'bg-[#C1D72E] text-[#0E2F1F] hover:bg-white' 
                : 'bg-[#0E2F1F] text-white hover:bg-black'
              }`}>
                Start 14-day trial
              </button>
            </motion.div>
          ))}
        </div>
        
        <p className="mt-12 text-center text-xs font-bold uppercase tracking-widest text-gray-400">
          * Enterprise plans available for large organizations. <a href="#" className="text-[#0E2F1F] underline underline-offset-4">Contact us</a>
        </p>
      </div>
    </section>
  );
};

export default Pricing;
