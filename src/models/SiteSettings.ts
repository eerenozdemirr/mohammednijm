import mongoose from 'mongoose';

const SiteSettingsSchema = new mongoose.Schema({
  siteName: { type: String },
  siteDescription: { type: String },
  fontFamily: { type: String },
  email: { type: String },
  linkedin: { type: String },
  twitter: { type: String },
  instagram: { type: String },
  navAbout: { type: String },
  navResearch: { type: String },
  navCv: { type: String },
  navContact: { type: String },
  researchFocusTitle: { type: String },
  researchTitle: { type: String },
  researchSubtitle: { type: String },
  contactTitle: { type: String },
  cvTitle: { type: String },
  cvDownloadText: { type: String },
}, {
  timestamps: true
});

export default mongoose.models.SiteSettings || mongoose.model('SiteSettings', SiteSettingsSchema);
