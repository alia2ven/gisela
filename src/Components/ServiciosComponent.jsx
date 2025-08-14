import React from 'react';
// Paso clave: Importar los iconos desde lucide-react
import { Truck, Shield, Gift, Award } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <Truck className="h-8 w-8 text-blue-600" />,
      title: "Envío Gratis",
      description: "A toda Mallorca desde 35€"
    },
    {
      icon: <Shield className="h-8 w-8 text-blue-600" />,
      title: "100% Originales",
      description: "Garantía de autenticidad"
    },
    {
      icon: <Gift className="h-8 w-8 text-blue-600" />,
      title: "Envoltorio Regalo",
      description: "Gratis en todos los pedidos"
    },
    {
      icon: <Award className="h-8 w-8 text-blue-600" />,
      title: "Atención Premium",
      description: "Asesoramiento personalizado"
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="flex flex-col items-center text-center p-6 bg-white rounded-lg shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="mb-4">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">{service.title}</h3>
              <p className="text-gray-600">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;