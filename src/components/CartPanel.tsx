import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface CartPanelProps {
  isOpen: boolean;
  onClose: () => void;
  onCheckout: () => void;
}

export default function CartPanel({ isOpen, onClose, onCheckout }: CartPanelProps) {
  const { items, removeFromCart, updateQuantity, totalPrice, totalItems } = useCart();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md bg-white shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-5 border-b border-amber-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center">
                  <ShoppingBag className="w-5 h-5 text-amber-800" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-amber-950">Tu Carrito</h2>
                  <p className="text-sm text-amber-600">{totalItems} {totalItems === 1 ? 'producto' : 'productos'}</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-amber-50 rounded-full transition-colors"
              >
                <X className="w-5 h-5 text-amber-700" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-5">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <div className="w-20 h-20 bg-amber-50 rounded-full flex items-center justify-center mb-4">
                    <ShoppingBag className="w-10 h-10 text-amber-300" />
                  </div>
                  <h3 className="text-lg font-semibold text-amber-900 mb-2">Carrito vacío</h3>
                  <p className="text-sm text-amber-600">Agrega algunos cafés deliciosos</p>
                </div>
              ) : (
                <div className="space-y-4">
                  <AnimatePresence>
                    {items.map(item => (
                      <motion.div
                        key={item.product.id}
                        layout
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20, height: 0 }}
                        className="flex gap-3 p-3 bg-amber-50/50 rounded-xl border border-amber-100/50"
                      >
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          className="w-16 h-16 rounded-lg object-cover shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <h4 className="font-medium text-amber-950 text-sm truncate">
                            {item.product.name}
                          </h4>
                          <p className="text-xs text-amber-600 mb-2">{item.product.weight}</p>
                          
                          <div className="flex items-center justify-between">
                            {/* Quantity controls */}
                            <div className="flex items-center gap-1">
                              <button
                                onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                                className="w-7 h-7 flex items-center justify-center bg-white border border-amber-200 rounded-lg hover:bg-amber-50 transition-colors"
                              >
                                <Minus className="w-3 h-3 text-amber-700" />
                              </button>
                              <span className="w-8 text-center text-sm font-semibold text-amber-900">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                                className="w-7 h-7 flex items-center justify-center bg-white border border-amber-200 rounded-lg hover:bg-amber-50 transition-colors"
                              >
                                <Plus className="w-3 h-3 text-amber-700" />
                              </button>
                            </div>

                            <div className="flex items-center gap-2">
                              <span className="font-semibold text-amber-900 text-sm">
                                ${(item.product.price * item.quantity).toFixed(2)}
                              </span>
                              <button
                                onClick={() => removeFromCart(item.product.id)}
                                className="p-1.5 hover:bg-red-50 rounded-lg transition-colors group"
                              >
                                <Trash2 className="w-3.5 h-3.5 text-amber-400 group-hover:text-red-500 transition-colors" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-5 border-t border-amber-100 bg-amber-50/30">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-amber-700">Subtotal</span>
                  <span className="text-lg font-bold text-amber-950">${totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between mb-4 text-sm">
                  <span className="text-amber-600">Envío</span>
                  <span className="text-amber-700 font-medium">
                    {totalPrice >= 30 ? 'Gratis' : '$4.99'}
                  </span>
                </div>
                <div className="flex items-center justify-between mb-5 pt-3 border-t border-amber-200/50">
                  <span className="font-semibold text-amber-900">Total</span>
                  <span className="text-xl font-bold text-amber-950">
                    ${(totalPrice + (totalPrice >= 30 ? 0 : 4.99)).toFixed(2)}
                  </span>
                </div>
                {totalPrice < 30 && (
                  <p className="text-xs text-amber-600 text-center mb-3">
                    ¡Agrega ${(30 - totalPrice).toFixed(2)} más para envío gratis!
                  </p>
                )}
                <button
                  onClick={onCheckout}
                  className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-amber-900 to-amber-800 hover:from-amber-800 hover:to-amber-700 text-amber-50 rounded-xl font-semibold transition-all hover:shadow-lg active:scale-[0.98]"
                >
                  Proceder al Pago
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
