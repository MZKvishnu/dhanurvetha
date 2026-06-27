/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Instagram, Twitter, Mail, MapPin, Phone, Facebook, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-primary text-on-primary">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-gutter">
          <div className="space-y-6">
            <span className="font-serif text-3xl text-secondary-fixed">Dhanurveda gurukulam</span>
            <p className="text-white/60 leading-relaxed max-w-xs">
              Ancient Wisdom, Modern Precision. Dedicated to preserving and evolving the healing arts of Kerala.
            </p>
            <p className="text-sm text-white/40">© 2026 Dhanurveda gurukulam. All rights reserved.</p>
          </div>

          <div className="space-y-6">
            <h4 className="font-semibold tracking-[0.2em] uppercase text-sm text-secondary-fixed">Get in Touch</h4>
            <div className="space-y-4 text-white/70">
              <div className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-secondary-fixed shrink-0" />
                <span>Dhanurveda gurukulam kalari <br /> , karunagappalli, kerala 690523</span>
              </div>
              <div className="flex items-center gap-4">
                <Phone className="w-5 h-5 text-secondary-fixed shrink-0" />
                <span>+91 7594064500</span>
              </div>
              <div className="flex items-center gap-4">
                <Mail className="w-5 h-5 text-secondary-fixed shrink-0" />
                <span>kashivishnu8943@gmail.com</span>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="font-semibold tracking-[0.2em] uppercase text-sm text-secondary-fixed">Follow Our Journey</h4>
            <div className="flex gap-6">
              <a href="https://www.instagram.com/dhanurveda.gurukulam?igsh=bWZqbnViM3YwbzIw" className="w-10 h-10 border border-white/20 rounded-full flex items-center justify-center hover:bg-secondary-fixed hover:text-primary transition-all">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="https://youtube.com/@healthandwealth-y7j?si=w7LQuf0into4hZ2y" className="w-10 h-10 border border-white/20 rounded-full flex items-center justify-center hover:bg-secondary-fixed hover:text-primary transition-all">
                <Youtube className="w-5 h-5" />
              </a>
              <a href="https://www.facebook.com/share/1BHpmDETAL/" className="w-10 h-10 border border-white/20 rounded-full flex items-center justify-center hover:bg-secondary-fixed hover:text-primary transition-all">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
