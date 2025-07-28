import mongoose from 'mongoose';

const BioSchema = new mongoose.Schema({
  content: {
    type: String,
    required: true,
    default: `I am a PhD candidate in Sociology at Carleton University, with research interests in Palestine-Israel, genocide studies, political economy, and settler colonialism. I anticipate completing my dissertation by the end of 2025. My work focuses on the ongoing genocide in the Gaza Strip and the role of Israeli settler violence in transforming Palestinian society.

My dissertation, titled Relational Sociology: Genocide and Settler Colonialism in Gaza, draws on in-depth interviews with genocide survivors from Gaza. It examines settler violence through the lenses of relational sociology and Indigenous epistemologies, particularly oral histories, to both analyze the nature of destruction and explore possibilities for justice and co-resistance.

The empirical chapters investigate:
• The social destruction caused by genocide, using the theoretical frameworks of Norbert Elias, Martin Shaw, and Christopher Powell.
• The use of forced displacement, starvation, and mass killing as key techniques of genocidal warfare.
• Acts of Palestinian resistance, including the vital role of women in sustaining public Sumud (steadfastness).

The final chapter explores how relational sociology can offer tools to reimagine alternative futures, grounded in solidarity and shared struggle with other Indigenous communities globally.

I have published an article based on this theoretical approach in Critical Sociology, and previously published in the International Journal of Human Rights, alongside co-authored pieces and others currently under review.`
  },
  researchFocus: {
    type: String,
    required: true,
    default: `The social destruction caused by genocide, using the theoretical frameworks of Norbert Elias, Martin Shaw, and Christopher Powell.

The use of forced displacement, starvation, and mass killing as key techniques of genocidal warfare.

Acts of Palestinian resistance, including the vital role of women in sustaining public Sumud (steadfastness).

How relational sociology can offer tools to reimagine alternative futures, grounded in solidarity and shared struggle with other Indigenous communities globally.`
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

export default mongoose.models.Bio || mongoose.model('Bio', BioSchema); 