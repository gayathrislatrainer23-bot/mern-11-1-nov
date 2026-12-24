import  Student  from '../models/studentModel.js'

// get all students
// console.log('controller')

 export  const  getAllStudents =  (req,res,next)=>{

    res.json({
        msg : 'you created a symple api'
    })

}

export const  createStudent =async  (req,res,next)=>{
console.log(req.body)
// const{name,age,course}=req.body

const data=await Student.create(req.body)
console.log(data)

res.status(201).json({
    message: 'created successfully'
})
}