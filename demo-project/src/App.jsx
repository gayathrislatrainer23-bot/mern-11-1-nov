import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import ProfilePage from './pages/Profilepage'
import Navbar from './components/Navbar'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
<BrowserRouter>
<Navbar/>
<Routes>
  <Route path='home'   element={<HomePage/>}   />
  <Route path='login'   element={<LoginPage/>}   />
  <Route path='profile'   element={<ProfilePage/>}   />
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