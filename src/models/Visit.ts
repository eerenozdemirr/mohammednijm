import mongoose from 'mongoose';

const VisitSchema = new mongoose.Schema({
  key: {
    type: String,
    required: true,
    unique: true,
    default: 'site'
  },
  count: {
    type: Number,
    required: true,
    default: 0,
    min: 0
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

export default mongoose.models.Visit || mongoose.model('Visit', VisitSchema);
