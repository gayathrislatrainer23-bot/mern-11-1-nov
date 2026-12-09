import React, { useState } from 'react'

function UserCheck() {
    // let isLoggedIn = false;
    const [isLoggedIn,setIsloggedIn]= useState(false)
  return (
    <div>
        <button onClick={()=>setIsloggedIn(!isLoggedIn)}>login</button>
        {
            isLoggedIn ?   'WELCOME BACK!'  :'PLEASE LOGIN'
        }

    </div>
  )
}

export default UserCheck