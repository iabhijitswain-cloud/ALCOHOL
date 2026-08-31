import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const categories = [
    { name: 'Whisky', desc: 'Premium whisky collection', image: 'https://images.unsplash.com/photo-1527281400683-1aae777175f8?q=80&w=800&auto=format&fit=crop' },
    { name: 'Wine', desc: 'Red, white and sparkling', image: 'https://images.unsplash.com/photo-1588597171317-068340d82991?q=80&w=800&auto=format&fit=crop' },
    { name: 'Vodka', desc: 'Premium vodka collection', image: 'https://images.unsplash.com/photo-1614316938228-5645511b069d?q=80&w=800&auto=format&fit=crop' },
    { name: 'Rum', desc: 'Dark, white and aged rum', image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?q=80&w=800&auto=format&fit=crop' },
    { name: 'Gin', desc: 'Classic and craft gin', image: 'https://images.unsplash.com/photo-1609951651556-5334e2706168?q=80&w=800&auto=format&fit=crop' },
    { name: 'Beer', desc: 'Domestic and craft selections', image: 'https://images.unsplash.com/photo-1538428494232-9c0d8a3ab403?q=80&w=800&auto=format&fit=crop' }
];

export const Home: React.FC = () => {
    return (
        <div className="w-full">
            {/* Hero Section */}
            <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
                {/* Background image with overlay */}
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1516997121675-4c2d1684aa3e?q=80&w=2000&auto=format&fit=crop"
                        alt="Premium Bar"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-premium-dark via-premium-dark/80 to-transparent"></div>
                </div>

                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="max-w-2xl"
                    >
                        <h1 className="text-5xl md:text-7xl font-serif text-white mb-6 leading-tight">
                            Discover Your <span className="text-premium-gold italic">Perfect Pour.</span>
                        </h1>
                        <p className="text-lg md:text-xl text-gray-300 mb-10 leading-relaxed font-light">
                            Explore a curated collection of wines, spirits and premium beverages from trusted brands.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <Link to="/catalogue" className="px-8 py-4 bg-premium-gold hover:bg-yellow-600 text-black font-bold uppercase tracking-wider text-sm transition-colors text-center inline-flex justify-center items-center gap-2">
                                Explore Collection
                                <ArrowRight size={16} />
                            </Link>
                            <Link to="/stores" className="px-8 py-4 bg-transparent border border-white hover:bg-white/10 text-white font-bold uppercase tracking-wider text-sm transition-colors text-center">
                                Visit Our Store
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Categories Section */}
            <section className="py-24 bg-premium-dark max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-serif text-white mb-4">Curated Categories</h2>
                    <div className="w-16 h-1 bg-premium-burgundy mx-auto"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {categories.map((cat, idx) => (
                        <motion.div
                            key={cat.name}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                        >
                            <Link
                                to={`/catalogue?category=${cat.name}`}
                                className="group relative block h-80 overflow-hidden rounded-lg bg-premium-wood"
                            >
                                <img
                                    src={cat.image}
                                    alt={cat.name}
                                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-100"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
                                <div className="absolute bottom-0 left-0 p-8">
                                    <h3 className="text-2xl font-serif text-white mb-2 uppercase tracking-wide group-hover:text-premium-gold transition-colors">{cat.name}</h3>
                                    <p className="text-gray-300 text-sm">{cat.desc}</p>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Featured Promo */}
            <section className="py-24 bg-premium-wood relative overflow-hidden border-y border-white/5">
                <div className="absolute right-0 top-0 w-1/2 h-full opacity-30">
                    <div className="w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-premium-gold/20 via-transparent to-transparent"></div>
                </div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                    <span className="text-premium-gold text-sm font-bold tracking-widest uppercase mb-4 block">Premium Selection</span>
                    <h2 className="text-4xl md:text-6xl font-serif text-white mb-8">The Vintora Reserve</h2>
                    <p className="text-gray-300 max-w-2xl mx-auto mb-10 text-lg font-light leading-relaxed">
                        Discover our most exclusive, limited-edition spirits and wines, carefully stored in our climate-controlled vaults.
                    </p>
                    <Link to="/catalogue" className="inline-block px-8 py-4 bg-premium-burgundy hover:bg-red-900 border border-premium-burgundy text-white font-bold uppercase tracking-wider text-sm transition-colors">
                        View Reserve Collection
                    </Link>
                </div>
            </section>
        </div>
    );
};
