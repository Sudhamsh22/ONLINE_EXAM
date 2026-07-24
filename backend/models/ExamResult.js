import mongoose from 'mongoose';

const examResultSchema = new mongoose.Schema({
  studentId: {
    type: String,
    required: true
  },
  examId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Exam',
    required: true
  },
  score: {
    type: Number,
    required: true
  },
  totalMarks: {
    type: Number,
    required: true
  },
  dateTaken: {
    type: Date,
    default: Date.now
  }
}, { timestamps: true });

const ExamResult = mongoose.model('ExamResult', examResultSchema);
export default ExamResult;
