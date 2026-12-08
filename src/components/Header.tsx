import { useState } from 'react';
import { Search, ShoppingBag, Coffee, Menu, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onCartToggle: () => void;
}

export default function Header({ searchQuery, onSearchChange, onCartToggle }: HeaderProps) {
  const { totalItems } = useCart();
  const [mobileSearch, setMobileSearch] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-gradient-to-r from-amber-950 via-amber-900 to-amber-950 shadow-lg border-b border-amber-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="w-9 h-9 sm:w-11 sm:h-11 bg-amber-100 rounded-full flex items-center justify-center">
              <Coffee className="w-5 h-5 sm:w-6 sm:h-6 text-amber-900" />
            </div>
            <div>
              <h1 className="text-lg sm:text-xl font-bold text-amber-50 tracking-wide">
                Aroma & Origen
              </h1>
              <p className="text-[10px] sm:text-xs text-amber-300/80 tracking-widest uppercase hidden sm:block">
                Café de Especialidad
              </p>
            </div>
          </div>

          {/* Desktop Search */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-amber-400/70" />
              <input
                type="text"
                placeholder="Buscar cafés..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-amber-950/50 border border-amber-700/40 rounded-full text-amber-50 placeholder-amber-400/50 focus:outline-none focus:ring-2 focus:ring-amber-400/50 focus:border-transparent transition-all text-sm"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 sm:gap-4">
            {/* Mobile search toggle */}
            <button
              onClick={() => setMobileSearch(!mobileSearch)}
              className="md:hidden p-2 text-amber-200 hover:text-amber-50 transition-colors"
            >
              {mobileSearch ? <X className="w-5 h-5" /> : <Search className="w-5 h-5" />}
            </button>

            {/* Cart button */}
            <button
              onClick={onCartToggle}
              className="relative p-2 sm:p-3 bg-amber-100/10 hover:bg-amber-100/20 rounded-full transition-all group"
            >
              <ShoppingBag className="w-5 h-5 sm:w-6 sm:h-6 text-amber-100 group-hover:text-white transition-colors" />
              <AnimatePresence>
                {totalItems > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -top-1 -right-1 w-5 h-5 sm:w-6 sm:h-6 bg-amber-500 text-amber-950 text-xs font-bold rounded-full flex items-center justify-center"
                  >
                    {totalItems}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <AnimatePresence>
          {mobileSearch && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden overflow-hidden pb-3"
            >
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-amber-400/70" />
                <input
                  type="text"
                  placeholder="Buscar cafés..."
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  autoFocus
                  className="w-full pl-10 pr-4 py-2.5 bg-amber-950/50 border border-amber-700/40 rounded-full text-amber-50 placeholder-amber-400/50 focus:outline-none focus:ring-2 focus:ring-amber-400/50 text-sm"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
