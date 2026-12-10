import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Sidebar from './components/Sidebar/Sidebar'
import Header from './components/Header/Header'
import Home from './pages/Home/Home'
import Favorites from './pages/Favorites/Favorites'
import HotelDetails from './pages/HotelDetails/HotelDetails'
import Booking from './pages/Booking/Booking'
import MyBooking from './pages/MyBookings/MyBookings'
import SearchResults from './pages/SearchResults/SearchResults'
import RoomDetails from './pages/RoomDetails/RoomDetails'
import BookingConfirmation from './pages/BookingConfirmation/BookingConfirmation'
import Explore from './pages/Explore/Explore'
import Hotels from './pages/Hotels/Hotels'
import MyTrips from './pages/MyTrips/MyTrips'
import Offers from './pages/Offers/Offers'
import Settings from './pages/Settings/Settings'
import Help from './pages/Help/Help'
import './App.css'

function App() {
  const [isSidebarOpen, setIsSideabrIOpen] = useState(false)

  const closeSidebar = () => setIsSideabrIOpen(false)

  return (
    <BrowserRouter basename='/HotelBook'>
    <div className='app'>

      <Sidebar isOpen={isSidebarOpen} onClose={closeSidebar}/>

      <div className='app-content'>
        <Header onMenuClick={() => setIsSideabrIOpen(true)}/>

      <Routes>
      <Route path='/' element={<Home />}/>
      <Route path='/buscar' element={<SearchResults />}/>
      <Route path='/favoritos' element={<Favorites />}/>
      <Route path='/hoteis/:id' element={<HotelDetails />}/>
      <Route path='/reservar/:id' element={<Booking />}/>
      <Route path='/minhas-reservas' element={<MyBooking />}/>
      <Route path='/quartos/:id' element={<RoomDetails />}/>
      <Route path='/reserva-confirmada/:bookingId' element={<BookingConfirmation />}/>
      <Route path='/explorar' element={<Explore />}/>
      <Route path='/hoteis' element={<Hotels />}/>
      <Route path='/minhas-viagens' element={<MyTrips />}/>
      <Route path='/ofertas' element={<Offers />}/>
      <Route path='/configuracoes' element={<Settings />}/>
      <Route path='/ajuda' element={<Help />}/>
      </Routes>
      </div>
    </div>
    </BrowserRouter>
  )
}

export default App