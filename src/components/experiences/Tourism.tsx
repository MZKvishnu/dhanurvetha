import { motion } from 'motion/react';
import { MapPin, Camera, Sun, Leaf } from 'lucide-react';

export default function Tourism() {
  const highlights = [
    { icon: <MapPin className="w-5 h-5" />, title: 'Local Sightseeing' },
    { icon: <Leaf className="w-5 h-5" />, title: 'Nature Walks' },
    { icon: <Camera className="w-5 h-5" />, title: 'Photography Spots' },
    { icon: <Sun className="w-5 h-5" />, title: 'Sunrise Viewpoints' },
  ];

  return (
    <section id="tourism" className="py-24 md:py-32 bg-surface/50">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-sans text-sm tracking-[0.2em] uppercase text-primary font-semibold mb-4 block"
          >
            Explore Kayamkulam
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-4xl md:text-5xl text-on-surface mb-6 leading-tight"
          >
            Immersive Tourism
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-on-surface/70 text-lg leading-relaxed"
          >
           While Kayamkulam's historic Krishnapuram Palace and backwaters draw travelers in, the nearby Karunagappally region offers the famous Ochira Parabrahma Temple, the houseboat hub of Alumkadavu, and the picturesque Valiyazheekal Beach, promising a truly immersive tourism experience.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl overflow-hidden h-[400px] md:h-[500px]"
          >
            <img src="/trsm.jpg" alt="Kerala Landscape" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
          </motion.div>

          <div className="flex flex-col justify-center">
            <h3 className="font-serif text-3xl text-on-surface mb-6">Guided Excursions</h3>
            <p className="text-on-surface/70 leading-relaxed mb-8">
              Our expert local guides will take you on a journey through the heart of the Western Ghats. Discover hidden waterfalls, ancient temples, and vibrant local markets. Every tour is designed to be mindful, sustainable, and deeply enriching.
            </p>
            
            <div className="grid grid-cols-2 gap-y-6 gap-x-4">
              {highlights.map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * i }}
                  className="flex items-center gap-3 text-on-surface"
                >
                  <div className="text-primary">{item.icon}</div>
                  <span className="font-medium text-sm md:text-base">{item.title}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
