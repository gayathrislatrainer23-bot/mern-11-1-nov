import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function LoginPage() {
const [email,setEmail] = useState('')
const [password,setPassword] = useState('')
const [msg,setmsg] = useState('')
let navigate    = useNavigate()
const handleSubmit = async (e)=>{
  e.preventDefault()
  try{
    const res = await  axios
                       .post('https://jsonplaceholder.typicode.com/users',{email:email,password:password})
    console.log(res)
    if(res.data.email === 'gayathri.a1804@gmail.com'){
     navigate('/profile')
    }else{
setmsg('your not registered')
    }
  }catch(err){
    console.log('err')
    console.log(err)

  }

}
  return (
    <div>
      <h1>LOGIN PAGE</h1>
      <form onSubmit={handleSubmit}>
        <div className="">

        <input type="email" placeholder='email'  value={email}  onChange={(e)=> setEmail(e.target.value)}/>
        </div>
        <div className="">

        <input type="password" placeholder='password' value={password} onChange={(e)=> setPassword(e.target.value)} />
        </div>
        <button type='submit'>Login</button>
      </form>
<p>{msg}</p>
    </div>
  )
}

export default LoginPage
