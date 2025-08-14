import React, { useState } from 'react';
import { 
  ShoppingBag, Heart, Search, Menu, User, Phone, 
  ChevronDown, MapPin, Crown 
} from 'lucide-react';

// Es buena práctica que los nombres de los componentes empiecen con mayúscula.
const HeaderComponent = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showCategories, setShowCategories] = useState(false);

  return (
    // Se ha eliminado el <> y el <TopBanner /> de aquí.
    <header className="bg-white shadow-md sticky top-0 z-50">
      {/* Main Header */}
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}

        <div className="bg-[url('/img/gisela.png')]  bg-center bg-no-repeat h-screen">
          <div className="flex items-center space-x-3">



            <div className="bg-blue-600 p-2 rounded-full">

             

</div>

            </div>
            <div className="text-center">
              <div className="text-blue-600 text-xs font-bold tracking-wider">PERFUMERÍAS</div>
              <div className="text-2xl font-bold text-blue-800">Gisela</div>
              <div className="text-blue-600 text-xs tracking-wide">PALMA DE MALLORCA</div>
            </div>
          </div>

          {/* Search Bar */}
          <div className="hidden md:flex flex-1 max-w-2xl mx-2">
            <div className="relative w-full">
              <input 
                type="text" 
                placeholder="Buscar perfumes, marcas..."
                className="w-md px-4 py-3 border border-gray-300 rounded-l-full focus:outline-none focus:border-blue-600"
              />
              <button className="bg-blue-600 text-white px-6 py-3 rounded-r-full hover:bg-blue-700 transition-colors">
                <Search className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Right Icons */}
          <div className="flex items-center space-x-4">
            <div className="hidden lg:flex items-center space-x-1 text-gray-700 hover:text-blue-600 cursor-pointer">
              <Phone className="h-4 w-4" />
              <span className="text-sm">971 000 000</span>
            </div>
            <div className="flex items-center space-x-1 text-gray-700 hover:text-blue-600 cursor-pointer">
              <User className="h-5 w-5" />
              <span className="hidden md:block text-sm">Mi Cuenta</span>
            </div>
            <Heart className="h-5 w-5 text-gray-700 hover:text-blue-600 cursor-pointer" />
            <div className="relative">
              <ShoppingBag className="h-5 w-5 text-gray-700 hover:text-blue-600 cursor-pointer" />
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">3</span>
            </div>
          </div>
        </div>

        {/* Navigation Bar */}
        <div className="border-t border-gray-200">
          <nav className="flex items-center justify-between py-3">
            <div className="flex items-center space-x-8">
              <button 
                className="flex items-center space-x-1 text-blue-600 font-semibold"
                onMouseEnter={() => setShowCategories(true)}
                onMouseLeave={() => setShowCategories(false)}
              >
                <Menu className="h-4 w-4" />
                <span>Todas las categorías</span>
                <ChevronDown className="h-4 w-4" />
              </button>
              <a href="#" className="text-gray-700 hover:text-blue-600 font-medium">Perfumes Mujer</a>
              <a href="#" className="text-gray-700 hover:text-blue-600 font-medium">Perfumes Hombre</a>
              <a href="#" className="text-gray-700 hover:text-blue-600 font-medium">Marcas</a>
              <a href="#" className="text-gray-700 hover:text-blue-600 font-medium">Tiendas</a>
              <a href="#" className="text-red-600 hover:text-red-700 font-semibold">🔥 Ofertas</a>
            </div>
            <div className="hidden md:flex items-center space-x-4 text-sm text-gray-600">
              <span className="flex items-center">
                <MapPin className="h-4 w-4 mr-1" />
                Palma, Mallorca
              </span>
            </div>
          </nav>

          {/* Categories Dropdown */}
          {showCategories && (
            <div 
              className="absolute left-0 right-0 bg-white border-t shadow-lg z-40"
              onMouseEnter={() => setShowCategories(true)}
              onMouseLeave={() => setShowCategories(false)}
            >
              <div className="container mx-auto px-4 py-6">
                <div className="grid grid-cols-4 gap-6">
                  {/* ... Columnas del menú ... */}
                  <div><h3 className="font-semibold text-blue-900 mb-3">Perfumes Mujer</h3><ul className="space-y-2 text-sm"><li><a href="#" className="text-gray-600 hover:text-blue-600">Eau de Parfum</a></li></ul></div>
                  <div><h3 className="font-semibold text-blue-900 mb-3">Perfumes Hombre</h3><ul className="space-y-2 text-sm"><li><a href="#" className="text-gray-600 hover:text-blue-600">Eau de Parfum</a></li></ul></div>
                  <div><h3 className="font-semibold text-blue-900 mb-3">Marcas Premium</h3><ul className="space-y-2 text-sm"><li><a href="#" className="text-gray-600 hover:text-blue-600">Chanel</a></li></ul></div>
                  <div><h3 className="font-semibold text-blue-900 mb-3">Ofertas</h3><ul className="space-y-2 text-sm"><li><a href="#" className="text-red-600 hover:text-red-700">Flash Sales</a></li></ul></div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

// La línea clave para que puedas importarlo desde otros archivos
export default HeaderComponent;