import http from 'http'
import fs from 'fs'
   
const server= http.createServer((req,res)=>{

// read the data inside the file
    fs.readFile('./index.html',(err,data)=>{
      if(err){
console.log(err)
      }else{

          res.end(data)
      }
    })
// create new file if not exist,add the new data
 fs.appendFile('../index.html','<p> this is new added data</p>',(err)=>{
    // if(err) throw err
    if(err){
        console.log(err)
    }
 })

//   create new file if not exist,over write
fs.writeFile('./demo.txt','hello',(err)=>{
     if(err){
        console.log(err)
    }
})


})

server.listen(5000,()=>{
    console.log(`server running in 5000`)
})