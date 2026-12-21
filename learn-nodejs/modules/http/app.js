// const http = require('http')
import http from 'http';

            const server = http.createServer((req,res)=>{
         if(req.url === '/about'){
            res.end('about')
         }else if(req.url === '/contact'){
                res.end('contact') 
         }else{
                res.end('home') 
         }

            })
server.listen(5000,()=>{
    console.log(`SERVER IS RUUNING ${5000}`)
})        