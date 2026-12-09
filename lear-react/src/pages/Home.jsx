import React from 'react'
import VegetableList from '../components/VegetableList'


export default function Home() {
   let  vegetables =[
  {
    name: "carrot",
    color:"orange",
    price: 30
  },
  {
   name: "potato",
   color: "brown",
   price: 20
  },
  {
   name: "tomato",
   color: "red",
   price: 20
  }
]
  return (
    <div>
        {/* <nav/> */}
        {/* side */}
        {/* table */}
        <VegetableList vegetables ={vegetables}/>
        
        
    </div>
  )
}
