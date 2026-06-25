import { useState } from 'react'
import Navbar from './components/NavBar'
import BodyMain from './components/BodyMain.tsx'
import ContentMain from './components/ContentMain.tsx'
import CartProducts from './components/CartProducts.tsx'
import CartDetails from './components/CartDetails.tsx'

function App() {

  return (
    <>
     <Navbar /> 
    <BodyMain/>
    <ContentMain/>
    <CartProducts/>
    <CartDetails/>
      </>
  )
}

export default App
