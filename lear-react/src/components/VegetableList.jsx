import React from 'react'

function VegetableList({vegetables}) {
  return (
    <div>
              <table>
                <thead>

        <tr>

     <th>name</th>
      <th>color</th>
      <th>price</th>

</tr>
                </thead>

<tbody>

{
    vegetables.map((vegetable,i)=>(
        <tr key={i}>
<td >{vegetable.name}</td>
<td>{vegetable.color}</td>
<td>{vegetable.price}</td>
        </tr>
    ))
}

</tbody>



      </table>
    </div>
  )
}

export default VegetableList


