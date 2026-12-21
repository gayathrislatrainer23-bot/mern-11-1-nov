import  express from 'express'
const app = express()

// middleware
app.use(express.json())



app.listen(5000,()=>{
    console.log(`   server is running on the port 5000`)
})