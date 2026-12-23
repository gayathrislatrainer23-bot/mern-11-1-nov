import  express from 'express'
import studentsRoutes from './routes/studentsRoutes.js'
import connectDB from './config/db.js'
const app = express()

// dataBase connection
connectDB()

// middleware
app.use(express.json())

console.log('server')
// routes
app.use('/students',studentsRoutes)


app.listen(5000,()=>{
    console.log(`   server is running on the port 5000`)
})