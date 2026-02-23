/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  Leaf, 
  Trash2, 
  AlertTriangle, 
  CheckCircle2, 
  TrendingUp, 
  HeartPulse, 
  Coins, 
  ArrowRight,
  ChevronDown,
  Info
} from "lucide-react";

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" }
};

const staggerContainer = {
  initial: {},
  whileInView: {
    transition: {
      staggerChildren: 0.1
    }
  },
  viewport: { once: true }
};

export default function App() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Leaf className="w-6 h-6 text-brand-green" />
            <span className="font-bold text-xl tracking-tight text-white">Vrikshaa</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
            <button onClick={() => scrollToSection('what-is')} className="hover:text-brand-green transition-colors">What is it?</button>
            <button onClick={() => scrollToSection('why-matters')} className="hover:text-brand-green transition-colors">Why it matters</button>
            <button onClick={() => scrollToSection('india')} className="hover:text-brand-green transition-colors">India Context</button>
            <button onClick={() => scrollToSection('how-to')} className="hover:text-brand-green transition-colors">How to help</button>
          </div>
          <button 
            onClick={() => scrollToSection('cta')}
            className="bg-brand-green text-white px-5 py-2 rounded-lg text-sm font-semibold hover:bg-green-700 transition-all shadow-sm"
          >
            Start Today
          </button>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section className="relative h-screen flex items-center justify-center overflow-hidden pt-16">
          <div className="absolute inset-0 z-0">
            <img
              src="https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&q=80&w=2070"
              alt="Waste segregation bins"
              className="w-full h-full object-cover opacity-10"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black via-black/50 to-black" />
          </div>

          <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
                Segregate Today.<br />
                <span className="text-brand-green">Sustain Tomorrow.</span>
              </h1>
              <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
                Waste segregation is a simple step that protects our environment, health, and future. 
                Join the movement towards a cleaner planet.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button 
                  onClick={() => scrollToSection('what-is')}
                  className="w-full sm:w-auto bg-brand-green text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-green-700 transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2 group"
                >
                  Learn How <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 1 }}
              className="absolute bottom-10 left-1/2 -translate-x-1/2"
            >
              <ChevronDown className="w-6 h-6 text-slate-400 animate-bounce" />
            </motion.div>
          </div>
        </section>

        {/* What is Waste Segregation? */}
        <section id="what-is" className="py-24 bg-black">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <motion.div {...fadeIn}>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">What is Waste Segregation?</h2>
                <p className="text-lg text-slate-400 mb-6 leading-relaxed">
                  Waste segregation means dividing waste into different categories based on its properties. 
                  When we mix everything together, it becomes nearly impossible to recycle or process effectively, 
                  leading to massive landfills and environmental pollution.
                </p>
                <div className="flex items-start gap-4 p-4 bg-blue-900/20 rounded-xl border border-blue-500/30">
                  <Info className="w-6 h-6 text-blue-400 shrink-0 mt-1" />
                  <p className="text-sm text-blue-200 leading-relaxed">
                    Proper segregation at the source is the single most important step in the waste management cycle. 
                    It ensures that recyclables are recovered and organic waste is composted.
                  </p>
                </div>
              </motion.div>

              <motion.div 
                variants={staggerContainer}
                initial="initial"
                whileInView="whileInView"
                viewport={{ once: true }}
                className="grid gap-6"
              >
                {[
                  { 
                    title: "Wet Waste", 
                    desc: "Organic waste like food scraps, vegetable peels, and garden waste. Can be composted.", 
                    icon: Leaf, 
                    color: "bg-green-900/20 text-green-400 border-green-500/30" 
                  },
                  { 
                    title: "Dry Waste", 
                    desc: "Recyclable materials like paper, plastic, metal, and glass. Can be repurposed.", 
                    icon: Trash2, 
                    color: "bg-blue-900/20 text-blue-400 border-blue-500/30" 
                  },
                  { 
                    title: "Hazardous Waste", 
                    desc: "Toxic items like batteries, chemicals, and medical waste. Needs special handling.", 
                    icon: AlertTriangle, 
                    color: "bg-amber-900/20 text-amber-400 border-amber-500/30" 
                  }
                ].map((item, idx) => (
                  <motion.div 
                    key={idx}
                    variants={fadeIn}
                    className={`p-6 rounded-2xl border ${item.color} hover:bg-white/5 transition-all cursor-default group`}
                  >
                    <div className="flex items-center gap-4 mb-3">
                      <div className={`p-3 rounded-xl ${item.color} bg-black group-hover:scale-110 transition-transform`}>
                        <item.icon className="w-6 h-6" />
                      </div>
                      <h3 className="text-xl font-bold text-white">{item.title}</h3>
                    </div>
                    <p className="text-slate-400 leading-relaxed">{item.desc}</p>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        </section>

        {/* Why It Matters */}
        <section id="why-matters" className="py-24 bg-zinc-950">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div {...fadeIn} className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Why It Matters</h2>
              <p className="text-lg text-slate-400 max-w-2xl mx-auto">
                Our choices at home have global consequences. Segregation isn't just about trash; it's about survival.
              </p>
            </motion.div>

            <motion.div 
              variants={staggerContainer}
              initial="initial"
              whileInView="whileInView"
              viewport={{ once: true }}
              className="grid md:grid-cols-3 gap-8"
            >
              {[
                {
                  title: "Environmental Impact",
                  desc: "Reduces the burden on landfills, prevents soil and water contamination, and lowers greenhouse gas emissions.",
                  icon: Leaf,
                  accent: "text-green-400"
                },
                {
                  title: "Health Impact",
                  desc: "Prevents the spread of diseases from rotting waste and reduces toxic fumes from landfill fires.",
                  icon: HeartPulse,
                  accent: "text-red-400"
                },
                {
                  title: "Economic Impact",
                  desc: "Creates jobs in the recycling industry and saves money by recovering valuable raw materials.",
                  icon: Coins,
                  accent: "text-amber-400"
                }
              ].map((card, idx) => (
                <motion.div 
                  key={idx}
                  variants={fadeIn}
                  className="bg-black p-8 rounded-3xl border border-white/5 hover:border-white/20 hover:bg-white/5 transition-all"
                >
                  <card.icon className={`w-10 h-10 ${card.accent} mb-6`} />
                  <h3 className="text-xl font-bold text-white mb-4">{card.title}</h3>
                  <p className="text-slate-400 leading-relaxed">{card.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Waste in India */}
        <section id="india" className="py-24 bg-black">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <motion.div {...fadeIn}>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Waste Management in India</h2>
                <p className="text-lg text-slate-400 mb-8 leading-relaxed">
                  India generates over 62 million tonnes of waste annually. However, our segregation and processing 
                  rates remain a challenge. Improving these numbers is critical for our urban development and public health.
                </p>
                
                <div className="space-y-8">
                  {[
                    { label: "Total Waste Generated Annually", value: "62M Tonnes", percent: 100, color: "bg-zinc-800" },
                    { label: "Waste Properly Segregated", value: "Approx 40%", percent: 40, color: "bg-brand-green" },
                    { label: "Waste Lost to Landfills", value: "Approx 60%", percent: 60, color: "bg-amber-600" }
                  ].map((stat, idx) => (
                    <div key={idx}>
                      <div className="flex justify-between items-end mb-2">
                        <span className="text-sm font-semibold text-slate-400">{stat.label}</span>
                        <span className="text-lg font-bold text-white">{stat.value}</span>
                      </div>
                      <div className="h-3 w-full bg-zinc-900 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          whileInView={{ width: `${stat.percent}%` }}
                          transition={{ duration: 1.5, ease: "easeOut" }}
                          viewport={{ once: true }}
                          className={`h-full ${stat.color} rounded-full`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
              
              <motion.div {...fadeIn} className="relative">
                <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl border border-white/10">
                  <img 
                    src="https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?auto=format&fit=crop&q=80&w=1000" 
                    alt="Indian city waste management" 
                    className="w-full h-full object-cover opacity-80"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 bg-zinc-900 p-6 rounded-2xl shadow-xl border border-white/10 max-w-xs">
                  <TrendingUp className="w-8 h-8 text-brand-green mb-2" />
                  <p className="text-sm font-medium text-slate-200">
                    "With proper segregation, India can recover up to 90% of its waste value."
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* How You Can Help */}
        <section id="how-to" className="py-24 bg-zinc-950">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div {...fadeIn} className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">How You Can Help</h2>
              <p className="text-lg text-slate-400">
                Change starts at home. Follow this simple checklist to make a difference today.
              </p>
            </motion.div>

            <motion.div 
              variants={staggerContainer}
              initial="initial"
              whileInView="whileInView"
              viewport={{ once: true }}
              className="bg-black rounded-3xl border border-white/10 overflow-hidden"
            >
              {[
                "Use separate bins for wet and dry waste at home.",
                "Educate your family members and neighbors about segregation.",
                "Reduce single-use plastic usage whenever possible.",
                "Start composting your organic kitchen waste.",
                "Dispose of hazardous waste like batteries at designated centers.",
                "Support local waste pickers and recycling initiatives."
              ].map((item, idx) => (
                <motion.div 
                  key={idx}
                  variants={fadeIn}
                  className="flex items-center gap-4 p-6 border-b border-white/5 last:border-0 hover:bg-white/5 transition-colors"
                >
                  <div className="bg-green-900/30 p-1 rounded-full">
                    <CheckCircle2 className="w-5 h-5 text-green-400" />
                  </div>
                  <span className="text-slate-300 font-medium">{item}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Final CTA */}
        <section id="cta" className="py-32 bg-black text-center">
          <div className="max-w-4xl mx-auto px-4">
            <motion.div {...fadeIn}>
              <h2 className="text-4xl md:text-6xl font-bold text-white mb-8 tracking-tight">
                Small Action.<br />
                <span className="text-brand-green">Big Impact.</span>
              </h2>
              <p className="text-xl text-slate-400 mb-12 max-w-2xl mx-auto leading-relaxed">
                When we segregate waste, we reduce pollution, protect public health, and conserve valuable resources. 
                The planet is in our hands.
              </p>
              <button className="bg-brand-green text-white px-10 py-5 rounded-2xl text-xl font-bold hover:bg-green-700 transition-all shadow-xl hover:shadow-green-900/20 hover:-translate-y-1 active:translate-y-0">
                Start Today
              </button>
            </motion.div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-black text-white py-16 mt-auto border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <Leaf className="w-6 h-6 text-brand-green" />
                <span className="font-bold text-2xl tracking-tight">Vrikshaa</span>
              </div>
              <p className="text-slate-400 max-w-sm leading-relaxed">
                Empowering communities to manage waste responsibly for a sustainable and greener future. 
                Every piece of waste segregated is a step towards a cleaner Earth.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-6 text-lg">Quick Links</h4>
              <ul className="space-y-4 text-slate-500">
                <li><button onClick={() => scrollToSection('what-is')} className="hover:text-white transition-colors">What is it?</button></li>
                <li><button onClick={() => scrollToSection('why-matters')} className="hover:text-white transition-colors">Why it matters</button></li>
                <li><button onClick={() => scrollToSection('india')} className="hover:text-white transition-colors">India Context</button></li>
                <li><button onClick={() => scrollToSection('how-to')} className="hover:text-white transition-colors">How to help</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6 text-lg">Resources</h4>
              <ul className="space-y-4 text-slate-500">
                <li><a href="#" className="hover:text-white transition-colors">Composting Guide</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Recycling Centers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Local Policies</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Volunteer</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-white/5 flex flex-col md:row items-center justify-between gap-4 text-slate-600 text-sm">
            <p>© 2026 Vrikshaa Awareness Initiative. All rights reserved.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
