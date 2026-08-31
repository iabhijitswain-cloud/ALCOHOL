import React, { useState } from 'react';
import { useStore } from '../store';
import { demoSalesData } from '../data/demoData';
import { DollarSign, Package, ShoppingBag, AlertTriangle, TrendingUp, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TradeSenseDashboard } from '../components/TradeSenseDashboard';
import { useWeb3 } from '../hooks/useWeb3';

export const Admin: React.FC = () => {
    const { inventory, updateInventoryStock } = useStore();
    const [activeTab, setActiveTab] = useState<'dashboard' | 'inventory' | 'tradesense'>('dashboard');
    const { connectWallet, account } = useWeb3();
    const [mintingIds, setMintingIds] = useState<Set<string>>(new Set());
    const [mintedIds, setMintedIds] = useState<Set<string>>(new Set());

    const handleMint = async (productId: string) => {
        if (!account) {
            await connectWallet();
        }
        setMintingIds(prev => new Set(prev).add(productId));
        // Simulate blockchain transaction delay
        setTimeout(() => {
            setMintingIds(prev => {
                const next = new Set(prev);
                next.delete(productId);
                return next;
            });
            setMintedIds(prev => new Set(prev).add(productId));
        }, 2500);
    };

    const totalProducts = inventory.length;
    const lowStock = inventory.filter(p => p.stock <= 10 && p.stock > 0).length;
    const outOfStock = inventory.filter(p => p.stock === 0).length;

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="flex justify-between items-end mb-8 border-b border-white/10 pb-6">
                <div>
                    <h1 className="text-4xl font-serif text-white mb-2">Admin Control Panel</h1>
                    <p className="text-gray-400">View analytics and manage inventory.</p>
                </div>
            </div>

            {/* Tabs */}
            <div className="flex gap-4 mb-8">
                <button
                    onClick={() => setActiveTab('dashboard')}
                    className={`px-6 py-3 font-bold uppercase tracking-wider text-sm transition-colors border ${activeTab === 'dashboard' ? 'bg-premium-gold text-black border-premium-gold' : 'bg-transparent text-white border-white/20 hover:bg-white/5'}`}
                >
                    Dashboard Overview
                </button>
                <button
                    onClick={() => setActiveTab('inventory')}
                    className={`px-6 py-3 font-bold uppercase tracking-wider text-sm transition-colors border ${activeTab === 'inventory' ? 'bg-premium-gold text-black border-premium-gold' : 'bg-transparent text-white border-white/20 hover:bg-white/5'}`}
                >
                    Inventory Management
                </button>
                <button
                    onClick={() => setActiveTab('tradesense')}
                    className={`px-6 py-3 font-bold uppercase tracking-wider text-sm transition-colors border flex items-center gap-2 ${activeTab === 'tradesense' ? 'bg-blue-600 text-white border-blue-500' : 'bg-transparent text-white border-white/20 hover:bg-white/5'}`}
                >
                    <TrendingUp className="w-4 h-4" /> TradeSense AI
                </button>
            </div>

            {activeTab === 'dashboard' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
                    {/* Stats */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                        <div className="bg-premium-wood/50 p-6 rounded-lg border border-white/5 flex items-start justify-between">
                            <div>
                                <div className="text-gray-400 text-sm uppercase tracking-wider mb-2">Total Revenue</div>
                                <div className="text-3xl font-bold text-white">$12,450</div>
                            </div>
                            <div className="p-3 bg-green-500/10 rounded text-green-500"><DollarSign /></div>
                        </div>
                        <div className="bg-premium-wood/50 p-6 rounded-lg border border-white/5 flex items-start justify-between">
                            <div>
                                <div className="text-gray-400 text-sm uppercase tracking-wider mb-2">Orders Today</div>
                                <div className="text-3xl font-bold text-white">45</div>
                            </div>
                            <div className="p-3 bg-blue-500/10 rounded text-blue-500"><ShoppingBag /></div>
                        </div>
                        <div className="bg-premium-wood/50 p-6 rounded-lg border border-white/5 flex items-start justify-between">
                            <div>
                                <div className="text-gray-400 text-sm uppercase tracking-wider mb-2">Total Products</div>
                                <div className="text-3xl font-bold text-white">{totalProducts}</div>
                            </div>
                            <div className="p-3 bg-purple-500/10 rounded text-purple-500"><Package /></div>
                        </div>
                        <div className={`bg-premium-wood/50 p-6 rounded-lg border ${lowStock > 0 || outOfStock > 0 ? 'border-red-500/30' : 'border-white/5'} flex items-start justify-between`}>
                            <div>
                                <div className="text-gray-400 text-sm uppercase tracking-wider mb-2">Stock Alerts</div>
                                <div className="text-3xl font-bold text-red-500">{lowStock + outOfStock}</div>
                            </div>
                            <div className="p-3 bg-red-500/10 rounded text-red-500"><AlertTriangle /></div>
                        </div>
                    </div>

                    {/* Charts */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        <div className="bg-premium-wood/30 p-6 rounded-lg border border-white/5 h-[400px]">
                            <h3 className="text-xl font-serif text-white mb-6 uppercase">Revenue (7 Days)</h3>
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={demoSalesData}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                                    <XAxis dataKey="name" stroke="#888" />
                                    <YAxis stroke="#888" />
                                    <Tooltip contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #333' }} />
                                    <Line type="monotone" dataKey="revenue" stroke="#c29b61" strokeWidth={3} />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                        <div className="bg-premium-wood/30 p-6 rounded-lg border border-white/5 h-[400px]">
                            <h3 className="text-xl font-serif text-white mb-6 uppercase">Orders (7 Days)</h3>
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={demoSalesData}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                                    <XAxis dataKey="name" stroke="#888" />
                                    <YAxis stroke="#888" />
                                    <Tooltip contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #333' }} />
                                    <Bar dataKey="revenue" fill="#5c1e2b" />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </motion.div>
            )}

            {activeTab === 'inventory' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-premium-wood/30 rounded-lg border border-white/5 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-white/10 bg-black/40 text-gray-400 text-sm uppercase tracking-wider">
                                    <th className="p-4 font-medium">Product</th>
                                    <th className="p-4 font-medium">Category</th>
                                    <th className="p-4 font-medium">Price</th>
                                    <th className="p-4 font-medium">Stock Level</th>
                                    <th className="p-4 font-medium">Status</th>
                                    <th className="p-4 font-medium">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {inventory.map(product => (
                                    <tr key={product.id} className="hover:bg-white/5 transition-colors">
                                        <td className="p-4">
                                            <div className="flex items-center gap-3">
                                                <img src={product.image} alt={product.name} className="w-10 h-10 object-cover rounded bg-black" />
                                                <div>
                                                    <div className="text-white font-medium">{product.name}</div>
                                                    <div className="text-gray-500 text-xs">{product.id}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="p-4 text-gray-300">{product.category}</td>
                                        <td className="p-4 text-gray-300">${product.price.toFixed(2)}</td>
                                        <td className="p-4">
                                            <input
                                                type="number"
                                                value={product.stock}
                                                onChange={(e) => updateInventoryStock(product.id, parseInt(e.target.value) || 0)}
                                                className="w-20 bg-black/50 border border-white/10 rounded p-2 text-white focus:outline-none focus:border-premium-gold"
                                            />
                                        </td>
                                        <td className="p-4">
                                            {product.stock > 10 ? (
                                                <span className="px-2 py-1 bg-green-500/20 text-green-400 text-xs rounded uppercase font-bold tracking-wider">In Stock</span>
                                            ) : product.stock > 0 ? (
                                                <span className="px-2 py-1 bg-yellow-500/20 text-yellow-400 text-xs rounded uppercase font-bold tracking-wider flex items-center gap-1 w-max">
                                                    <AlertTriangle className="w-3 h-3" /> Low Stock
                                                </span>
                                            ) : (
                                                <span className="px-2 py-1 bg-red-500/20 text-red-500 text-xs rounded uppercase font-bold tracking-wider">Out of Stock</span>
                                            )}
                                        </td>
                                        <td className="p-4">
                                            <div className="flex flex-col gap-2">
                                                <button className="text-premium-gold hover:text-white text-xs font-medium transition-colors border border-premium-gold/30 rounded px-2 py-1">Edit</button>
                                                {mintedIds.has(product.id) ? (
                                                    <div className="flex items-center gap-1 text-green-400 text-xs font-medium bg-green-900/30 rounded px-2 py-1 justify-center">
                                                        <CheckCircle2 className="w-3 h-3" /> Minted
                                                    </div>
                                                ) : (
                                                    <button
                                                        onClick={() => handleMint(product.id)}
                                                        disabled={mintingIds.has(product.id)}
                                                        className="text-blue-400 hover:text-blue-300 text-xs font-medium transition-colors bg-blue-900/30 hover:bg-blue-900/50 rounded px-2 py-1 disabled:opacity-50 flex items-center justify-center"
                                                    >
                                                        {mintingIds.has(product.id) ? (
                                                            <div className="w-3 h-3 border-2 border-blue-400 border-t-transparent rounded-full animate-spin"></div>
                                                        ) : (
                                                            'Mint NFT'
                                                        )}
                                                    </button>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </motion.div>
            )}

            {activeTab === 'tradesense' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="h-full">
                    <TradeSenseDashboard />
                </motion.div>
            )}
        </div>
    );
};
