import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema({
  studentId: {
    type: String,
    required: true,
    unique: true
  },
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  course: {
    type: String
  },
  phone: {
    type: String
  },
  enrollmentYear: {
    type: String
  },
  password: {
    type: String,
    required: true
  },
  profileImage: {
    type: String,
    default: ''
  }
}, { timestamps: true });

const Student = mongoose.model('Student', studentSchema);
export default Student;
