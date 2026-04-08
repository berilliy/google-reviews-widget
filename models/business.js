import mongoose from "mongoose";

const BusinessSchema = new mongoose.Schema({
    businessId: {
        type: String,
        required: true,
        unique: true
    }, 
    name: {
        type: String,
        required: true
    },
    address: {
        type: String,
    },
    rating: {
        type: Number,
    },
    ratingUserCount: {
        type: Number,
    }
}, {
    timestamps: true
})

const Business = mongoose.model("Business", BusinessSchema);
export default Business;