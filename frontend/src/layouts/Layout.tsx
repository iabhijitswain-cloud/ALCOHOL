import React, { useState } from 'react';
import { Outlet, Link } from 'react-router-dom';
import { useStore } from '../store';
import { Wine, ShoppingCart, Menu, X, BarChart3, AlertCircle } from 'lucide-react';
import { AgeVerification } from '../components/AgeVerification';
export const Layout: React.FC = () => {
    const { isDemoMode, toggleDemoMode, cart } = useStore();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const cartItemCount = cart.reduce((acc, item) => acc + item.quantity, 0);

    return (
        <div className="min-h-screen flex flex-col font-sans">
            <AgeVerification />

            {/* Demo Top Bar */}
            {isDemoMode && (
                <div className="bg-premium-gold text-black text-xs font-bold uppercase tracking-wider py-1.5 px-4 flex justify-between items-center z-50 relative">
                    <div className="flex items-center gap-2">
                        <AlertCircle size={14} />
                        <span>Demo Mode Active - Fictional Data</span>
                    </div>
                    <button onClick={toggleDemoMode} className="underline hover:no-underline">Disable</button>
                </div>
            )}
            {!isDemoMode && (
                <div className="bg-gray-800 text-white text-xs py-1 px-4 text-center cursor-pointer hover:bg-gray-700 transition" onClick={toggleDemoMode}>
                    Enable Demo Mode
                </div>
            )}

            {/* Navbar */}
            <header className="sticky top-0 z-40 glass border-b border-white/5">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-20">
                        {/* Logo */}
                        <Link to="/" className="flex items-center gap-2 logo-group">
                            <Wine className="text-premium-gold h-8 w-8" />
                            <span className="font-serif text-2xl tracking-widest text-white uppercase">Vintora</span>
                        </Link>

                        {/* Desktop Nav */}
                        <nav className="hidden md:flex items-center gap-8">
                            <Link to="/catalogue" className="text-gray-300 hover:text-premium-gold transition text-sm font-medium uppercase tracking-widest hidden lg:block">Catalogue</Link>
                            <Link to="/categories" className="text-gray-300 hover:text-premium-gold transition text-sm font-medium uppercase tracking-widest hidden lg:block">Categories</Link>
                            <Link to="/stores" className="text-gray-300 hover:text-premium-gold transition text-sm font-medium uppercase tracking-widest hidden lg:block">Stores</Link>
                        </nav>

                        {/* Desktop Icons */}
                        <div className="hidden md:flex items-center gap-6 text-gray-300">
                            <Link to="/admin" className="hover:text-premium-gold transition flex flex-col items-center group">
                                <BarChart3 className="w-5 h-5 mb-1 group-hover:scale-110 transition-transform" />
                                <span className="text-[10px] uppercase font-bold tracking-wider">Admin</span>
                            </Link>

                            <Link to="/cart" className="hover:text-premium-gold transition flex flex-col items-center group relative">
                                <div className="relative">
                                    <ShoppingCart className="w-5 h-5 mb-1 group-hover:scale-110 transition-transform" />
                                    {cartItemCount > 0 && (
                                        <span className="absolute -top-2 -right-2 bg-premium-burgundy text-white text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center">
                                            {cartItemCount}
                                        </span>
                                    )}
                                </div>
                                <span className="text-[10px] uppercase font-bold tracking-wider">Cart</span>
                            </Link>
                        </div>

                        {/* Mobile menu button */}
                        <div className="md:hidden flex items-center gap-4">
                            <Link to="/cart" className="relative text-gray-300">
                                <ShoppingCart className="w-6 h-6" />
                                {cartItemCount > 0 && (
                                    <span className="absolute -top-2 -right-2 bg-premium-burgundy text-white text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center">
                                        {cartItemCount}
                                    </span>
                                )}
                            </Link>
                            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-gray-300 hover:text-white">
                                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            {/* Mobile Nav */}
            {mobileMenuOpen && (
                <div className="md:hidden glass absolute top-20 left-0 w-full z-30 border-b border-white/10">
                    <div className="px-4 pt-2 pb-6 space-y-1 text-center">
                        <Link to="/" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-4 text-base font-medium text-white hover:bg-white/5 border-b border-white/5 uppercase tracking-wider">Home</Link>
                        <Link to="/catalogue" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-4 text-base font-medium text-white hover:bg-white/5 border-b border-white/5 uppercase tracking-wider">Catalogue</Link>
                        <Link to="/stores" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-4 text-base font-medium text-white hover:bg-white/5 border-b border-white/5 uppercase tracking-wider">Locate Store</Link>
                        <Link to="/admin" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-4 text-base font-medium text-premium-gold hover:bg-white/5 uppercase tracking-wider">Admin Dashboard</Link>
                    </div>
                </div>
            )}

            {/* Main Content */}
            <main className="flex-grow">
                <Outlet />
            </main>

            {/* Footer */}
            <footer className="bg-black text-gray-400 py-12 border-t border-white/5">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                        <div className="col-span-1 md:col-span-2">
                            <Link to="/" className="flex items-center gap-2 mb-4">
                                <Wine className="text-premium-gold h-6 w-6" />
                                <span className="font-serif text-xl tracking-widest text-white uppercase">Vintora</span>
                            </Link>
                            <p className="text-sm max-w-sm mb-4 leading-relaxed">
                                Elevating your beverage experience with a curated collection of fine wines, premium spirits, and craft beverages since (Demo Year).
                            </p>
                            <p className="text-xs text-premium-gold font-bold uppercase tracking-wider">
                                Enjoy Responsibly.
                            </p>
                        </div>

                        <div>
                            <h4 className="text-white text-sm font-bold uppercase tracking-wider mb-4">Explore</h4>
                            <ul className="space-y-2 text-sm">
                                <li><Link to="/catalogue" className="hover:text-premium-gold transition">Whisky</Link></li>
                                <li><Link to="/catalogue" className="hover:text-premium-gold transition">Fine Wines</Link></li>
                                <li><Link to="/catalogue" className="hover:text-premium-gold transition">Craft Beer</Link></li>
                                <li><Link to="/stores" className="hover:text-premium-gold transition">Our Stores</Link></li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="text-white text-sm font-bold uppercase tracking-wider mb-4">Legal & Compliance</h4>
                            <ul className="space-y-2 text-sm">
                                <li><a href="#" className="hover:text-white transition">Terms & Conditions</a></li>
                                <li><a href="#" className="hover:text-white transition">Privacy Policy</a></li>
                                <li><a href="#" className="hover:text-white transition">Age Requirement</a></li>
                                <li><a href="#" className="hover:text-white transition">Licensing (Demo Placeholder)</a></li>
                            </ul>
                        </div>
                    </div>

                    <div className="pt-8 border-t border-white/10 text-xs flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
                        <p>
                            &copy; {new Date().getFullYear()} Vintora Premium Retail. All rights reserved.
                        </p>
                        <p className="max-w-xl text-gray-500">
                            Disclaimer: This is a student/demo software prototype. Product information, prices, inventory, stores, orders and analytics shown in Demo Mode are fictional. Any real-world sale or delivery of alcohol must comply with applicable local laws, licensing requirements and age-verification rules.
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
};
