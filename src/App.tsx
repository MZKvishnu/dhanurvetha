/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Essence from './components/Essence';
import StickyScrollSection from './components/StickyScrollSection';
import Homestay from './components/experiences/Homestay';
import Tourism from './components/experiences/Tourism';
import Events from './components/experiences/Events';
import Products from './components/Products';
import Footer from './components/Footer';

export default function App() {
  const kalariItems = [
    {
      tag: 'Tradition',
      title: 'Kalaripayattu Gurukulam',
      description: "Our Kalaripayattu training is provided in a peaceful village atmosphere surrounded by traditional Kerala culture. We teach not only ancient martial art skills, but also the strong bond between Guru and Shishya through discipline, respect, and traditional values. Experience authentic Kalari training that nurtures both body and mind",
      subtitle: "Gurukkal : Kashi Vishnu",
      image: "/dv-kalari1.jpg"
    },
    {
      tag: 'Weaponry',
      title: 'Kolthari: Wooden Staff Mastery',
      description: 'Training with wooden weapons develops focus and precision. The staff becomes an extension of the self, teaching the practitioner the geometry of defense and the physics of force. Beyond physical combat, Kolthari serves as a neurological exercise, demanding high-level cognitive integration and split-second spatial awareness, ensuring the mind remains as agile as the body.'
    },
    {
      tag: 'Spirit',
      title: 'Ankathari: The Metal Edge',
      description: 'The final stage involves advanced metal weapons. It is here that the practitioner achieves true synchronization of mind, body, and instrument in the sacred Kalari pit. This phase transcends mere physical training, entering the realm of spiritual discipline where the flow of movement becomes a meditation, and the sharp edge of the blade represents the clarity of an enlightened and focused spirit.'
    }
  ];

  const kalariImages = [
    "/klr2.jpg",
    "/klr4.jpg",
    "/klr5.jpg"
  ];

  const ayurItems = [
    {
      tag: 'Restoration',
      title: 'Abhyangam: Full Body Massage',
      description: 'Our Ayurveda center offers a comprehensive range of Ayurvedic treatments. Please get in touch with us to learn more about our services. A rhythmic massage using medicated oils tailored to your Dosha. This treatment improves circulation, boosts immunity, and facilitates deep lymphatic drainage. Our practitioners use specific pressure points (Marmas) to release blocked energy and tension, ensuring that the healing properties of the herbal oils penetrate deep into the muscular and nervous tissues for lasting cellular rejuvenation.'
    },
    {
      tag: 'Clarity',
      title: 'Shirodhara: Oil Flow Therapy',
      description: "A continuous stream of warm oil poured onto the forehead. This clinical precision targeting the 'third eye' induces profound relaxation and treats neurological imbalances. The rhythmic flow creates a specific vibration that calms the central nervous system, effectively reducing anxiety, improving sleep quality, and sharpening mental clarity by harmonizing the brain's alpha-wave patterns."
    },
    {
      tag: 'Detox',
      title: 'Pizhichil: Royal Oil Bath',
      description: "Combining oil massage and heat therapy, Pizhichil is the ultimate rejuvenation process, strengthening muscles and soothing the nervous system. Often referred to as the 'Treatment of Kings', this luxurious therapy involves gallons of warm herbal oil continuously poured over the body. It is particularly effective for inflammatory conditions, promoting deep tissue healing and a significant boost to the body's natural detoxification processes."
    }
  ];

  const ayurImages = [
    "/ayr5.jpg",
    "/ayr6.jpg",
    "/ayr9.jpg"
  ];

  return (
    <div className="min-h-screen bg-surface selection:bg-secondary/30">
      <Navbar />
      <Hero />
      <Essence />

      <StickyScrollSection
        id="kalari"
        items={kalariItems}
        images={kalariImages}
        backgroundColor="#9c4322"
      />

      <div className="h-24 md:h-48" />

      <StickyScrollSection
        id="ayurvedam"
        items={ayurItems}
        images={ayurImages}
        backgroundColor="#01261f"
        reverse
      />

      <Homestay />
      <Tourism />
      <Events />
      <Products />
      <Footer />
    </div>
  );
}
