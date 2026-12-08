import { motion, AnimatePresence } from 'framer-motion';
import { X, Star, ShoppingBag, MapPin, Flame } from 'lucide-react';
import { Product } from '../data/products';
import { useCart } from '../context/CartContext';

interface ProductDetailProps {
  product: Product | null;
  onClose: () => void;
}

export default function ProductDetail({ product, onClose }: ProductDetailProps) {
  const { addToCart } = useCart();

  if (!product) return null;

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 p-2 bg-white/80 backdrop-blur-sm rounded-full hover:bg-white transition-colors shadow-sm"
            >
              <X className="w-5 h-5 text-amber-900" />
            </button>

            {/* Image */}
            <div className="relative aspect-[16/10] overflow-hidden rounded-t-3xl bg-gradient-to-br from-amber-50 to-orange-50">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-0 inset-x-0 h-20 bg-gradient-to-t from-white to-transparent" />
            </div>

            {/* Content */}
            <div className="p-6 sm:p-8 -mt-6 relative">
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-amber-950 mb-1">
                    {product.name}
                  </h2>
                  <div className="flex items-center gap-3 text-sm text-amber-700">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {product.origin}
                    </span>
                    <span className="flex items-center gap-1">
                      <Flame className="w-3.5 h-3.5" />
                      {product.roast}
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-bold text-amber-900">${product.price.toFixed(2)}</p>
                  <p className="text-sm text-amber-600">{product.weight}</p>
                </div>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < Math.floor(product.rating)
                        ? 'fill-amber-400 text-amber-400'
                        : 'fill-amber-100 text-amber-200'
                    }`}
                  />
                ))}
                <span className="text-sm text-amber-700 ml-2">{product.rating}/5</span>
              </div>

              {/* Description */}
              <p className="text-amber-800 leading-relaxed mb-6">{product.description}</p>

              {/* Flavor Notes */}
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-amber-900 uppercase tracking-wider mb-3">
                  Notas de Cata
                </h4>
                <div className="flex flex-wrap gap-2">
                  {product.notes.map(note => (
                    <span
                      key={note}
                      className="px-3 py-1.5 bg-gradient-to-r from-amber-50 to-orange-50 text-amber-800 text-sm rounded-full border border-amber-200/50 font-medium"
                    >
                      {note}
                    </span>
                  ))}
                </div>
              </div>

              {/* Category */}
              <div className="flex items-center gap-4 mb-6 p-4 bg-amber-50/50 rounded-xl border border-amber-100">
                <div className="text-center flex-1">
                  <p className="text-xs text-amber-600 uppercase tracking-wider">Categoría</p>
                  <p className="font-semibold text-amber-900">{product.category}</p>
                </div>
                <div className="w-px h-8 bg-amber-200" />
                <div className="text-center flex-1">
                  <p className="text-xs text-amber-600 uppercase tracking-wider">Tostado</p>
                  <p className="font-semibold text-amber-900">{product.roast}</p>
                </div>
                <div className="w-px h-8 bg-amber-200" />
                <div className="text-center flex-1">
                  <p className="text-xs text-amber-600 uppercase tracking-wider">Peso</p>
                  <p className="font-semibold text-amber-900">{product.weight}</p>
                </div>
              </div>

              {/* Add to cart */}
              <button
                onClick={() => {
                  addToCart(product);
                  onClose();
                }}
                className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-amber-900 to-amber-800 hover:from-amber-800 hover:to-amber-700 text-amber-50 rounded-2xl text-lg font-semibold transition-all hover:shadow-lg hover:shadow-amber-900/20 active:scale-[0.98]"
              >
                <ShoppingBag className="w-5 h-5" />
                Agregar al Carrito — ${product.price.toFixed(2)}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
