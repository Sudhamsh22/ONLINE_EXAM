import mongoose from 'mongoose';

const questionSchema = new mongoose.Schema({
  examId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Exam',
    required: true
  },
  questionText: {
    type: String,
    required: true
  },
  options: [{
    type: String,
    required: true
  }],
  correctOption: {
    type: String,
    required: true
  },
  marks: {
    type: Number,
    default: 1
  }
}, { timestamps: true });

const Question = mongoose.model('Question', questionSchema);
export default Question;
