import { motion } from 'motion/react';
import { Home, Coffee, Wifi, Map } from 'lucide-react';

export default function Homestay() {
  const amenities = [
    { icon: <Home className="w-6 h-6" />, label: 'Gurukulam Homestay' },
    { icon: <Coffee className="w-6 h-6" />, label: 'Home Meals' },
    { icon: <Wifi className="w-6 h-6" />, label: 'High-speed WiFi' },
    { icon: <Map className="w-6 h-6" />, label: 'Guided Treks' }
  ];

  return (
    <section id="homestay" className="py-24 md:py-32 bg-surface">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="flex flex-col md:flex-row items-center gap-12 md:gap-24">
          
          {/* Image Grid */}
          <div className="w-full md:w-1/2 grid grid-cols-2 gap-4">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="col-span-2 h-64 md:h-80 rounded-2xl overflow-hidden"
            >
              <img src="/dv-home1.jpg" alt="Homestay Exterior" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="h-48 md:h-64 rounded-2xl overflow-hidden"
            >
              <img src="/gorukulam1.jpg" alt="Homestay Interior" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="h-48 md:h-64 rounded-2xl overflow-hidden"
            >
              <img src="/gkl1.jpg" alt="Surroundings" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            </motion.div>
          </div>

          {/* Text Content */}
          <div className="w-full md:w-1/2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="font-sans text-sm tracking-[0.2em] uppercase text-primary font-semibold mb-4 block">
                Accommodations
              </span>
              <h2 className="font-serif text-4xl md:text-5xl text-on-surface mb-6 leading-tight">
                village <br/><span className="text-primary italic">Homestay</span>
              </h2>
              <p className="text-on-surface/70 text-lg leading-relaxed mb-8">
                Experience the authentic Kerala lifestyle in our eco-friendly homestays. Built using traditional Vastu architecture, our cottages offer a serene environment that naturally cools the body and calms the mind. Wake up to the sound of exotic birds and the misty views of the surrounding plantations.
              </p>

              <div className="grid grid-cols-2 gap-6 mb-10">
                {amenities.map((item, index) => (
                  <div key={index} className="flex items-center gap-3 text-on-surface/80">
                    <div className="text-primary p-2 bg-primary/10 rounded-full">
                      {item.icon}
                    </div>
                    <span className="font-medium">{item.label}</span>
                  </div>
                ))}
              </div>

              <a
                href="#contact"
                className="inline-block border-2 border-primary text-primary px-8 py-3 rounded-lg font-semibold tracking-wider uppercase hover:bg-primary hover:text-white transition-colors"
              >
                connect with us
              </a>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
