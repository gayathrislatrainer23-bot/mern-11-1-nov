import React, { useState } from 'react'

function Message() {
    let [ msg,setMsg ]= useState('')
  return (
    <div>
        <p>{msg}</p>
        <input type="text" value={msg} onChange={(e)=>setMsg(e.target.value)}  />
        <button onClick={()=> setMsg('clicked')}>click</button>
    </div>
  )
}

export default Message