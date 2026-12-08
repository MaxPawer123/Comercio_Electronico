import { motion } from 'framer-motion';
import { Filter } from 'lucide-react';
import { categories, roasts } from '../data/products';

interface FiltersProps {
  selectedCategory: string;
  selectedRoast: string;
  onCategoryChange: (category: string) => void;
  onRoastChange: (roast: string) => void;
}

export default function Filters({
  selectedCategory,
  selectedRoast,
  onCategoryChange,
  onRoastChange,
}: FiltersProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 sm:p-6 shadow-sm border border-amber-100/80 mb-8"
    >
      <div className="flex items-center gap-2 mb-4">
        <Filter className="w-4 h-4 text-amber-700" />
        <span className="text-sm font-medium text-amber-900">Filtros</span>
      </div>

      <div className="space-y-4">
        {/* Category Filter */}
        <div>
          <label className="text-xs font-medium text-amber-700 uppercase tracking-wider mb-2 block">
            Categoría
          </label>
          <div className="flex flex-wrap gap-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => onCategoryChange(cat)}
                className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                  selectedCategory === cat
                    ? 'bg-amber-900 text-amber-50 shadow-md shadow-amber-900/20'
                    : 'bg-amber-50 text-amber-700 hover:bg-amber-100 border border-amber-200/50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Roast Filter */}
        <div>
          <label className="text-xs font-medium text-amber-700 uppercase tracking-wider mb-2 block">
            Tostado
          </label>
          <div className="flex flex-wrap gap-2">
            {roasts.map(roast => (
              <button
                key={roast}
                onClick={() => onRoastChange(roast)}
                className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                  selectedRoast === roast
                    ? 'bg-amber-900 text-amber-50 shadow-md shadow-amber-900/20'
                    : 'bg-amber-50 text-amber-700 hover:bg-amber-100 border border-amber-200/50'
                }`}
              >
                {roast}
              </button>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
