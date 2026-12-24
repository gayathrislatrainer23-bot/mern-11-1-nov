import mongoose from "mongoose";

           const studentSchema = new mongoose.Schema({

            // string+ required+length+trim
            name :{
                type: String,
                required: [true,'Name is required'],
                minlength:[3,'minimum 3 letters are required'],
                maxlength: 100,
                // match :
                trim : true

            },
            // email: {
            //     type: String,
            //     // required: true,
            //     unique: true,
            //     trim: true
            // },
            age :{
                type:Number,
                required:true,
                min: 18,
                max:40
            },
            gender:{
                type: String,
                // required: true,
                enum:['male','female','others']
            },
            course:{
                type: String,
                default: 'Mern stack'
            },
            isActive: {
                type: Boolean,
                default: true
            },
            // custom validation
            skills:{
             type : [String],
             default :[],
             validate :{
                validator:(value)=>value.length <=15,message: 'maximaum 15 skills allowed'
         
             },
            },
            // select : false
            password : {
                type:String,
                // required:true,
                minlength:3,
                select: false

            }

           },{timestamps:true})

     const Student = mongoose.model('Student',studentSchema)

export default  Student;