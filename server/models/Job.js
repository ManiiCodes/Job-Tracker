import mongoose from 'mongoose';

const JobSchema = new mongoose.Schema({
  company: { type: String, required: true },
  title: { type: String, required: true },
  status: { type: String, default: 'Applied' },
  date: { type: String, default: new Date().toLocaleDateString() },
});

export default mongoose.model('Job', JobSchema);
