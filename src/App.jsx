import { useState } from 'react'
import Navbar from './Component/Navbar/Navbar'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Shop from './Page/Shop'
import Product from './Page/Product'
import Shopcetegory from './Page/shopcetegory'
import Card from './Page/card'
import Loginsigup from './Page/loginsigup'
// import 'bootstrap/dist/css/bootstrap.min.css';

function App(){


  return (
    <div>
     <BrowserRouter>
     <Navbar/>

     <Routes>
      <Route path='/' element={<Shop/>}/>
      <Route path='/men' element={<Shopcetegory/>}/>
      <Route path='/women' element={<Shopcetegory/>}/>
      <Route path='/kids' element={<Shopcetegory/>}/>

      <Route path='/product:productId' element={<Product/>}/>
     
      <Route path='/card' element={<Card/>}/>
      <Route path='/login' element={<Loginsigup/>}/>


     </Routes>
     </BrowserRouter>
    </div>
  )
}


export default App