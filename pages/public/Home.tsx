import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck, Zap, Target } from 'lucide-react';
import { Button } from '../../components/ui/Button';

const Home = () => {
  const features = [
    { icon: ShieldCheck, title: "Certified Protection", desc: "Law enforcement grade equipment verified for civilian use." },
    { icon: Zap, title: "High Voltage", desc: "Maximum stopping power stun devices tailored for immediate defense." },
    { icon: Target, title: "Precision Engineering", desc: "Tools designed for accuracy and reliability under pressure." },
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1552346154-21d32810aba3?q=80&w=2070&auto=format&fit=crop" 
            alt="Tactical Gear Background" 
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-dark-900/40 via-dark-900/70 to-dark-900" />
          <div className="absolute inset-0 bg-black/30" />
        </div>

        {/* Content */}
        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-gold-500 font-bold tracking-[0.3em] uppercase text-sm md:text-base mb-4 drop-shadow-lg">
              Defend What Matters
            </h2>
            <h1 className="font-serif text-5xl md:text-7xl lg:text-9xl font-bold text-white mb-8 leading-none drop-shadow-2xl">
              ELOHIM <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-gold-600">EMPIRE</span>
            </h1>
            <p className="text-zinc-200 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed font-medium drop-shadow-md">
              Premium self-defense equipment designed for the modern protector. 
              Sophisticated security solutions for peace of mind in an unpredictable world.
            </p>
            <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
              <Link to="/shop" className="w-full md:w-auto">
                <Button className="w-full md:w-auto min-w-[200px] shadow-xl shadow-gold-500/10">
                  Shop Collection <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link to="/shop" className="w-full md:w-auto">
                <Button variant="outline" className="w-full md:w-auto min-w-[200px] bg-black/40 backdrop-blur-sm border-gold-500/50 text-gold-400 hover:bg-gold-500 hover:text-black hover:border-gold-500">
                  View Catalog
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-dark-900 relative">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="p-8 border border-zinc-800 bg-dark-800/50 backdrop-blur-sm hover:border-gold-600/50 transition-all duration-300 group hover:-translate-y-1"
              >
                <div className="w-16 h-16 rounded-full bg-zinc-900/80 flex items-center justify-center mb-6 group-hover:bg-gold-500/10 transition-colors">
                    <feature.icon className="w-8 h-8 text-gold-500 group-hover:scale-110 transition-transform duration-300" />
                </div>
                <h3 className="font-serif text-xl font-bold text-white mb-3 group-hover:text-gold-500 transition-colors">{feature.title}</h3>
                <p className="text-zinc-400 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Banner */}
      <section className="py-24 bg-gold-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-gold-700/50 to-transparent"></div>
        <div className="container mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
          <div>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-black mb-2">READY TO EQUIP?</h2>
            <p className="text-black/80 font-bold text-lg tracking-wide">JOIN THE ELITE. SECURE YOUR SAFETY TODAY.</p>
          </div>
          <Link to="/shop">
            <Button className="bg-black text-gold-500 border-2 border-black hover:bg-zinc-900 hover:text-gold-400 hover:border-zinc-900 min-w-[200px] shadow-2xl">
              Browse Catalog
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;