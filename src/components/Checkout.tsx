import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CreditCard, Truck, CheckCircle, ArrowLeft, Lock } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface CheckoutProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Checkout({ isOpen, onClose }: CheckoutProps) {
  const { items, totalPrice, clearCart } = useCart();
  const [step, setStep] = useState<'form' | 'processing' | 'success'>('form');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    city: '',
    zip: '',
    cardNumber: '',
    expiry: '',
    cvv: '',
  });

  const shipping = totalPrice >= 30 ? 0 : 4.99;
  const total = totalPrice + shipping;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('processing');
    
    // Simulate payment processing
    setTimeout(() => {
      setStep('success');
      clearCart();
    }, 2500);
  };

  const handleClose = () => {
    setStep('form');
    setFormData({
      name: '', email: '', address: '', city: '', zip: '',
      cardNumber: '', expiry: '', cvv: '',
    });
    onClose();
  };

  const updateField = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          onClick={handleClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="bg-white rounded-3xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-5 border-b border-amber-100">
              <div className="flex items-center gap-3">
                {step === 'form' && (
                  <button onClick={handleClose} className="p-1 hover:bg-amber-50 rounded-full">
                    <ArrowLeft className="w-5 h-5 text-amber-700" />
                  </button>
                )}
                <h2 className="text-xl font-bold text-amber-950">
                  {step === 'form' && 'Finalizar Compra'}
                  {step === 'processing' && 'Procesando...'}
                  {step === 'success' && '¡Pedido Confirmado!'}
                </h2>
              </div>
              {step !== 'success' && (
                <button onClick={handleClose} className="p-2 hover:bg-amber-50 rounded-full">
                  <X className="w-5 h-5 text-amber-700" />
                </button>
              )}
            </div>

            {/* Content */}
            <div className="p-5 sm:p-6">
              {step === 'form' && (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Order Summary */}
                  <div className="bg-amber-50/50 rounded-xl p-4 border border-amber-100">
                    <h3 className="text-sm font-semibold text-amber-900 mb-3 flex items-center gap-2">
                      <Truck className="w-4 h-4" />
                      Resumen del Pedido
                    </h3>
                    <div className="space-y-2">
                      {items.map(item => (
                        <div key={item.product.id} className="flex justify-between text-sm">
                          <span className="text-amber-700">
                            {item.product.name} × {item.quantity}
                          </span>
                          <span className="font-medium text-amber-900">
                            ${(item.product.price * item.quantity).toFixed(2)}
                          </span>
                        </div>
                      ))}
                      <div className="border-t border-amber-200/50 pt-2 mt-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-amber-600">Envío</span>
                          <span className="text-amber-700">{shipping === 0 ? 'Gratis' : `$${shipping.toFixed(2)}`}</span>
                        </div>
                        <div className="flex justify-between font-bold text-amber-950 mt-1">
                          <span>Total</span>
                          <span>${total.toFixed(2)}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Personal Info */}
                  <div className="space-y-3">
                    <h3 className="text-sm font-semibold text-amber-900">Información Personal</h3>
                    <input
                      type="text"
                      placeholder="Nombre completo"
                      required
                      value={formData.name}
                      onChange={(e) => updateField('name', e.target.value)}
                      className="w-full px-4 py-3 bg-amber-50/50 border border-amber-200/50 rounded-xl text-amber-900 placeholder-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-400/50 text-sm"
                    />
                    <input
                      type="email"
                      placeholder="Correo electrónico"
                      required
                      value={formData.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      className="w-full px-4 py-3 bg-amber-50/50 border border-amber-200/50 rounded-xl text-amber-900 placeholder-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-400/50 text-sm"
                    />
                  </div>

                  {/* Shipping Info */}
                  <div className="space-y-3">
                    <h3 className="text-sm font-semibold text-amber-900">Dirección de Envío</h3>
                    <input
                      type="text"
                      placeholder="Dirección"
                      required
                      value={formData.address}
                      onChange={(e) => updateField('address', e.target.value)}
                      className="w-full px-4 py-3 bg-amber-50/50 border border-amber-200/50 rounded-xl text-amber-900 placeholder-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-400/50 text-sm"
                    />
                    <div className="grid grid-cols-2 gap-3">
                      <input
                        type="text"
                        placeholder="Ciudad"
                        required
                        value={formData.city}
                        onChange={(e) => updateField('city', e.target.value)}
                        className="w-full px-4 py-3 bg-amber-50/50 border border-amber-200/50 rounded-xl text-amber-900 placeholder-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-400/50 text-sm"
                      />
                      <input
                        type="text"
                        placeholder="Código Postal"
                        required
                        value={formData.zip}
                        onChange={(e) => updateField('zip', e.target.value)}
                        className="w-full px-4 py-3 bg-amber-50/50 border border-amber-200/50 rounded-xl text-amber-900 placeholder-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-400/50 text-sm"
                      />
                    </div>
                  </div>

                  {/* Payment Info */}
                  <div className="space-y-3">
                    <h3 className="text-sm font-semibold text-amber-900 flex items-center gap-2">
                      <CreditCard className="w-4 h-4" />
                      Información de Pago
                    </h3>
                    <input
                      type="text"
                      placeholder="Número de tarjeta"
                      required
                      maxLength={19}
                      value={formData.cardNumber}
                      onChange={(e) => {
                        const val = e.target.value.replace(/\D/g, '').replace(/(\d{4})/g, '$1 ').trim();
                        updateField('cardNumber', val);
                      }}
                      className="w-full px-4 py-3 bg-amber-50/50 border border-amber-200/50 rounded-xl text-amber-900 placeholder-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-400/50 text-sm"
                    />
                    <div className="grid grid-cols-2 gap-3">
                      <input
                        type="text"
                        placeholder="MM/AA"
                        required
                        maxLength={5}
                        value={formData.expiry}
                        onChange={(e) => {
                          let val = e.target.value.replace(/\D/g, '');
                          if (val.length >= 2) val = val.slice(0, 2) + '/' + val.slice(2);
                          updateField('expiry', val);
                        }}
                        className="w-full px-4 py-3 bg-amber-50/50 border border-amber-200/50 rounded-xl text-amber-900 placeholder-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-400/50 text-sm"
                      />
                      <input
                        type="text"
                        placeholder="CVV"
                        required
                        maxLength={4}
                        value={formData.cvv}
                        onChange={(e) => updateField('cvv', e.target.value.replace(/\D/g, ''))}
                        className="w-full px-4 py-3 bg-amber-50/50 border border-amber-200/50 rounded-xl text-amber-900 placeholder-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-400/50 text-sm"
                      />
                    </div>
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-amber-900 to-amber-800 hover:from-amber-800 hover:to-amber-700 text-amber-50 rounded-xl font-semibold transition-all hover:shadow-lg active:scale-[0.98]"
                  >
                    <Lock className="w-4 h-4" />
                    Pagar ${total.toFixed(2)}
                  </button>
                  <p className="text-xs text-amber-500 text-center flex items-center justify-center gap-1">
                    <Lock className="w-3 h-3" />
                    Pago seguro — Tus datos están protegidos
                  </p>
                </form>
              )}

              {step === 'processing' && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex flex-col items-center justify-center py-12"
                >
                  <div className="w-16 h-16 border-4 border-amber-200 border-t-amber-800 rounded-full animate-spin mb-6" />
                  <h3 className="text-lg font-semibold text-amber-900 mb-2">Procesando tu pedido</h3>
                  <p className="text-sm text-amber-600 text-center">
                    Por favor espera mientras confirmamos tu pago...
                  </p>
                </motion.div>
              )}

              {step === 'success' && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-12 text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', delay: 0.2 }}
                    className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6"
                  >
                    <CheckCircle className="w-10 h-10 text-green-600" />
                  </motion.div>
                  <h3 className="text-xl font-bold text-amber-950 mb-2">¡Pedido Confirmado!</h3>
                  <p className="text-sm text-amber-700 mb-2">
                    Tu pedido ha sido procesado exitosamente.
                  </p>
                  <p className="text-sm text-amber-600 mb-6">
                    Recibirás un correo con los detalles de tu envío.
                  </p>
                  <p className="text-xs text-amber-500 mb-6">
                    Número de orden: <span className="font-mono font-bold">#{Math.random().toString(36).substr(2, 8).toUpperCase()}</span>
                  </p>
                  <button
                    onClick={handleClose}
                    className="px-6 py-3 bg-amber-900 hover:bg-amber-800 text-amber-50 rounded-xl font-medium transition-all"
                  >
                    Volver a la Tienda
                  </button>
                </motion.div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
