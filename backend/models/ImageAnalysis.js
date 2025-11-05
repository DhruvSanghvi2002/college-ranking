import mongoose from "mongoose";
const imageAnalysisSchema = new mongoose.Schema({
  college_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "College",
    required: true,
  },
  image_url: { type: String },
  aesthethic_score: { type: Number },
  cleanliness_score: { type: Number },
  infra_score: { type: Number },
  comments: { type: String },
});
export default mongoose.model("ImageAnalysis", imageAnalysisSchema);
