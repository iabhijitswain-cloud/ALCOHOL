import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../store';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag } from 'lucide-react';
import { motion } from 'framer-motion';

export const Cart: React.FC = () => {
    const { cart, removeFromCart, updateQuantity, getCartTotal, clearCart } = useStore();
    const navigate = useNavigate();

    const subtotal = getCartTotal();
    const tax = subtotal * 0.1; // 10% demo tax
    const total = subtotal + tax;

    if (cart.length === 0) {
        return (
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-md mx-auto">
                    <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6">
                        <ShoppingBag className="w-10 h-10 text-gray-500" />
                    </div>
                    <h2 className="text-3xl font-serif text-white mb-4">Your Cart is Empty</h2>
                    <p className="text-gray-400 mb-8">Looks like you haven't added any premium selections to your cart yet.</p>
                    <Link to="/catalogue" className="px-8 py-4 bg-premium-gold hover:bg-yellow-600 text-black font-bold uppercase tracking-wider text-sm transition-colors inline-block">
                        Start Exploring
                    </Link>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <h1 className="text-4xl font-serif text-white mb-10">Shopping Cart</h1>

            <div className="flex flex-col lg:flex-row gap-12">
                <div className="flex-1">
                    <div className="space-y-6">
                        {cart.map((item) => (
                            <motion.div
                                key={item.id}
                                layout
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="flex flex-col sm:flex-row items-center gap-6 p-4 bg-premium-wood/40 border border-white/5 rounded-lg"
                            >
                                <div className="w-24 h-24 bg-black rounded overflow-hidden flex-shrink-0">
                                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                </div>

                                <div className="flex-1 text-center sm:text-left text-sm md:text-base">
                                    <h3 className="font-serif text-white text-lg">{item.name}</h3>
                                    <div className="text-gray-400 text-sm">{item.category} • {item.size}</div>
                                    <div className="text-premium-gold font-bold mt-1">${item.price.toFixed(2)}</div>
                                </div>

                                <div className="flex items-center gap-4">
                                    <div className="flex items-center bg-black rounded-lg border border-white/10 p-1">
                                        <button
                                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                            className="p-1 text-gray-400 hover:text-white transition-colors"
                                            disabled={item.quantity <= 1}
                                        >
                                            <Minus className="w-4 h-4" />
                                        </button>
                                        <span className="w-8 text-center text-white font-medium">{item.quantity}</span>
                                        <button
                                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                            className="p-1 text-gray-400 hover:text-white transition-colors"
                                            disabled={item.quantity >= item.stock}
                                        >
                                            <Plus className="w-4 h-4" />
                                        </button>
                                    </div>

                                    <div className="text-white font-bold w-20 text-right">
                                        ${(item.price * item.quantity).toFixed(2)}
                                    </div>

                                    <button
                                        onClick={() => removeFromCart(item.id)}
                                        className="p-2 text-gray-500 hover:text-red-500 transition-colors bg-white/5 rounded-full"
                                        title="Remove item"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    <div className="mt-6 flex justify-between items-center">
                        <button
                            onClick={clearCart}
                            className="text-gray-500 hover:text-white text-sm uppercase tracking-wider font-bold transition-colors"
                        >
                            Clear Cart
                        </button>
                        <Link to="/catalogue" className="text-premium-gold hover:text-white text-sm uppercase tracking-wider font-bold transition-colors">
                            Continue Shopping
                        </Link>
                    </div>
                </div>

                <div className="lg:w-96">
                    <div className="bg-premium-wood/70 border border-white/10 rounded-lg p-6 sticky top-28">
                        <h3 className="text-xl font-serif text-white mb-6 uppercase tracking-widest border-b border-white/10 pb-4">Order Summary</h3>

                        <div className="space-y-4 mb-6 text-sm">
                            <div className="flex justify-between text-gray-300">
                                <span>Subtotal</span>
                                <span>${subtotal.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-gray-300">
                                <span>Estimated Tax (10%)</span>
                                <span>${tax.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-gray-300">
                                <span>Shipping/Delivery</span>
                                <span>Calculated at checkout</span>
                            </div>
                        </div>

                        <div className="flex justify-between text-white font-bold text-xl border-t border-white/10 pt-4 mb-8">
                            <span>Total</span>
                            <span>${total.toFixed(2)}</span>
                        </div>

                        <button
                            onClick={() => navigate('/checkout')}
                            className="w-full py-4 bg-premium-burgundy hover:bg-red-900 border border-premium-burgundy text-white font-bold uppercase tracking-wider text-sm transition-colors flex justify-center items-center gap-2"
                        >
                            Proceed to Checkout <ArrowRight className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
