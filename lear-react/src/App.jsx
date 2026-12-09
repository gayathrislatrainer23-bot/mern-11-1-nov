import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import BoxModel from './components/BoxModel'
import StudentList from './components/StudentList'
import VegetableList from './components/VegetableList'
import Home from './pages/Home'
import UserCheck from './components/UserCheck'
import Counter from './components/Counter'
import Message from './components/Message'
import Profile from './pages/Profile'

function App() {
let age = 34
// arr =['arun']
// object = {

// }
  return (
<div className="">
  {/* <BoxModel userAge={age}/> */}
  {/* <StudentList/> */}
  {/* <VegetableList/> */}
  {/* <Home/> */}
  {/* <UserCheck/>
  <Counter/> */}
  {/* <Message/> */}
  <Profile/>
  {/* <></> */}
</div>


  )
}

export default App
