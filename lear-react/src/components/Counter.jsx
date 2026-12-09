import React, { useState } from 'react'

function Counter() {
   const [count,setCount] = useState(0)
   const increment = ()=>{
    if (count < 10)
    setCount(count+1)
   }
   const decrement =()=>{
    if (count > 0)
        setCount(count-1)
   }
  return (
    <div>
<button onClick={()=>increment()}>+</button>
{count}
<button onClick={()=>decrement()}>-</button>
<button onClick={()=>setCount(0)}>reset</button>
    </div>
  )
}
export default Counter