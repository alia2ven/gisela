import React, { useState } from 'react';
import { 
  ShoppingBag, Heart, Search, Menu, User, Phone, 
  ChevronDown, MapPin, X // Importamos el ícono de 'X' para cerrar
} from 'lucide-react';

// Importa tu logo si lo tienes en la carpeta src/assets
// Si está en public/, usa la ruta de texto '/img/gisela.png'
import logoGisela from '../assets/gisela.png'; // <-- AJUSTA ESTA RUTA

const HeaderComponent = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Lista de enlaces para no repetir código
  const navLinks = [
    { href: '#', text: 'Perfumes Mujer' },
    { href: '#', text: 'Perfumes Hombre' },
    { href: '#', text: 'Marcas' },
    { href: '#', text: 'Tiendas' },
    { href: '#', text: '🔥 Ofertas', isFeatured: true },
  ];

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4">
        {/* === BARRA SUPERIOR - MÓVIL Y ESCRITORIO === */}
        <div className="flex items-center justify-between h-20">
          
          {/* Icono de Menú (Hamburguesa) - Solo visible en móvil */}
          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(true)} className="text-gray-700 hover:text-blue-600">
              <Menu className="h-6 w-6" />
            </button>
          </div>

          {/* Logo - Centrado en móvil, a la izquierda en escritorio */}
          <div className="flex-1 md:flex-none">
            <a href="/" className="flex items-center justify-center md:justify-start space-x-2">
              {/* Usamos una etiqueta <img> para el logo. Es mejor para SEO y control. */}
              <img src={logoGisela} alt="Logo Perfumerías Gisela" className="h-12 w-12" />
              <div className="text-center">
                <div className="text-blue-600 text-xs font-bold tracking-wider">PERFUMERÍAS</div>
                <div className="text-2xl font-bold text-blue-800">Gisela</div>
                <div className="text-blue-600 text-xs tracking-wide">PALMA DE MALLORCA</div>
              </div>
            </a>
          </div>

          {/* Barra de Búsqueda - Oculta en móvil, visible en escritorio */}
          <div className="hidden md:flex flex-1 max-w-xl mx-8">
            <input 
              type="text" 
              placeholder="Buscar perfumes, marcas..."
              className="w-full px-4 py-2 border border-r-0 border-gray-300 rounded-l-full focus:outline-none focus:border-blue-600"
            />
            <button className="bg-blue-600 text-white px-5 py-2 rounded-r-full hover:bg-blue-700 transition-colors">
              <Search className="h-5 w-5" />
            </button>
          </div>

          {/* Iconos de la Derecha */}
          <div className="flex items-center space-x-4">
            <a href="#" className="hidden lg:flex items-center space-x-1 text-gray-700 hover:text-blue-600">
              <Phone className="h-5 w-5" />
              <span className="text-sm">971 000 000</span>
            </a>
            <a href="#" className="hidden md:flex items-center space-x-2 text-gray-700 hover:text-blue-600">
              <User className="h-6 w-6" />
              <span className="text-sm">Mi Cuenta</span>
            </a>
            <a href="#" className="text-gray-700 hover:text-blue-600">
              <Heart className="h-6 w-6" />
            </a>
            <a href="#" className="relative text-gray-700 hover:text-blue-600">
              <ShoppingBag className="h-6 w-6" />
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">3</span>
            </a>
          </div>
        </div>
        
        {/* === BARRA DE NAVEGACIÓN - SOLO ESCRITORIO === */}
        <div className="hidden md:flex items-center justify-between border-t border-gray-200 py-3">
            <nav className="flex items-center space-x-6">
                <button className="flex items-center space-x-1 text-blue-600 font-semibold">
                    <Menu className="h-5 w-5" />
                    <span>Todas las categorías</span>
                    <ChevronDown className="h-4 w-4" />
                </button>
                {navLinks.map(link => (
                    <a key={link.text} href={link.href} className={`${link.isFeatured ? 'text-red-600 font-semibold' : 'text-gray-700'} hover:text-blue-600 font-medium`}>
                        {link.text}
                    </a>
                ))}
            </nav>
            <div className="flex items-center space-x-4 text-sm text-gray-600">
              <MapPin className="h-4 w-4" />
              <span>Palma, Mallorca</span>
            </div>
        </div>

      </div>

      {/* === MENÚ DESPLEGABLE PARA MÓVIL (Off-canvas) === */}
      {/* Overlay */}
      <div 
        className={`fixed inset-0 bg-black bg-opacity-50 z-50 transition-opacity md:hidden ${isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        onClick={() => setIsMenuOpen(false)}
      ></div>

      {/* Contenido del Menú */}
      <div className={`fixed top-0 left-0 h-full w-4/5 max-w-sm bg-white z-50 shadow-xl transform transition-transform md:hidden ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-4 border-b flex justify-between items-center">
          <h2 className="font-bold text-blue-800">Menú</h2>
          <button onClick={() => setIsMenuOpen(false)} className="text-gray-600 hover:text-blue-600">
            <X className="h-6 w-6" />
          </button>
        </div>
        
        {/* Enlaces de navegación para móvil */}
        <nav className="flex flex-col p-4 space-y-4">
            <a href="#" className="flex items-center space-x-2 text-gray-700 hover:text-blue-600 font-medium p-2 rounded-md hover:bg-gray-100">
                <User className="h-5 w-5" />
                <span>Mi Cuenta</span>
            </a>
            <hr />
            {navLinks.map(link => (
                <a key={link.text} href={link.href} className={`${link.isFeatured ? 'text-red-600 font-semibold' : 'text-gray-700'} p-2 rounded-md hover:bg-gray-100`}>
                    {link.text}
                </a>
            ))}
        </nav>
        
        {/* Sección de búsqueda para móvil */}
        <div className="p-4 border-t">
             <div className="relative w-full">
              <input type="text" placeholder="Buscar..." className="w-full px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:border-blue-600"/>
              <button className="absolute right-0 top-0 h-full px-4 text-gray-600">
                <Search className="h-5 w-5" />
              </button>
            </div>
        </div>

         <div className="absolute bottom-0 left-0 w-full p-4 border-t bg-gray-50">
            <a href="#" className="flex items-center justify-center space-x-2 text-gray-700 hover:text-blue-600">
              <Phone className="h-5 w-5" />
              <span className="text-sm">Llámanos: 971 000 000</span>
            </a>
        </div>
      </div>
    </header>
  );
};

export default HeaderComponent;