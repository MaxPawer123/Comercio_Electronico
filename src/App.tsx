import { useState, useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Coffee, Heart } from 'lucide-react';
import { CartProvider } from './context/CartContext';
import { products, Product } from './data/products';
import Header from './components/Header';
import Filters from './components/Filters';
import ProductCard from './components/ProductCard';
import ProductDetail from './components/ProductDetail';
import CartPanel from './components/CartPanel';
import Checkout from './components/Checkout';

function AppContent() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [selectedRoast, setSelectedRoast] = useState('Todos');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.origin.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.notes.some(note => note.toLowerCase().includes(searchQuery.toLowerCase()));
      
      const matchesCategory = selectedCategory === 'Todos' || product.category === selectedCategory;
      const matchesRoast = selectedRoast === 'Todos' || product.roast === selectedRoast;

      return matchesSearch && matchesCategory && matchesRoast;
    });
  }, [searchQuery, selectedCategory, selectedRoast]);

  const handleCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50/50 via-orange-50/30 to-amber-50/50">
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onCartToggle={() => setIsCartOpen(true)}
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
          <div className="text-center max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-100/80 rounded-full text-amber-800 text-sm font-medium mb-6">
                <Coffee className="w-4 h-4" />
                Café de especialidad, tostado con pasión
              </div>
              <h2 className="text-3xl sm:text-5xl font-bold text-amber-950 mb-4 leading-tight">
                Descubre el Arte del
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-800 to-amber-600"> Café Perfecto</span>
              </h2>
              <p className="text-base sm:text-lg text-amber-700/80 max-w-2xl mx-auto">
                Seleccionamos los mejores granos de origen único de las regiones cafeteras más 
                prestigiosas del mundo, tostados artesanalmente para resaltar su perfil único.
              </p>
            </motion.div>
          </div>
        </div>
        {/* Decorative elements */}
        <div className="absolute top-10 left-10 w-32 h-32 bg-amber-200/20 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-orange-200/20 rounded-full blur-3xl" />
      </section>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <Filters
          selectedCategory={selectedCategory}
          selectedRoast={selectedRoast}
          onCategoryChange={setSelectedCategory}
          onRoastChange={setSelectedRoast}
        />

        {/* Results count */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-amber-700">
            {filteredProducts.length} {filteredProducts.length === 1 ? 'producto encontrado' : 'productos encontrados'}
          </p>
          {(searchQuery || selectedCategory !== 'Todos' || selectedRoast !== 'Todos') && (
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('Todos');
                setSelectedRoast('Todos');
              }}
              className="text-sm text-amber-600 hover:text-amber-800 underline underline-offset-2 transition-colors"
            >
              Limpiar filtros
            </button>
          )}
        </div>

        {/* Product Grid */}
        <AnimatePresence mode="popLayout">
          {filteredProducts.length > 0 ? (
            <motion.div
              layout
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
            >
              {filteredProducts.map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onViewDetail={setSelectedProduct}
                />
              ))}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <div className="w-20 h-20 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Coffee className="w-10 h-10 text-amber-300" />
              </div>
              <h3 className="text-lg font-semibold text-amber-900 mb-2">No se encontraron productos</h3>
              <p className="text-sm text-amber-600">Intenta ajustar los filtros o la búsqueda</p>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="bg-amber-950 text-amber-200 py-8 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Coffee className="w-5 h-5 text-amber-400" />
                <span className="font-bold text-amber-50">Aroma & Origen</span>
              </div>
              <p className="text-sm text-amber-300/70">
                Café de especialidad seleccionado con pasión y tostado artesanalmente.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-amber-50 mb-3">Envío</h4>
              <p className="text-sm text-amber-300/70">Envío gratis en pedidos superiores a $30</p>
              <p className="text-sm text-amber-300/70 mt-1">Entrega en 2-4 días hábiles</p>
            </div>
            <div>
              <h4 className="font-semibold text-amber-50 mb-3">Contacto</h4>
              <p className="text-sm text-amber-300/70">hola@aromayorigen.com</p>
              <p className="text-sm text-amber-300/70 mt-1">Lun-Vie: 9:00 - 18:00</p>
            </div>
          </div>
          <div className="border-t border-amber-800/50 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-xs text-amber-400/60">
              © 2024 Aroma & Origen. Todos los derechos reservados.
            </p>
            <p className="text-xs text-amber-400/60 flex items-center gap-1">
              Hecho con <Heart className="w-3 h-3 fill-red-400 text-red-400" /> y mucho café
            </p>
          </div>
        </div>
      </footer>

      {/* Modals and Panels */}
      <ProductDetail
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
      <CartPanel
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onCheckout={handleCheckout}
      />
      <Checkout
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
}
