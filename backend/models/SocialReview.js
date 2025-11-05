import mongoose from "mongoose";
const socialReviewSchema = new mongoose.Schema({
  college_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "College",
    required: true,
  },
  platform: {
    type: String,
    enum: ["Reddit", "Quora", "Twitter", "Linkedin", "Other"],
  },
  review_text: { type: String },
  sentiment_score: { type: Number, min: -1, max: 1 },
  author: { type: String },
  date_posted: { type: Date },
  review_url: { type: String },
});
export default mongoose.model("SocialReview", socialReviewSchema);
