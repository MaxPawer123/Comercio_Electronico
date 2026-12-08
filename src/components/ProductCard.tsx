import { motion } from 'framer-motion';
import { Star, ShoppingBag, Eye } from 'lucide-react';
import { Product } from '../data/products';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
  onViewDetail: (product: Product) => void;
}

export default function ProductCard({ product, onViewDetail }: ProductCardProps) {
  const { addToCart } = useCart();

  const getRoastColor = (roast: string) => {
    switch (roast) {
      case 'Claro': return 'bg-amber-100 text-amber-800';
      case 'Medio': return 'bg-amber-200 text-amber-900';
      case 'Medio-Oscuro': return 'bg-amber-700 text-amber-50';
      case 'Oscuro': return 'bg-amber-950 text-amber-100';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.3 }}
      className="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-amber-100/80"
    >
      {/* Image */}
      <div className="relative overflow-hidden aspect-square bg-gradient-to-br from-amber-50 to-orange-50">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3">
          <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${getRoastColor(product.roast)}`}>
            {product.roast}
          </span>
        </div>
        <div className="absolute top-3 right-3">
          <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-white/90 text-amber-800 backdrop-blur-sm">
            {product.category}
          </span>
        </div>
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4 gap-2">
          <button
            onClick={() => onViewDetail(product)}
            className="px-4 py-2 bg-white/90 backdrop-blur-sm rounded-full text-sm font-medium text-amber-900 hover:bg-white transition-colors flex items-center gap-1.5"
          >
            <Eye className="w-4 h-4" />
            Ver detalles
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 sm:p-5">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-semibold text-amber-950 text-base sm:text-lg leading-tight">
            {product.name}
          </h3>
          <div className="flex items-center gap-1 shrink-0">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span className="text-xs text-amber-700 font-medium">{product.rating}</span>
          </div>
        </div>

        <p className="text-sm text-amber-700/70 mb-3">{product.origin} · {product.weight}</p>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {product.notes.slice(0, 3).map(note => (
            <span key={note} className="px-2 py-0.5 bg-amber-50 text-amber-700 text-xs rounded-full border border-amber-100">
              {note}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between">
          <span className="text-xl sm:text-2xl font-bold text-amber-900">
            ${product.price.toFixed(2)}
          </span>
          <button
            onClick={() => addToCart(product)}
            className="flex items-center gap-2 px-4 py-2.5 bg-amber-900 hover:bg-amber-800 text-amber-50 rounded-full text-sm font-medium transition-all hover:shadow-lg hover:shadow-amber-900/20 active:scale-95"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="hidden sm:inline">Agregar</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
}
