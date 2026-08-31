import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useStore } from '../store';
import { ShoppingCart, Star, Shield, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';

export const ProductDetails: React.FC = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { inventory, addToCart } = useStore();

    const product = inventory.find(p => p.id === id);

    if (!product) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
                <h2 className="text-3xl font-serif text-white mb-4">Product Not Found</h2>
                <p className="text-gray-400 mb-8">The product you are looking for does not exist or has been removed.</p>
                <button onClick={() => navigate('/catalogue')} className="px-6 py-3 bg-premium-gold text-black font-bold uppercase text-sm">
                    Return to Catalogue
                </button>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <Link to="/catalogue" className="inline-flex items-center text-gray-400 hover:text-white transition-colors mb-8 text-sm uppercase tracking-wider font-bold">
                <ArrowLeft className="w-4 h-4 mr-2" /> Back to Catalogue
            </Link>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24">
                {/* Product Image */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="relative h-[50vh] md:h-[70vh] rounded-lg overflow-hidden bg-black/50 border border-white/5 flex items-center justify-center"
                >
                    <img
                        src={product.image}
                        alt={product.name}
                        className="max-w-full max-h-full object-contain opacity-90"
                    />
                </motion.div>

                {/* Product Info */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex flex-col justify-center"
                >
                    <div className="mb-2 flex items-center gap-4">
                        <span className="text-premium-gold uppercase tracking-widest text-sm font-bold">{product.category}</span>
                        <div className="flex items-center text-premium-gold text-sm font-bold bg-white/5 px-2 py-1 rounded">
                            <Star className="w-4 h-4 fill-current mr-1" /> {product.rating}
                        </div>
                    </div>

                    <h1 className="text-4xl md:text-5xl font-serif text-white mb-2">{product.name}</h1>
                    <p className="text-xl text-gray-400 mb-6 font-serif italic">{product.brand}</p>

                    <div className="text-3xl font-bold text-white mb-8">${product.price.toFixed(2)}</div>

                    <p className="text-gray-300 leading-relaxed mb-8">{product.description}</p>

                    <div className="grid grid-cols-2 gap-4 mb-8">
                        <div className="bg-premium-wood/50 p-4 rounded border border-white/5">
                            <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">Volume</div>
                            <div className="text-white font-medium">{product.size}</div>
                        </div>
                        <div className="bg-premium-wood/50 p-4 rounded border border-white/5">
                            <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">ABV</div>
                            <div className="text-white font-medium">{product.specs.abv}</div>
                        </div>
                        <div className="bg-premium-wood/50 p-4 rounded border border-white/5">
                            <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">Origin</div>
                            <div className="text-white font-medium">{product.specs.origin}</div>
                        </div>
                        <div className="bg-premium-wood/50 p-4 rounded border border-white/5">
                            <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">Availability</div>
                            <div className={`font-medium ${product.stock > 10 ? 'text-green-500' : product.stock > 0 ? 'text-yellow-500' : 'text-red-500'}`}>
                                {product.stock > 10 ? 'In Stock' : product.stock > 0 ? `Low Stock (${product.stock})` : 'Out of Stock'}
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 mt-auto">
                        <button
                            onClick={() => addToCart(product)}
                            disabled={product.stock === 0}
                            className={`flex-1 py-4 flex items-center justify-center font-bold uppercase tracking-wider text-sm transition-colors ${product.stock === 0
                                    ? 'bg-gray-800 text-gray-500 cursor-not-allowed'
                                    : 'bg-premium-burgundy hover:bg-red-900 border border-premium-burgundy text-white'
                                }`}
                        >
                            <ShoppingCart className="w-5 h-5 mr-2" />
                            {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                        </button>
                    </div>

                    <div className="mt-8 flex items-start gap-3 p-4 bg-blue-900/10 border border-blue-500/20 rounded-lg text-sm text-gray-300">
                        <Shield className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                        <p>Age verification required upon delivery or pickup. Please consume responsibly.</p>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};
