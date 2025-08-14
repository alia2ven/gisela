

import React from 'react'
import BodyComponent from '../Components/BodyComponent'
import HeaderComponent from '../Components/HeaderComponent'
import Bannerofertas from '../Components/Banners/BannerofertasComponent.jsx';
import Bannercartas from '../Components/Banners/BannercartasComponent.jsx';
import CategoriasComponent from '../Components/CategoriasComponent.jsx';
import ServiciosComponent from '../Components/ServiciosComponent.jsx';
import ProductosComponent from '../Components/ProductosComponent.jsx';
import SuscripcionesComponent from '../Components/SuscripcionesComponent.jsx';
import TiendasComponent from '../Components/TiendasComponent.jsx';

function Home() {
  return (
    <div>
      <Bannerofertas />
 <HeaderComponent />

 {/*<Bannercartas />*/} 

    {/*<AvatarComponent />  */}
      <BodyComponent />

      <CategoriasComponent />
      <ServiciosComponent />
      <ProductosComponent />
      <SuscripcionesComponent />
      <TiendasComponent />


                 </div>
  )
}

export default Home

{/*
          También podemos tener
          comentarios multilínea
      */}
