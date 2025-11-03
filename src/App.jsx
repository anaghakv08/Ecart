import './App.css'
import { Route, Routes } from 'react-router-dom'
import Home from './Pages/Home'
import Cart from './Pages/Cart'
import Wishlist from './Pages/Wishlist'
import Pnf from './Pages/Pnf'
import View from './Pages/View'
import Footer from './components/Footer'

function App() {


  return (
    <>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/cart' element={<Cart/> } />
        <Route path='/wishlist' element={<Wishlist/>} />
        <Route path='/:id/view' element={<View/>} />
        <Route path='/*' element={<Pnf/>}/>
      </Routes>
      <Footer/>
    </>
  )
}

export default App
