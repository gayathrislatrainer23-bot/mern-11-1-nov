import express from 'express'
import* as  studentController from '../controllers/studentsController.js'
const router = express.Router()

console.log('routes')
router.get('/all_students', studentController.getAllStudents)
router.post('/create_student', studentController.createStudent)


export default router;