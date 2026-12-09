import React from 'react'

function StudentList() {
    let students = ['Anu', 'Manu']
  return (
    <div>
        <ul>
{
    students.map((student,i)=>
    (
            <li key={i}>{student}</li>
    ))
}
        </ul>
    </div>
  )
}

export default StudentList