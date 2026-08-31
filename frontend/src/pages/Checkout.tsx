import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../store';
import { ShieldAlert, CheckCircle2, Wallet } from 'lucide-react';
import { motion } from 'framer-motion';
import { useWeb3 } from '../hooks/useWeb3';

export const Checkout: React.FC = () => {
    const { cart, getCartTotal, processCheckout } = useStore();
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [isProcessing, setIsProcessing] = useState(false);
    const [orderComplete, setOrderComplete] = useState(false);
    const [paymentMethod, setPaymentMethod] = useState<'card' | 'crypto' | 'whatsapp'>('card');
    const { connectWallet, account, verifyAgeZKP, payWithCrypto } = useWeb3();

    const [locationStatus, setLocationStatus] = useState<'finding' | 'found' | 'error'>('finding');
    const [deliveryEta, setDeliveryEta] = useState<number | null>(null);

    React.useEffect(() => {
        if (step === 1) {
            if ("geolocation" in navigator) {
                navigator.geolocation.getCurrentPosition(
                    (position) => {
                        // Mock ETA based on arbitrary distance calc
                        setLocationStatus('found');
                        setDeliveryEta(Math.floor(Math.random() * 20) + 15); // 15-35 mins
                    },
                    (error) => {
                        setLocationStatus('error');
                    }
                );
            } else {
                setLocationStatus('error');
            }
        }
    }, [step]);

    const subtotal = getCartTotal();
    const tax = subtotal * 0.1;
    const total = subtotal + tax;

    if (cart.length === 0 && !orderComplete) {
        navigate('/cart');
        return null;
    }

    const handleCheckout = async (e: React.FormEvent) => {
        e.preventDefault();
        if (step === 2) {
            // Optional ZKP verification step via Wallet
            if (account) {
                setIsProcessing(true);
                try {
                    await verifyAgeZKP();
                } catch (err) {
                    console.error(err);
                }
                setIsProcessing(false);
            }
            setStep(3);
        } else if (step < 3) {
            setStep(step + 1);
        } else {
            setIsProcessing(true);
            try {
                if (paymentMethod === 'crypto') {
                    if (!account) await connectWallet();
                    if (account) {
                        try {
                            const txResult = await payWithCrypto(total);
                            console.log("Crypto TX Success:", txResult);
                        } catch (e) {
                            console.error("Payment failed", e);
                            setIsProcessing(false);
                            return; // Stop checkout process
                        }
                    } else {
                        setIsProcessing(false);
                        return;
                    }
                } else if (paymentMethod === 'whatsapp') {
                    // Simulate redirecting to WhatsApp Link
                    window.open(`https://wa.me/15551234567?text=Hello!%20I%20would%20like%20to%20complete%20my%20order%20for%20$${total.toFixed(2)}`, '_blank');
                }

                setTimeout(() => {
                    setIsProcessing(false);
                    setOrderComplete(true);
                    processCheckout(); // Deducts stock & clears cart
                }, 2000);
            } catch (error) {
                console.error(error);
                setIsProcessing(false);
            }
        }
    };

    if (orderComplete) {
        return (
            <div className="max-w-3xl mx-auto px-4 py-24 text-center">
                <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
                    <CheckCircle2 className="w-20 h-20 text-green-500 mx-auto mb-6" />
                    <h2 className="text-4xl font-serif text-white mb-4">Order Confirmed</h2>
                    <p className="text-gray-400 mb-8">
                        Thank you for ordering with Vintora (Demo Mode). Your fictional order has been successfully placed.
                        An email confirmation would normally be sent to you.
                    </p>
                    <div className="bg-black/30 p-6 rounded-lg border border-white/5 inline-block text-left mb-8">
                        <div className="text-sm text-gray-500 uppercase tracking-wider mb-2">Order Reference</div>
                        <div className="text-2xl font-mono text-premium-gold">#VNT-{Math.floor(Math.random() * 1000000)}</div>
                    </div>
                    <div>
                        <button onClick={() => navigate('/catalogue')} className="px-8 py-4 bg-premium-gold text-black font-bold uppercase tracking-wider text-sm">
                            Continue Shopping
                        </button>
                    </div>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="max-w-3xl mx-auto">
                <h1 className="text-4xl font-serif text-white mb-8 text-center bg-yellow-900/40 p-4 border border-yellow-700/50 rounded text-yellow-500 uppercase tracking-widest text-lg">
                    DEMO CHECKOUT - NO REAL TRANSACTION
                </h1>

                <div className="flex justify-between mb-12 relative border-b border-white/10 pb-8 px-4">
                    <div className={`text-center ${step >= 1 ? 'text-premium-gold' : 'text-gray-600'}`}>
                        <div className="font-bold mb-2">1. Details</div>
                    </div>
                    <div className={`text-center ${step >= 2 ? 'text-premium-gold' : 'text-gray-600'}`}>
                        <div className="font-bold mb-2">2. Verification</div>
                    </div>
                    <div className={`text-center ${step >= 3 ? 'text-premium-gold' : 'text-gray-600'}`}>
                        <div className="font-bold mb-2">3. Payment</div>
                    </div>
                </div>

                <form onSubmit={handleCheckout} className="bg-premium-wood/30 p-8 rounded-lg border border-white/5 shadow-xl">
                    {step === 1 && (
                        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                            <h3 className="text-xl font-serif text-white mb-6 uppercase">Contact Information</h3>
                            <div className="grid grid-cols-2 gap-4 mb-6">
                                <input required type="text" placeholder="First Name" className="col-span-2 sm:col-span-1 w-full bg-black/40 border border-white/10 rounded p-3 text-white focus:outline-none focus:border-premium-gold" />
                                <input required type="text" placeholder="Last Name" className="col-span-2 sm:col-span-1 w-full bg-black/40 border border-white/10 rounded p-3 text-white focus:outline-none focus:border-premium-gold" />
                                <input required type="email" placeholder="Email Address" className="col-span-2 w-full bg-black/40 border border-white/10 rounded p-3 text-white focus:outline-none focus:border-premium-gold" />
                                <input required type="tel" placeholder="Phone Number" className="col-span-2 w-full bg-black/40 border border-white/10 rounded p-3 text-white focus:outline-none focus:border-premium-gold" />
                            </div>
                            <h3 className="text-xl font-serif text-white mb-6 uppercase mt-8">Delivery Address</h3>
                            <div className="grid grid-cols-2 gap-4">
                                <input required type="text" placeholder="Street Address" className="col-span-2 w-full bg-black/40 border border-white/10 rounded p-3 text-white focus:outline-none focus:border-premium-gold" />
                                <input required type="text" placeholder="City" className="col-span-2 sm:col-span-1 w-full bg-black/40 border border-white/10 rounded p-3 text-white focus:outline-none focus:border-premium-gold" />
                                <input required type="text" placeholder="Zip/Postal Code" className="col-span-2 sm:col-span-1 w-full bg-black/40 border border-white/10 rounded p-3 text-white focus:outline-none focus:border-premium-gold" />
                            </div>

                            <div className="mt-6 p-4 bg-premium-wood/50 border border-white/10 rounded-lg">
                                <h4 className="text-premium-gold font-bold mb-2 uppercase text-sm tracking-wider">Live Delivery Estimate</h4>
                                {locationStatus === 'finding' && <p className="text-gray-400 text-sm flex items-center gap-2"><div className="w-3 h-3 border-2 border-premium-gold border-t-transparent rounded-full animate-spin"></div> Locating nearest store...</p>}
                                {locationStatus === 'found' && (
                                    <div className="text-sm text-gray-300">
                                        <div className="flex justify-between mb-1"><span>Nearest Hub:</span> <span className="font-bold text-white">Vintora Flagship - Downtown</span></div>
                                        <div className="flex justify-between"><span>Rider ETA:</span> <span className="font-bold text-green-400">{deliveryEta} minutes</span></div>
                                    </div>
                                )}
                                {locationStatus === 'error' && <p className="text-red-400 text-sm">Could not access location. Using standard delivery times.</p>}
                            </div>
                        </motion.div>
                    )}

                    {step === 2 && (
                        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="text-center">
                            <ShieldAlert className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
                            <h3 className="text-2xl font-serif text-white mb-4">Final Age Verification</h3>
                            <p className="text-gray-300 mb-8 max-w-lg mx-auto">
                                By law, an adult of legal drinking age must be present to sign for this delivery.
                                Valid government-issued photo ID will be required upon receipt.
                            </p>
                            <label className="flex items-start gap-4 text-left p-4 bg-white/5 rounded border border-white/10 cursor-pointer mb-4">
                                <input required={!account} type="checkbox" className="mt-1 w-5 h-5 accent-premium-burgundy" />
                                <span className="text-sm text-gray-300">
                                    I confirm that I am of legal drinking age and understand that valid ID must be presented upon delivery/pickup.
                                </span>
                            </label>

                            <div className="border-t border-white/10 pt-6 mt-6">
                                <h4 className="text-premium-gold font-bold mb-3 uppercase text-sm tracking-wider">Web3 Zero-Knowledge Proof (Optional)</h4>
                                <p className="text-xs text-gray-400 mb-4">Connect wallet to verify age using Decentralized Identity (zk-SNARKs) privately.</p>
                                {!account ? (
                                    <button type="button" onClick={connectWallet} className="flex items-center justify-center gap-2 w-full py-3 bg-blue-900/30 hover:bg-blue-900/50 border border-blue-500/50 text-blue-400 rounded transition-colors uppercase text-sm font-bold tracking-wider">
                                        <Wallet className="w-4 h-4" /> Connect Wallet for ZK Proof
                                    </button>
                                ) : (
                                    <div className="flex items-center justify-center gap-2 w-full py-3 bg-green-900/30 border border-green-500/50 text-green-400 rounded uppercase text-sm font-bold tracking-wider">
                                        <CheckCircle2 className="w-4 h-4" /> Wallet Connected: {account.slice(0, 6)}...{account.slice(-4)}
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    )}

                    {step === 3 && (
                        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                            <div className="bg-white/5 p-6 rounded-lg mb-8">
                                <div className="flex justify-between text-white text-lg font-bold">
                                    <span>Total Amount</span>
                                    <span>${total.toFixed(2)}</span>
                                </div>
                            </div>
                            <h3 className="text-xl font-serif text-white mb-6 uppercase">Payment Method</h3>

                            <div className="flex gap-4 mb-6">
                                <button type="button" onClick={() => setPaymentMethod('card')} className={`flex-1 py-3 text-sm font-bold uppercase tracking-wider border rounded transition-colors ${paymentMethod === 'card' ? 'bg-premium-gold text-black border-premium-gold' : 'bg-transparent text-gray-400 border-gray-600 hover:border-gray-500'}`}>
                                    Credit Card
                                </button>
                                <button type="button" onClick={() => setPaymentMethod('whatsapp')} className={`flex-1 py-3 text-sm font-bold uppercase tracking-wider border rounded transition-colors flex justify-center items-center gap-2 ${paymentMethod === 'whatsapp' ? 'bg-green-600 text-white border-green-500' : 'bg-transparent text-gray-400 border-gray-600 hover:border-gray-500'}`}>
                                    WhatsApp
                                </button>
                                <button type="button" onClick={() => setPaymentMethod('crypto')} className={`flex-1 flex items-center justify-center gap-2 py-3 text-sm font-bold uppercase tracking-wider border rounded transition-colors ${paymentMethod === 'crypto' ? 'bg-blue-600 text-white border-blue-500' : 'bg-transparent text-gray-400 border-gray-600 hover:border-gray-500'}`}>
                                    <Wallet className="w-4 h-4" /> Web3
                                </button>
                            </div>

                            {paymentMethod === 'card' && (
                                <div className="space-y-4">
                                    <input required type="text" placeholder="Card Number (Demo)" value="4111 1111 1111 1111" readOnly className="w-full bg-black/40 border border-white/10 rounded p-3 text-gray-500" />
                                    <div className="grid grid-cols-2 gap-4">
                                        <input required type="text" placeholder="MM/YY" value="12/25" readOnly className="w-full bg-black/40 border border-white/10 rounded p-3 text-gray-500" />
                                        <input required type="text" placeholder="CVC" value="123" readOnly className="w-full bg-black/40 border border-white/10 rounded p-3 text-gray-500" />
                                    </div>
                                </div>
                            )}

                            {paymentMethod === 'whatsapp' && (
                                <div className="text-center p-6 bg-green-900/10 border border-green-500/20 rounded">
                                    <div className="text-green-400 font-bold tracking-wider mb-2 uppercase text-sm">Pay Fast via Chat</div>
                                    <p className="text-sm text-gray-400">Clicking Place Demo Order will securely open a WhatsApp chat directly with our store representative to process a quick UPI/link payment.</p>
                                </div>
                            )}

                            {paymentMethod === 'crypto' && (
                                <div className="text-center p-6 bg-blue-900/10 border border-blue-500/20 rounded">
                                    {!account ? (
                                        <button type="button" onClick={connectWallet} className="flex items-center justify-center gap-2 w-full max-w-sm mx-auto py-3 bg-blue-600 hover:bg-blue-700 text-white rounded transition-colors uppercase text-sm font-bold tracking-wider">
                                            <Wallet className="w-4 h-4" /> Connect MetaMask
                                        </button>
                                    ) : (
                                        <div>
                                            <div className="text-green-400 mb-4 flex items-center justify-center gap-2">
                                                <CheckCircle2 className="w-5 h-5" /> Wallet Connected
                                            </div>
                                            <div className="text-sm text-gray-400 mb-2">Account: {account.slice(0, 6)}...{account.slice(-4)}</div>
                                            <div className="text-lg font-bold text-white tracking-widest">
                                                Pay ${(total).toFixed(2)} ≈ {(total / 3000).toFixed(6)} ETH
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )}
                        </motion.div>
                    )}

                    <div className="mt-10 flex justify-end">
                        <button
                            type="submit"
                            disabled={isProcessing}
                            className="px-8 py-4 bg-premium-burgundy hover:bg-red-900 border border-premium-burgundy text-white font-bold uppercase tracking-wider text-sm transition-colors disabled:opacity-50 flex items-center justify-center min-w-[200px]"
                        >
                            {isProcessing ? (
                                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                            ) : step === 3 ? (
                                'Place Demo Order'
                            ) : (
                                'Continue'
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};
