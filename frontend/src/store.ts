import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { demoProducts } from './data/demoData';
import type { Product } from './data/demoData';

interface CartItem extends Product {
    quantity: number;
}

interface AppState {
    // Config
    isDemoMode: boolean;
    toggleDemoMode: () => void;

    // Verification
    isAgeVerified: boolean;
    verifyAge: () => void;

    // Cart
    cart: CartItem[];
    addToCart: (product: Product, quantity?: number) => void;
    removeFromCart: (productId: string) => void;
    updateQuantity: (productId: string, quantity: number) => void;
    clearCart: () => void;
    getCartTotal: () => number;
    processCheckout: () => void;

    // Inventory/Admin
    inventory: Product[];
    storeSales: { time: string, price: number, volume: number, vwap: number, ema20: number, ema50: number }[];
    updateInventoryStock: (productId: string, newStock: number) => void;
}

export const useStore = create<AppState>()(
    persist(
        (set, get) => ({
            isDemoMode: true,
            toggleDemoMode: () => set((state) => ({ isDemoMode: !state.isDemoMode })),

            isAgeVerified: false,
            verifyAge: () => set({ isAgeVerified: true }),

            cart: [],
            addToCart: (product, quantity = 1) => set((state) => {
                const existing = state.cart.find(item => item.id === product.id);
                if (existing) {
                    return {
                        cart: state.cart.map(item =>
                            item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
                        )
                    };
                }
                return { cart: [...state.cart, { ...product, quantity }] };
            }),
            removeFromCart: (productId) => set((state) => ({
                cart: state.cart.filter(item => item.id !== productId)
            })),
            updateQuantity: (productId, quantity) => set((state) => ({
                cart: state.cart.map(item =>
                    item.id === productId ? { ...item, quantity: Math.max(1, quantity) } : item
                )
            })),
            clearCart: () => set({ cart: [] }),
            getCartTotal: () => {
                return get().cart.reduce((total, item) => total + item.price * item.quantity, 0);
            },
            processCheckout: () => set((state) => {
                const updatedInventory = [...state.inventory];
                const cartTotal = state.cart.reduce((total, item) => total + item.price * item.quantity, 0);
                const cartVolume = state.cart.reduce((total, item) => total + item.quantity, 0);

                state.cart.forEach(cartItem => {
                    const productIndex = updatedInventory.findIndex(p => p.id === cartItem.id);
                    if (productIndex !== -1) {
                        updatedInventory[productIndex] = {
                            ...updatedInventory[productIndex],
                            stock: Math.max(0, updatedInventory[productIndex].stock - cartItem.quantity)
                        };
                    }
                });

                // Generate new real-time graph node for TradeSense Admin
                const lastNode = state.storeSales[state.storeSales.length - 1];
                const newPrice = lastNode.price + cartTotal;

                const newSaleNode = {
                    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
                    price: newPrice,
                    volume: lastNode.volume + cartVolume,
                    vwap: Number((newPrice * 0.95).toFixed(2)),
                    ema20: Number((newPrice * 0.98).toFixed(2)),
                    ema50: Number((newPrice * 0.92).toFixed(2))
                };

                return {
                    cart: [],
                    inventory: updatedInventory,
                    storeSales: [...state.storeSales.slice(-20), newSaleNode]
                };
            }),

            inventory: demoProducts,
            storeSales: Array.from({ length: 20 }).map((_, i) => ({
                time: new Date(Date.now() - (20 - i) * 60000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                price: 1200 + (i * 25),
                volume: 5 + i,
                vwap: 1100 + (i * 20),
                ema20: 1150 + (i * 22),
                ema50: 1050 + (i * 18),
            })),
            updateInventoryStock: (productId, newStock) => set((state) => ({
                inventory: state.inventory.map(p => p.id === productId ? { ...p, stock: newStock } : p)
            }))
        }),
        {
            name: 'vintora-storage',
            merge: (persistedState: any, currentState) => {
                // Force sync the images and names from demoProducts directly on load, overriding cached
                const mergedInventory = (persistedState?.inventory || currentState.inventory).map((persistedProduct: any) => {
                    const freshProduct = demoProducts.find(p => p.id === persistedProduct.id);
                    if (freshProduct) {
                        return { ...persistedProduct, image: freshProduct.image, name: freshProduct.name, brand: freshProduct.brand };
                    }
                    return persistedProduct;
                });
                return { ...currentState, ...persistedState, inventory: mergedInventory };
            }
        }
    )
);
