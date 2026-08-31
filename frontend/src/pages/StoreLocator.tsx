import React, { useState } from 'react';
import { MapPin, Phone, Clock, Navigation } from 'lucide-react';
import { motion } from 'framer-motion';

const stores = [
    {
        id: 1,
        name: 'Vintora Flagship - Downtown',
        address: '123 Premium Retail Blvd, New York, NY 10001',
        phone: '(555) 123-4567',
        hours: 'Mon-Sat: 10am - 9pm | Sun: 11am - 6pm',
        services: ['In-store pickup', 'Sommelier on site', 'Tasting room']
    },
    {
        id: 2,
        name: 'Vintora Reserve - Westside',
        address: '456 Luxury Lane, New York, NY 10002',
        phone: '(555) 987-6543',
        hours: 'Mon-Sat: 11am - 10pm | Sun: 12pm - 5pm',
        services: ['In-store pickup', 'Rare spirits vault']
    }
];

export const StoreLocator: React.FC = () => {
    const [activeStore, setActiveStore] = useState(stores[0]);

    const handleDirections = (store: any) => {
        setActiveStore(store);
        window.open(`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(store.address)}`, '_blank');
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="text-center mb-16">
                <h1 className="text-4xl md:text-5xl font-serif text-white mb-4">Find a Store</h1>
                <div className="w-16 h-1 bg-premium-burgundy mx-auto mb-6"></div>
                <p className="text-gray-400 max-w-2xl mx-auto">
                    Visit one of our premium retail locations to explore our curated collections in person.
                    Our experts are ready to assist you.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                <div className="space-y-6">
                    {stores.map((store, idx) => (
                        <motion.div
                            key={store.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            className="bg-premium-wood/40 border border-white/10 rounded-lg p-6 hover:border-premium-gold/50 transition-colors"
                        >
                            <h3 className="text-2xl font-serif text-white mb-4">{store.name}</h3>

                            <div className="space-y-3 mb-6">
                                <div className="flex items-start text-gray-300">
                                    <MapPin className="w-5 h-5 text-premium-gold mr-3 flex-shrink-0 mt-0.5" />
                                    <span>{store.address}</span>
                                </div>
                                <div className="flex items-start text-gray-300">
                                    <Phone className="w-5 h-5 text-premium-gold mr-3 flex-shrink-0 mt-0.5" />
                                    <span>{store.phone}</span>
                                </div>
                                <div className="flex items-start text-gray-300">
                                    <Clock className="w-5 h-5 text-premium-gold mr-3 flex-shrink-0 mt-0.5" />
                                    <span>{store.hours}</span>
                                </div>
                            </div>

                            <div className="mb-6">
                                <h4 className="text-xs uppercase tracking-wider text-gray-500 mb-2 font-bold">Available Services</h4>
                                <div className="flex flex-wrap gap-2">
                                    {store.services.map(s => (
                                        <span key={s} className="px-3 py-1 bg-white/5 border border-white/10 rounded text-xs text-gray-300">{s}</span>
                                    ))}
                                </div>
                            </div>

                            <button
                                onClick={() => handleDirections(store)}
                                className={`w-full py-3 border font-bold uppercase tracking-wider text-sm transition-colors flex items-center justify-center gap-2 ${activeStore.id === store.id ? 'bg-premium-gold text-black border-premium-gold' : 'border-premium-gold text-premium-gold hover:bg-premium-gold hover:text-black'}`}
                            >
                                <Navigation className="w-4 h-4" /> {activeStore.id === store.id ? 'Route Active' : 'Get Directions'}
                            </button>
                        </motion.div>
                    ))}
                </div>

                {/* Map Implementation */}
                <motion.div
                    key={activeStore.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-black/80 rounded-lg border border-white/10 overflow-hidden h-[500px] lg:h-auto lg:min-h-[600px] relative flex flex-col items-center justify-center"
                >
                    <div className="absolute top-0 left-0 w-full p-4 bg-black/60 backdrop-blur-sm z-10 border-b border-white/10">
                        <h3 className="text-xl font-serif text-white">{activeStore.name}</h3>
                        <p className="text-sm text-premium-gold">{activeStore.address}</p>
                    </div>
                    <iframe
                        src={`https://maps.google.com/maps?q=${encodeURIComponent(activeStore.address)}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
                        width="100%"
                        height="100%"
                        frameBorder="0"
                        style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) brightness(80%) contrast(150%)' }}
                        allowFullScreen
                        aria-hidden="false"
                        tabIndex={0}
                        title="Interactive Map"
                    ></iframe>
                </motion.div>
            </div>
        </div>
    );
};
