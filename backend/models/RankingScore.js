import mongoose from "mongoose";
const rankingScoreSchema = new mongoose.Schema({
  college_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "College",
    required: true,
  },
  social_score: { type: Number },
  infra_score: { type: Number },
  website_score: { type: Number },
  placement_score: { type: Number },
  faculty_score: { type: Number },
  nirf_score: { type: Number },
  final_score: { type: Number },
  last_calculated: { type: Date, default: Date.now() },
});
export default mongoose.model("RankingScore", rankingScoreSchema);
