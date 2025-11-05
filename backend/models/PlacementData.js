import mongoose from "mongoose";
const placementDataSchema = new mongoose.Schema({
  college_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "College",
    required: true,
  },
  year: { type: Number },
  avg_package: { type: Number },
  highest_package: { type: Number },
  companies_visited: { type: Number },
  inflation_flag: { type: Boolean, default: false },
  inflation_confidence: { type: Number },
  placement_review_source: { type: [String] },
});
export default mongoose.model("PlacementData", placementDataSchema);
