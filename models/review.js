import mongoose from "mongoose";

const ReviewSchema = new mongoose.Schema({
    business: { type: mongoose.Schema.Types.ObjectId, ref: "Business", required: true },
    rating: {
        type: Number,
        required: true
    }, 
    text: {
        type: String,
        required: true
    },
    authorName: {
        type: String,
        required: true
    },
    authorAvatar: {
        type: String
    },
    publishTime: {
        type: Date
    },
    relativePublishTime: {
        type: String
    }, 
    googleLink: {
        type: String,
        unique: true
    }
})

const Review = mongoose.model("Review", ReviewSchema);
export default Review;