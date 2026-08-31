import React from 'react';
import { useStore } from '../store';
import { motion, AnimatePresence } from 'framer-motion';

export const AgeVerification: React.FC = () => {
    const { isAgeVerified, verifyAge } = useStore();

    if (isAgeVerified) return null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm"
            >
                <motion.div
                    initial={{ scale: 0.9, y: 20 }}
                    animate={{ scale: 1, y: 0 }}
                    className="max-w-md w-full bg-premium-wood border border-premium-gold/30 rounded-xl p-8 text-center shadow-2xl relative overflow-hidden"
                >
                    {/* Decorative accents */}
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-premium-gold to-transparent opacity-50" />

                    <h1 className="text-4xl font-serif text-premium-gold mb-4">VINTORA</h1>
                    <h2 className="text-2xl font-serif text-white mb-6">Age Verification Required</h2>

                    <p className="text-gray-300 mb-8 leading-relaxed">
                        Alcohol products are intended only for adults of legal drinking age. Please confirm that you meet the legal age requirement applicable to your location to enter this premium retail platform.
                    </p>

                    <div className="flex flex-col space-y-4">
                        <button
                            onClick={verifyAge}
                            className="w-full py-4 bg-premium-burgundy hover:bg-premium-burgundy/80 text-white font-medium tracking-wider rounded transition-colors uppercase"
                        >
                            I Meet the Legal Age Requirement
                        </button>
                        <button
                            onClick={() => window.location.href = 'https://google.com'}
                            className="w-full py-4 bg-transparent border border-gray-600 hover:border-gray-400 text-gray-300 font-medium tracking-wider rounded transition-colors uppercase"
                        >
                            Exit
                        </button>
                    </div>

                    <p className="text-xs text-gray-500 mt-8">
                        By entering this site, you agree to our Terms & Conditions and Privacy Policy.
                    </p>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
};
