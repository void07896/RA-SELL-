
import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="space-y-20 pb-24">
      {/* Brand Story Hero */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <img 
          src="https://picsum.photos/id/20/1920/1080" 
          alt="Boutique Interior" 
          className="absolute inset-0 w-full h-full object-cover brightness-[0.3]"
        />
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-5xl md:text-7xl font-serif mb-6">Our Legacy</h1>
          <p className="text-gold uppercase tracking-[0.5em] text-sm font-bold">Est. 2012</p>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-4xl mx-auto px-4 text-center space-y-8">
        <h2 className="text-3xl font-serif text-charcoal">Redefining the Showroom Experience</h2>
        <div className="space-y-6 text-gray-500 leading-relaxed font-light text-lg">
          <p>
            RA SELL was born out of a desire to create a sanctuary for the discerning individual. We believe that fashion is more than just clothing; it is an extension of one's identity and a silent communicator of status and grace.
          </p>
          <p>
            Located in the heart of the luxury fashion district, our showroom offers a curated selection of global haute couture, alongside our own signature collections crafted from the finest materials sourced across the continents.
          </p>
        </div>
      </section>

      {/* Contact & Location */}
      <section className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-20">
        <div className="space-y-10">
          <h3 className="text-3xl font-serif">Visit the Boutique</h3>
          <div className="space-y-8">
            <div className="flex items-start space-x-6">
              <div className="bg-gold/10 p-4 rounded-full text-gold">
                <MapPin size={24} />
              </div>
              <div>
                <h4 className="font-serif text-xl mb-1">Global Flagship</h4>
                <p className="text-gray-500 text-sm">12 Fashion Avenue, Couture District<br />New York, NY 10001</p>
              </div>
            </div>
            <div className="flex items-start space-x-6">
              <div className="bg-gold/10 p-4 rounded-full text-gold">
                <Phone size={24} />
              </div>
              <div>
                <h4 className="font-serif text-xl mb-1">Concierge</h4>
                <p className="text-gray-500 text-sm">+1 (555) 012-RASELL</p>
              </div>
            </div>
            <div className="flex items-start space-x-6">
              <div className="bg-gold/10 p-4 rounded-full text-gold">
                <Clock size={24} />
              </div>
              <div>
                <h4 className="font-serif text-xl mb-1">Hours</h4>
                <p className="text-gray-500 text-sm">Mon - Sat: 10:00 AM - 08:00 PM<br />Sun: By Appointment Only</p>
              </div>
            </div>
          </div>
        </div>
        <div className="h-[400px] bg-gray-100 rounded-3xl overflow-hidden relative">
          <img 
            src="https://picsum.photos/id/111/800/800" 
            alt="Storefront" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="bg-white/90 backdrop-blur p-6 shadow-2xl text-center rounded-2xl">
              <p className="text-xs uppercase tracking-widest font-bold mb-2">Book a Private Appointment</p>
              <button className="bg-gold text-white px-8 py-3 uppercase text-[10px] tracking-widest font-bold hover:bg-charcoal transition-colors">Select a Time</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
