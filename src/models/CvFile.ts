import mongoose from 'mongoose';

const CvFileSchema = new mongoose.Schema({
  data: { type: Buffer, required: true },
  fileName: { type: String, default: 'cv.pdf' },
  size: { type: Number, default: 0 },
}, {
  timestamps: true
});

export default mongoose.models.CvFile || mongoose.model('CvFile', CvFileSchema);
