import React from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
  return (
<nav>
    <Link to={'/'}>HOME</Link>
    <Link to={'/login'}>login</Link>
    <Link to={'/profile'}>profile</Link>
</nav>
  )
}

export default Navbar