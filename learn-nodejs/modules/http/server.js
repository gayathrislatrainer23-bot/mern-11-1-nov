// const http = require('http')
import http from 'http';

            const server = http.createServer((req,res)=>{
                // console.log(req.body)
            res.writeHead(200,{
                'msg': 'hello'
                
            })
             res.write('this is nodejs backend')   

             res.end()
            })
server.listen(5000,()=>{
    console.log(`SERVER IS RUUNING ${5000}`)
})        