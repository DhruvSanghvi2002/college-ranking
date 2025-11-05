import mongoose from "mongoose";
const collegeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  location: { type: String },
  nirf_rank: { type: Number },
  nirf_score: { type: Number },
  website_url: { type: String },
  founded_year: { type: Number },
  type: { type: String, enum: ["Private", "Public", "Deemed", "Autonomous"] },
  total_students: { type: Number },
  num_branches: { type: Number },
  last_updated: { type: Date, default: Date.now },
});
export default mongoose.model("College", collegeSchema);
