import React, { useState, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, Filter, ShoppingCart, Star } from 'lucide-react';
import { useStore } from '../store';
import { motion } from 'framer-motion';

export const Catalogue: React.FC = () => {
    const [searchParams] = useSearchParams();
    const initialCategory = searchParams.get('category') || 'All';

    const { inventory, addToCart } = useStore();

    const [searchTerm, setSearchTerm] = useState('');
    const [categoryFilter, setCategoryFilter] = useState(initialCategory);

    const categories = ['All', 'Whisky', 'Wine', 'Vodka', 'Rum', 'Gin', 'Beer'];

    const filteredProducts = useMemo(() => {
        return inventory.filter(p => {
            const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                p.brand.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesCategory = categoryFilter === 'All' || p.category === categoryFilter;
            return matchesSearch && matchesCategory;
        });
    }, [inventory, searchTerm, categoryFilter]);

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                <div>
                    <h1 className="text-4xl font-serif text-white mb-2">Our Collection</h1>
                    <p className="text-gray-400">Explore our curated selection of premium beverages.</p>
                </div>

                {/* Search */}
                <div className="relative w-full md:w-96">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Search className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                        type="text"
                        className="block w-full pl-10 pr-3 py-3 border border-white/10 rounded-md leading-5 bg-premium-wood/50 text-gray-300 placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-premium-gold focus:border-premium-gold sm:text-sm transition-colors"
                        placeholder="Search products or brands..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            <div className="flex flex-col lg:flex-row gap-8">
                {/* Sidebar Filters */}
                <div className="lg:w-64 flex-shrink-0">
                    <div className="sticky top-28 bg-premium-wood/30 p-6 rounded-lg border border-white/5">
                        <div className="flex items-center gap-2 mb-6">
                            <Filter className="h-5 w-5 text-premium-gold" />
                            <h3 className="text-lg font-bold text-white uppercase tracking-wider">Filters</h3>
                        </div>

                        <div className="mb-6">
                            <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-3">Categories</h4>
                            <ul className="space-y-2">
                                {categories.map(c => (
                                    <li key={c}>
                                        <button
                                            onClick={() => setCategoryFilter(c)}
                                            className={`text-sm ${categoryFilter === c ? 'text-premium-gold' : 'text-gray-300 hover:text-white'} transition-colors w-full text-left`}
                                        >
                                            {c}
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Product Grid */}
                <div className="flex-1">
                    {filteredProducts.length === 0 ? (
                        <div className="text-center py-24 bg-premium-wood/20 rounded-lg border border-white/5">
                            <p className="text-gray-400 text-lg">No products found matching your criteria.</p>
                            <button
                                onClick={() => { setSearchTerm(''); setCategoryFilter('All'); }}
                                className="mt-4 text-premium-gold hover:underline"
                            >
                                Clear Filters
                            </button>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                            {filteredProducts.map((product) => (
                                <motion.div
                                    key={product.id}
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    whileHover={{ y: -5 }}
                                    className="bg-premium-wood/40 border border-white/5 rounded-lg overflow-hidden flex flex-col hover:border-premium-gold/30 transition-all duration-300 group"
                                >
                                    <Link to={`/product/${product.id}`} className="relative h-64 overflow-hidden block bg-black">
                                        <img
                                            src={product.image}
                                            alt={product.name}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80 group-hover:opacity-100"
                                        />
                                        {product.stock <= 5 && product.stock > 0 && (
                                            <span className="absolute top-2 left-2 bg-yellow-600 text-white text-xs font-bold px-2 py-1 rounded">Low Stock</span>
                                        )}
                                        {product.stock === 0 && (
                                            <span className="absolute top-2 left-2 bg-red-900 text-white text-xs font-bold px-2 py-1 rounded">Out of Stock</span>
                                        )}
                                        <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-sm text-premium-gold text-xs font-bold px-2 py-1 rounded flex items-center gap-1">
                                            <Star className="w-3 h-3 fill-current" /> {product.rating}
                                        </div>
                                    </Link>

                                    <div className="p-5 flex-1 flex flex-col">
                                        <div className="text-xs text-premium-gold uppercase tracking-wider mb-1 font-bold">{product.category} • {product.size}</div>
                                        <Link to={`/product/${product.id}`} className="block">
                                            <h3 className="text-lg font-serif text-white mb-1 group-hover:text-premium-gold transition-colors line-clamp-1">{product.name}</h3>
                                        </Link>
                                        <p className="text-sm text-gray-400 mb-4">{product.brand}</p>

                                        <div className="mt-auto flex items-center justify-between">
                                            <span className="text-xl font-bold text-white">${product.price.toFixed(2)}</span>
                                            <button
                                                onClick={() => addToCart(product)}
                                                disabled={product.stock === 0}
                                                className={`p-2 rounded-full flex items-center justify-center transition-colors ${product.stock === 0
                                                    ? 'bg-gray-800 text-gray-500 cursor-not-allowed'
                                                    : 'bg-white/10 hover:bg-premium-gold text-white hover:text-black'
                                                    }`}
                                                title={product.stock === 0 ? "Out of Stock" : "Add to Cart"}
                                            >
                                                <ShoppingCart className="w-5 h-5" />
                                            </button>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
