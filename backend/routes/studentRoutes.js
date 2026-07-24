import express from 'express';
import bcrypt from 'bcrypt';
import Student from '../models/Student.js';
import Exam from '../models/Exam.js';
import Question from '../models/Question.js';
import ExamResult from '../models/ExamResult.js';

const router = express.Router();

// Student Login
router.post('/login', async (req, res) => {
  const { studentId, password } = req.body;
  try {
    const student = await Student.findOne({ studentId });
    if (!student) return res.status(401).json({ message: 'Invalid credentials' });

    const isMatch = await bcrypt.compare(password, student.password);
    if (!isMatch && password !== student.password) return res.status(401).json({ message: 'Invalid credentials' });

    res.json({ message: 'Login successful', student: { studentId: student.studentId, name: student.name } });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Profile
router.get('/profile/:studentId', async (req, res) => {
  try {
    const student = await Student.findOne({ studentId: req.params.studentId }).select('-password');
    if (!student) return res.status(404).json({ message: 'Student not found' });
    res.json(student);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Dashboard Counts
router.get('/dashboard-counts/:studentId', async (req, res) => {
  try {
    const upcomingExamsCount = await Exam.countDocuments({ status: 'Scheduled' });
    const examsTakenCount = await ExamResult.countDocuments({ studentId: req.params.studentId });
    
    res.json({ 
      upcomingExams: upcomingExamsCount, 
      examsTaken: examsTakenCount 
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Upcoming Exams (and questions if the student starts it)
// For simplicity, we send questions along with the exam details. In a real app, questions might only be fetched when the exam starts.
router.get('/exams/upcoming', async (req, res) => {
  try {
    const exams = await Exam.find({ status: 'Scheduled' });
    
    // Fetch questions for each exam
    const examsWithQuestions = await Promise.all(exams.map(async (exam) => {
      const questions = await Question.find({ examId: exam._id });
      // Don't send correctOption to the frontend
      const sanitizedQuestions = questions.map(q => ({
        _id: q._id,
        questionText: q.questionText,
        options: q.options,
        marks: q.marks
      }));
      return { ...exam._doc, questions: sanitizedQuestions };
    }));

    res.json(examsWithQuestions);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Submit Exam
router.post('/:studentId/exam/:examId/submit', async (req, res) => {
  try {
    const { answers } = req.body; // format: { questionId: "selectedOption" }
    const { studentId, examId } = req.params;

    const questions = await Question.find({ examId });
    
    let score = 0;
    let totalMarks = 0;

    questions.forEach(q => {
      totalMarks += q.marks;
      if (answers[q._id] === q.correctOption) {
        score += q.marks;
      }
    });

    const result = new ExamResult({
      studentId,
      examId,
      score,
      totalMarks
    });

    await result.save();
    res.status(201).json({ message: 'Exam submitted successfully', score, totalMarks });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Results
router.get('/results/:studentId', async (req, res) => {
  try {
    const results = await ExamResult.find({ studentId: req.params.studentId }).populate('examId');
    res.json(results);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
