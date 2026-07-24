import express from 'express';
import bcrypt from 'bcrypt';
import multer from 'multer';
import path from 'path';
import Teacher from '../models/Teacher.js';
import Student from '../models/Student.js';
import Exam from '../models/Exam.js';
import Question from '../models/Question.js';

const router = express.Router();

// Multer setup for image uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`)
});
const upload = multer({ storage });

// Teacher Login
router.post('/login', async (req, res) => {
  const { teacherId, password } = req.body;
  try {
    const teacher = await Teacher.findOne({ teacherId });
    if (!teacher) return res.status(401).json({ message: 'Invalid credentials' });

    const isMatch = await bcrypt.compare(password, teacher.password);
    if (!isMatch && password !== teacher.password) return res.status(401).json({ message: 'Invalid credentials' });

    res.json({ message: 'Login successful', teacher: { teacherId: teacher.teacherId, name: teacher.name } });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Profile
router.get('/profile/:teacherId', async (req, res) => {
  try {
    const teacher = await Teacher.findOne({ teacherId: req.params.teacherId }).select('-password');
    if (!teacher) return res.status(404).json({ message: 'Teacher not found' });
    res.json(teacher);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.put('/profile-image', upload.single('profileImage'), async (req, res) => {
  try {
    const { teacherId } = req.body;
    if (!req.file) return res.status(400).json({ message: 'No file uploaded' });

    const imageUrl = `/uploads/${req.file.filename}`;
    await Teacher.findOneAndUpdate({ teacherId }, { profileImage: imageUrl });
    res.json({ message: 'Image updated', imageUrl });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Dashboard Counts
router.get('/students/count', async (req, res) => {
  try {
    const count = await Student.countDocuments();
    res.json({ count });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/exams/upcoming/count', async (req, res) => {
  try {
    const count = await Exam.countDocuments({ status: 'Scheduled' });
    res.json({ count });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/exams/scheduled/count', async (req, res) => {
  try {
    const count = await Exam.countDocuments(); // Or adjust logic for "scheduled" vs "upcoming"
    res.json({ count });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Students
router.post('/student', async (req, res) => {
  try {
    const { studentId, name, email, course, phone, enrollmentYear, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const student = new Student({ studentId, name, email, course, phone, enrollmentYear, password: hashedPassword });
    await student.save();
    res.status(201).json(student);
  } catch (err) {
    res.status(400).json({ message: 'Error adding student', error: err.message });
  }
});

router.get('/students', async (req, res) => {
  try {
    const students = await Student.find().select('-password');
    res.json(students);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Exams
router.post('/exam', async (req, res) => {
  try {
    const exam = new Exam(req.body);
    await exam.save();
    res.status(201).json(exam);
  } catch (err) {
    res.status(400).json({ message: 'Error creating exam', error: err.message });
  }
});

router.post('/exam/:id/questions', async (req, res) => {
  try {
    const { questions } = req.body;
    const examId = req.params.id;

    // Attach examId to all questions
    const questionsToInsert = questions.map(q => ({ ...q, examId }));
    await Question.insertMany(questionsToInsert);
    
    res.status(201).json({ message: 'Questions added successfully' });
  } catch (err) {
    res.status(400).json({ message: 'Error adding questions', error: err.message });
  }
});

router.get('/exams/upcoming', async (req, res) => {
  try {
    const exams = await Exam.find({ status: 'Scheduled' });
    res.json(exams);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
