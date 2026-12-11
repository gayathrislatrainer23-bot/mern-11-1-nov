import axios from 'axios'
import React, { useEffect, useState } from 'react'

function ProfilePage() {
  let user_demo = {
    name: 'Anu',
    age: 25,
    email : 'anu@gmail.com'
  }
  const [user,setUser]= useState({} )
  useEffect(()=>{

    axios.get('https://jsonplaceholder.typicode.com/users/1')
         .then((res)=>{
          //  console.log(res.data)
           setUser(res.data)
          
         })
         .catch((err)=>console.log(err))
  },[])

 console.log(user,'user')
  return (
    <div>
<h1>{user.name}</h1>
<p>{user.age}</p>
<p>{user.email}</p>
    </div>
  )
}

export default ProfilePage