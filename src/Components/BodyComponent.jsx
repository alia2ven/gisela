
import React from 'react'

import { useState, useEffect } from 'react';





function BodyComponent() {



  return (
<>
{/* Imagen de Fondo para toda la pagina*/}
<div className="bg-[url('/img/fondo5.png')] bg-cover bg-center bg-no-repeat h-screen">
  {/* Contenido de la página */}




<div className="mx-auto max-w-x   ">


<section className="relative bg-gradient-to-r   overflow-hidden">
      <div className="container mx-auto px-4 ">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="mb-4 ">
              <span className="bg-blue-600 text-white px-1 py-1 rounded-full text-sm font-semibold top-4 ">
                ¡NUEVA COLECCIÓN!
              </span>
            </div>
            <h1 className="text-4xl lg:text-6xl font-bold text-blue-900 mb-6 leading-tight">
              Las Mejores
              <span className="block text-pink-600">Fragancias</span>
              de Mallorca
            </h1>
            <p className="text-xl text-white mb-8 leading-relaxed">
              Descubre nuestra exclusiva selección de perfumes originales con 
              <strong className="text-blue-600"> envío gratis a toda la isla</strong>
            </p>
            <div className="flex flex-col sm:flex-row gap-4">

              <button className="from-bg-blue-200 to bg-pink-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-blue-700 transition-all duration-300 shadow-lg">
                Ver Ofertas del Día
              </button>
              <button className="border-2 border-pink-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-blue-600 hover:text-white transition-all duration-300">
                Catálogo Completo
              </button>
            </div>
          </div>


<div className="relative flex justify-end">
  {/* Primer div - imagen de fondo */}
  <div className="relative">
  <a href="/tu-pagina-de-destino">
    <img 
      src="https://images.unsplash.com/photo-1541643600914-78b084683601?w=500&h=600&fit=crop" 
      alt="Perfumes Premium"
       className="rounded-2xl shadow-2xl h-50 w-40 
               transition duration-300 ease-in-out 
               hover:opacity-80 hover:scale-105"
    />

    </a>
    <div className="absolute -top-4 -right-4 bg-red-500 text-white p-3 rounded-full">
      <span className="font-bold">-30%</span>
    </div>
  </div>


  <div className="relative">
  <a href="/tu-pagina-de-destino">
    <img 
       src="./assets/p2.png" 
      alt="Perfumes Premium"
      className="rounded-2xl shadow-2xl h-50 w-40 
               transition duration-300 ease-in-out 
               hover:opacity-80 hover:scale-105"
    />
    </a>
    <div className="absolute -top-4 -right-4 bg-red-500 text-white p-3 rounded-full">
      <span className="font-bold">-30%</span>
    </div>
  </div>






  {/* Segundo div - imagen superpuesta */}
  
  <div className="absolute top-8 -left-2 z-10" >
<a href="/tu-pagina-de-destino">
  <img
    src="./assets/p1.png"
    alt="Perfumes Premium"
    className="rounded-2xl shadow-2xl h-50 w-40 
               transition duration-300 ease-in-out 
               hover:opacity-80 hover:scale-105" // <-- AQUÍ ESTÁ LA MAGIA
  />
</a>

    <div className="absolute -top-4 -right-4 bg-red-500 text-white p-3 rounded-full">
      <span className="font-bold">-30%</span>
    </div>

  </div>

</div>







        </div>
      </div>
    </section>
       
 
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-[calc(100%-13rem)] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[calc(100%-30rem)]"
        >
          <div style={{ clipPath: 'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
            }}
            className="relative left-[calc(50%+3rem)] aspect-1155/578 w-144.5 -translate-x-1/2 bg-linear-to-tr  opacity-30 sm:left-[calc(50%+36rem)] sm:w-288.75" />




        </div>
      </div>
      </div>




</>

  )
}

export default BodyComponent


