import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Homepage from './Components/Homepage'
import Cartpage from './Components/Cartpage'
import Orderpage from './Components/Orderpage'
import Loginpage from './Components/Loginpage'
import Newproduct from './Components/newProduct'
import Editpage from './Components/Editpage'
import MainPage from './Components/MainPage'
import Viewproduct from './Components/Viewproduct'
import Productedit from './Components/Productedit'

export default function App() {
  return (
    <Routes>
      <Route path='/' element={<MainPage />} />
      {/* <Route path="/homepage" element={<Homepage />} /> */}
      <Route path='/cartpage' element={<Cartpage />} />
      <Route path='/orderpage' element={<Orderpage />} />
      <Route path='/loginpage' element={<Loginpage />} />
      <Route path='/Newproduct' element={<Newproduct />} />
      <Route path='/viewproduct' element={<Viewproduct/>}/>
      <Route path='/editpage' element={<Editpage />} />
      <Route path='/productedit/:id' element={<Productedit />} />
    </Routes>
  )
}
