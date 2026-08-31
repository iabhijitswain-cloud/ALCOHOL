import React, { useState, useEffect, useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, ComposedChart, Bar } from 'recharts';
import { Activity, TrendingUp, AlertTriangle, Cpu, Radio, Search, Filter, ShieldAlert, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

import { useStore } from '../store';

export const TradeSenseDashboard: React.FC = () => {
    const { storeSales } = useStore();
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedSymbol, setSelectedSymbol] = useState('VINTORA SALES');
    const [connectionStatus, setConnectionStatus] = useState<'LIVE' | 'RECONNECTING' | 'OFFLINE'>('LIVE');
    const [currentPrice, setCurrentPrice] = useState(storeSales[storeSales.length - 1].price);
    const [priceChange, setPriceChange] = useState(12.45);

    const currentVolume = useMemo(() => Math.floor(Math.random() * 1000000) + 2000000, [currentPrice]);

    // React to store sales updates
    useEffect(() => {
        if (storeSales.length > 0) {
            const lastData = storeSales[storeSales.length - 1];
            setCurrentPrice(lastData.price);
            setPriceChange(lastData.price - storeSales[Math.max(0, storeSales.length - 2)].price);
        }
    }, [storeSales]);

    const changePercent = currentPrice === 0 ? "0.00" : ((priceChange / (currentPrice - priceChange)) * 100).toFixed(2);
    const isPositive = priceChange >= 0;

    return (
        <div className="bg-[#0b0e14] text-gray-300 font-sans p-4 rounded-xl border border-gray-800 shadow-2xl h-full flex flex-col w-full overflow-y-auto">

            {/* Header section */}
            <div className="flex flex-wrap justify-between items-center mb-6 pb-4 border-b border-gray-800 gap-4">
                <div className="flex items-center gap-4">
                    <div className="bg-blue-600 p-2 rounded-lg">
                        <Activity className="w-6 h-6 text-white" />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-white tracking-wider">TradeSense AI</h2>
                        <p className="text-xs text-gray-500 uppercase tracking-widest">Real-Time Market Intelligence</p>
                    </div>
                </div>

                <div className="flex items-center gap-6">
                    <div className="relative">
                        <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                        <input
                            type="text"
                            placeholder="Search symbol..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="bg-[#151a23] border border-gray-700 rounded p-2 pl-9 text-sm text-white focus:border-blue-500 focus:outline-none w-48"
                        />
                    </div>
                    <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${connectionStatus === 'LIVE' ? 'bg-green-500/10 text-green-500 border border-green-500/20' :
                        connectionStatus === 'RECONNECTING' ? 'bg-yellow-500/10 text-yellow-500 border border-yellow-500/20' :
                            'bg-red-500/10 text-red-500 border border-red-500/20'
                        }`}>
                        <Radio className="w-3 h-3 animate-pulse" />
                        DEMO {connectionStatus}
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-6">
                {/* Top left details */}
                <div className="lg:col-span-1 bg-[#151a23] rounded-lg border border-gray-800 p-4">
                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <h3 className="text-2xl font-bold text-white">{selectedSymbol}</h3>
                            <span className="text-xs text-gray-500 bg-gray-800 px-2 py-0.5 rounded uppercase">VINTORA DATA ENGINE</span>
                        </div>
                    </div>

                    <div className="mb-6">
                        <div className={`text-4xl font-bold mb-1 ${isPositive ? 'text-green-500' : 'text-red-500'}`}>
                            ${currentPrice.toFixed(2)}
                        </div>
                        <div className="flex items-center gap-2 text-sm font-medium">
                            <span className={isPositive ? 'text-green-500' : 'text-red-500'}>
                                {isPositive ? '+' : ''}{priceChange.toFixed(2)}
                            </span>
                            <span className={isPositive ? 'text-green-500' : 'text-red-500'}>
                                ({isPositive ? '+' : ''}{changePercent}%)
                            </span>
                        </div>
                    </div>

                    <div className="space-y-3 pt-4 border-t border-gray-800 text-sm">
                        <div className="flex justify-between">
                            <span className="text-gray-500">Vol</span>
                            <span className="text-white font-mono">{currentVolume.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-500">VWAP</span>
                            <span className="text-white font-mono">${storeSales[storeSales.length - 1].vwap.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-500">RSI (14)</span>
                            <span className="text-yellow-500 font-mono">68.4</span>
                        </div>
                    </div>
                </div>

                {/* Chart */}
                <div className="lg:col-span-3 bg-[#151a23] rounded-lg border border-gray-800 p-4 flex flex-col h-[400px]">
                    <div className="flex justify-between items-center mb-4">
                        <div className="flex gap-2">
                            {['1M', '5M', '15M', '1H', '1D'].map(tf => (
                                <button key={tf} className={`px-2 py-1 text-xs rounded font-medium ${tf === '1M' ? 'bg-blue-600 text-white' : 'bg-gray-800 text-gray-400 hover:bg-gray-700'}`}>
                                    {tf}
                                </button>
                            ))}
                        </div>
                        <div className="flex gap-4 text-xs font-mono">
                            <span className="text-blue-400 flex items-center gap-1"><div className="w-2 h-2 bg-blue-400 rounded-full"></div> Price</span>
                            <span className="text-purple-400 flex items-center gap-1"><div className="w-2 h-2 bg-purple-400 rounded-full"></div> EMA 20</span>
                            <span className="text-orange-400 flex items-center gap-1"><div className="w-2 h-2 bg-orange-400 rounded-full"></div> EMA 50</span>
                        </div>
                    </div>

                    <div className="flex-1 w-full min-h-0">
                        <ResponsiveContainer width="100%" height="100%">
                            <ComposedChart data={storeSales} margin={{ top: 5, right: 0, left: -20, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#222" vertical={false} />
                                <XAxis dataKey="time" stroke="#555" tick={{ fontSize: 10, fill: '#888' }} minTickGap={30} />
                                <YAxis stroke="#555" domain={['auto', 'auto']} tick={{ fontSize: 10, fill: '#888' }} tickFormatter={(val) => `$${val}`} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#111', border: '1px solid #333', borderRadius: '4px' }}
                                    itemStyle={{ fontSize: 12, fontWeight: 'bold' }}
                                    labelStyle={{ color: '#888', fontSize: 10, marginBottom: 4 }}
                                />
                                <Area type="monotone" dataKey="price" stroke="#3b82f6" fillOpacity={1} fill="url(#colorPrice)" strokeWidth={2} isAnimationActive={false} />
                                <Line type="monotone" dataKey="ema20" dot={false} stroke="#a855f7" strokeWidth={1.5} isAnimationActive={false} />
                                <Line type="monotone" dataKey="ema50" dot={false} stroke="#f97316" strokeWidth={1.5} isAnimationActive={false} />
                                <defs>
                                    <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                            </ComposedChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Signal Engine */}
                <div className="bg-[#151a23] rounded-lg border border-gray-800 p-5">
                    <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                        <TrendingUp className="w-4 h-4 text-blue-500" /> Signal Engine
                    </h3>

                    <div className="flex items-center justify-between bg-green-500/10 border border-green-500/30 p-4 rounded-lg mb-6">
                        <div>
                            <div className="text-xs text-green-500 font-bold uppercase tracking-wider mb-1">Generated Signal</div>
                            <div className="text-3xl font-black text-white tracking-widest text-shadow-sm shadow-green-500/50">BUY</div>
                        </div>
                        <div className="text-right">
                            <div className="text-xs text-gray-400 uppercase tracking-wider mb-1">Confidence Score</div>
                            <div className="text-2xl font-bold text-green-400">82%</div>
                        </div>
                    </div>

                    <div className="space-y-3">
                        <div className="flex justify-between items-center text-sm">
                            <span className="text-gray-400">Trend (EMA 20 &gt; 50)</span>
                            <span className="text-green-500 font-medium">18/20</span>
                        </div>
                        <div className="w-full bg-gray-800 rounded-full h-1.5"><div className="bg-green-500 h-1.5 rounded-full" style={{ width: '90%' }}></div></div>

                        <div className="flex justify-between items-center text-sm mt-3">
                            <span className="text-gray-400">Momentum (RSI)</span>
                            <span className="text-yellow-500 font-medium">14/20</span>
                        </div>
                        <div className="w-full bg-gray-800 rounded-full h-1.5"><div className="bg-yellow-500 h-1.5 rounded-full" style={{ width: '70%' }}></div></div>

                        <div className="flex justify-between items-center text-sm mt-3">
                            <span className="text-gray-400">Volume</span>
                            <span className="text-green-500 font-medium">17/20</span>
                        </div>
                        <div className="w-full bg-gray-800 rounded-full h-1.5"><div className="bg-green-500 h-1.5 rounded-full" style={{ width: '85%' }}></div></div>
                    </div>
                </div>

                {/* AI Analysis */}
                <div className="bg-[#151a23] rounded-lg border border-gray-800 p-5 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/10 blur-3xl -mr-10 -mt-10 rounded-full pointer-events-none"></div>

                    <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4 flex items-center gap-2 relative z-10">
                        <Cpu className="w-4 h-4 text-purple-500" /> AI Market Analysis
                    </h3>

                    <div className="space-y-4 relative z-10">
                        <div className="p-3 bg-gray-800/50 rounded border border-gray-700/50">
                            <div className="text-xs text-purple-400 font-bold uppercase mb-1">Market Summary</div>
                            <p className="text-sm text-gray-300 leading-relaxed">
                                Price is heavily trading above the 20 and 50 EMA, indicating a strong short-term bullish trend. Structural breakout confirmed at ₹2940 level.
                            </p>
                        </div>

                        <div className="p-3 bg-gray-800/50 rounded border border-gray-700/50">
                            <div className="text-xs text-orange-400 font-bold uppercase mb-1">Risk Assessment</div>
                            <p className="text-sm text-gray-300 leading-relaxed">
                                Volatility has increased by 14% over baseline during the last 30 minutes. Stop loss recommended trailing at VWAP.
                            </p>
                        </div>

                        <div className="p-3 bg-gray-800/50 rounded border border-gray-700/50">
                            <div className="text-xs text-blue-400 font-bold uppercase mb-1">Signal Explanation</div>
                            <p className="text-sm text-gray-300 leading-relaxed">
                                Momentum indicators are strongly bullish. MACD histogram expanding, though RSI (68.4) is approaching overbought territory.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Anomaly Detection */}
                <div className="bg-[#151a23] rounded-lg border border-gray-800 p-5">
                    <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                        <ShieldAlert className="w-4 h-4 text-red-500" /> Anomaly Detection
                    </h3>

                    <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-lg mb-4">
                        <div className="flex items-start gap-3">
                            <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                            <div>
                                <div className="text-sm font-bold text-red-500 uppercase tracking-wider mb-1">Volume Anomaly</div>
                                <p className="text-xs text-gray-300 leading-relaxed">
                                    Current volume ({currentVolume.toLocaleString()}) exceeded the 30-day moving average by 312%.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <h4 className="text-xs font-bold text-gray-500 uppercase">Multi-Timeframe Trend</h4>
                        <div className="flex justify-between items-center text-sm bg-gray-800/40 p-2 rounded">
                            <span className="text-gray-400">1 Minute</span>
                            <span className="text-green-500 font-bold">Bullish</span>
                        </div>
                        <div className="flex justify-between items-center text-sm bg-gray-800/40 p-2 rounded">
                            <span className="text-gray-400">15 Minutes</span>
                            <span className="text-green-500 font-bold">Bullish</span>
                        </div>
                        <div className="flex justify-between items-center text-sm bg-gray-800/40 p-2 rounded">
                            <span className="text-gray-400">1 Hour</span>
                            <span className="text-yellow-500 font-bold">Neutral</span>
                        </div>
                        <div className="flex justify-between items-center text-sm bg-gray-800/40 p-2 rounded">
                            <span className="text-gray-400">1 Day</span>
                            <span className="text-green-500 font-bold">Bullish</span>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    );
};
