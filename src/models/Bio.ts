import mongoose from 'mongoose';

const BioSchema = new mongoose.Schema({
  content: {
    type: String,
    required: true,
    default: ''
  },
  researchFocus: {
    type: String,
    required: true,
    default: ''
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

export default mongoose.models.Bio || mongoose.model('Bio', BioSchema); 