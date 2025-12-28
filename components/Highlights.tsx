
import React from 'react';
import { motion } from 'framer-motion';
import { Target, Zap, Globe, Users } from 'lucide-react';

const Highlights: React.FC = () => {
  const items = [
    {
      icon: <Target className="text-[#C1D72E]" size={32} />,
      title: "Built for scaling",
      desc: "Whether you're a solopreneur or a team of 50, our infrastructure grows with you."
    },
    {
      icon: <Zap className="text-[#C1D72E]" size={32} />,
      title: "Real-time visibility",
      desc: "No more waiting for statements. See every penny enter and exit in real-time."
    },
    {
      icon: <Globe className="text-[#C1D72E]" size={32} />,
      title: "Global ready",
      desc: "Send international wires and manage multiple currencies with competitive rates."
    },
    {
      icon: <Users className="text-[#C1D72E]" size={32} />,
      title: "Team collaboration",
      desc: "Give your team access with granular permissions and individual card limits."
    }
  ];

  return (
    <section className="bg-[#0E2F1F] py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter leading-none mb-10">
              Why founders <br />
              <span className="text-[#C1D72E]/40 italic">choose Relay</span>
            </h2>
            <p className="text-xl text-white/50 mb-12 max-w-lg leading-relaxed">
              We understand the unique challenges of business owners. That's why we've built more than just a bank account.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-[#C1D72E] text-[#0E2F1F] px-10 py-5 rounded-full font-black uppercase tracking-widest text-sm"
            >
              Open Your Account
            </motion.button>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {items.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="bg-white/5 border border-white/10 p-8 rounded-[2rem] hover:bg-white/10 transition-colors group"
              >
                <div className="mb-6 transform group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <h3 className="text-xl font-black text-white uppercase mb-4 tracking-tight">{item.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Highlights;
