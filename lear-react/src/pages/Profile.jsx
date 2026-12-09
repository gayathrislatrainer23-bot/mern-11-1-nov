import React, { useEffect, useState } from 'react'

function Profile() {
  const [msg,setMsg]= useState('')
  const [name,setname]= useState('')
   let currentDate =new Date()
   let birthday =new Date('2026-12-8')
    // useEffect(()=>{
    //   console.log('this runs every render')
    // })
    //     useEffect(()=>{
    //   console.log('this runs inital render only')
    // },[])
          useEffect(()=>{
      console.log('this runs inital render and msg update also')
      // console.log(currentDate)
      console.log(birthday.getDate())
    },[msg,name])
  return (
    <div>
{msg}
<input type="text" value={msg} onChange={(e)=> setMsg(e.target.value)} placeholder='msg' />
<input type="text" value={name} onChange={(e)=> setname(e.target.value)}  placeholder='name'/>
    </div>
  )
}

export default Profile