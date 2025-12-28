
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const FAQ: React.FC = () => {
  const faqs = [
    {
      q: "Is Relay a bank?",
      a: "Relay is a financial technology company, not a bank. Banking services are provided by Evolve Bank & Trust and Thread Bank; Members FDIC."
    },
    {
      q: "Can I open multiple accounts?",
      a: "Yes! You can open up to 20 individual business checking accounts to organize your taxes, payroll, and more."
    },
    {
      q: "Are there any hidden fees?",
      a: "No. We believe in transparency. There are no overdraft fees, no maintenance fees, and no minimum balances for our Standard accounts."
    },
    {
      q: "Is my money insured?",
      a: "Yes, your deposits are FDIC insured up to $250,000 through our partner banks."
    }
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-32 bg-white">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-24">
          <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-6">Common Questions</h2>
          <p className="text-xl text-gray-500 font-medium italic">Everything you need to know about banking with us.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="border-b border-gray-100 last:border-0">
              <button 
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full py-10 flex justify-between items-center text-left group"
              >
                <span className="text-xl md:text-2xl font-black uppercase tracking-tight group-hover:text-[#C1D72E] transition-colors">
                  {faq.q}
                </span>
                <div className={`p-2 rounded-full transition-all ${openIndex === i ? 'bg-[#0E2F1F] text-white rotate-180' : 'bg-gray-50 text-gray-400'}`}>
                  {openIndex === i ? <Minus size={20} /> : <Plus size={20} />}
                </div>
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <p className="pb-10 text-lg text-gray-500 leading-relaxed font-medium">
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
