import mongoose from "mongoose";
const websiteAnalysisSchema = new mongoose.Schema({
  college_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "College",
    required: true,
  },
  website_url: { type: String },
  seo_score: { type: Number },
  usability_score: { type: Number },
  page_speed: { type: Number },
  content_completeness: { type: Number },
  last_checked: { type: Date, default: Date.now },
});
export default mongoose.model("WebsiteAnalysis", websiteAnalysisSchema);
