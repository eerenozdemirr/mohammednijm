import mongoose from 'mongoose';

const PhotoFileSchema = new mongoose.Schema({
  data: { type: Buffer, required: true },
  contentType: { type: String, required: true },
  size: { type: Number, default: 0 },
}, {
  timestamps: true
});

export default mongoose.models.PhotoFile || mongoose.model('PhotoFile', PhotoFileSchema);
