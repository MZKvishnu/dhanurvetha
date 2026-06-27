import { motion } from 'motion/react';
import { Calendar, Users, Award } from 'lucide-react';
import { i } from 'motion/react-client';

export default function Events() {
  const eventsList = [
   {
    id: 1,
    imgurl: '/evt1.jpg'
   },
   {
    id: 2,
    imgurl: '/evt2.jpg'
   },
   {
    id: 3,
    imgurl: '/evt3.jpg'
   },
   {
    id: 4,
    imgurl: '/evt4.jpg'
   }
  ];

  return (
    <section id="events" className="py-24 md:py-32 bg-surface">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">

        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-sans text-sm tracking-[0.2em] uppercase text-primary font-semibold mb-4 block"
          >
            events
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-4xl md:text-5xl text-on-surface mb-6 leading-tight"
          >
            our vibrant programs
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-on-surface/70 text-lg leading-relaxed"
          >
           These precious moments from my Kalari journey are deeply cherished and close to my heart. I take immense pride in passing on the purity of this ancient tradition without losing its essence. Going forward, I will always be at the forefront, doing everything in my power to share the greatness of Kalari and the magnificent benefits of Ayurveda with others.
          </motion.p>
        </div>

<div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full mx-auto">
  {eventsList.map((event) => (
    <div key={event.id} className="bg-surface border border-primary/10 rounded-2xl shadow-sm">
      <img src={event.imgurl} alt={`Event ${event.id}`} className="w-full h-full rounded-lg mb-4" />
    </div>
  ))}
</div>

      </div>
    </section>
  );
}
