import mongoose from "mongoose";
const professorSchema = new mongoose.Schema({
  college_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "College",
    required: true,
  },
  name: { type: String },
  designation: { type: String },
  education: { type: Number },
  research_score: { type: Number },
  num_publications: { type: Number },
  profile_url: { type: String },
});
export default mongoose.model("Professor", professorSchema);
