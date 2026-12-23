
// get all students
// console.log('controller')

 export  const  getAllStudents =  (req,res,next)=>{

    res.json({
        msg : 'you created a symple api'
    })

}

export const  createStudent =  (req,res,next)=>{
console.log(req.body)
res.status(201).json({
    message: 'created successfully'
})
}