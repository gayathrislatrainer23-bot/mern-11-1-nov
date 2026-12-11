import { useState } from 'react'

import './App.css'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import ProfilePage from './pages/Profilepage'
import Navbar from './components/Navbar'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Notfound from './pages/Notfound'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
<BrowserRouter>
<Navbar/>
<Routes>
  <Route path='/'   element={<HomePage/>}   />
  <Route path='login'   element={<LoginPage/>}   />
  <Route path='profile'   element={<ProfilePage/>}   />
  <Route path='*'   element={<Notfound/>}   />
</Routes>
</BrowserRouter>
    </>
  )
}

export default App
  //   <Navbar/>
  // <HomePage/>
  // <LoginPage/>
  // <ProfilePage/>