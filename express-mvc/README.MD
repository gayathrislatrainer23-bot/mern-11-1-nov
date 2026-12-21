21/12/2026
express- is nodejs backend framework;

npim init  --->
package.json
  "type": "module",
start--> npm start
.gitignore -- > node_modules
readme.md

ctrl+j=terminal
npm i express
check with package.json 
  "dependencies": {
    "express": "^5.3.0"
  }
express installed
MVC--> MODEL . VIEW CONTROLLER
📁 Project Structure (MVC)
student-mvc/
│
├─ server.js           # Entry point
├─ config/
│   └─ db.js           # MongoDB connection
├─ controllers/
│   └─ studentController.js
├─ models/
│   └─ Student.js
├─ routes/
│   └─ studentRoutes.js
├─ middleware/
│   └─ errorHandler.js
└─ package.json
