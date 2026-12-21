nodejs 3 types of modules

1. core modules --> built in  -->http,fs,path,os,.....
2. local modules --> custumes modules  
3. third party modules: --> installed  via npm    express, mongoose

<!-- local modules -->
<!-- commonjs.    -->
module.exports = {} ---> require()
<!-- es6js -->
export {}  ===> import {}  '....'
export default  name  ===> import name 

<!-- 17/12/2026 -->
<!-- http -->
HTTP  --> HTPERTEXT TRANSFER PROTOCAL
---> It is a set of rules used communicate b/w two system

nodejs - http module

node server.js

http.createServer ---> crteate http server
server.lisern     ---> start a server
req--->client req info
res --> to send response from server
res.write--> res write
res.end --> end response

http req method
----------------
get --> retrive data 
post --> sent or create data
put --> update entire data
patch --> update partial data
delete--> delete the data


http status code

200   ok
201   created
400    bad request
401    unauthorized 
403    forbidden  // admin page can't acces normAL USER
404 -- not found
500     server error

<!-- 18/12/2026 -->
json.strify()  ---. OBJECT TO STRING
'{
    name : ''
    age  : ''
}'
obj=jason.parse(data)---> STRING TO  OBJECT 


middleware
1.Application-level
   app.use()
    logger()
2. Route-level   
   router.use()
3. build in middleware
     express.json()
     express.path()
     express.static()
4.  third party middleware
         jwt
         cor
         multer
         <!-- helmet  -->
         cookies -->

 5. Error        





 