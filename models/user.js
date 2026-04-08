import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
    googleId: {
        type: String,
        default: null
    },
    email: {
        type: String,
        unique: true,
        required: true
    },
    password: { type: String },

    displayName: { type: String },  
    
    business: { type: mongoose.Schema.Types.ObjectId, ref: "Business", default: null }, 
}, {
    timestamps: true
});

const User = mongoose.model("User", UserSchema);
export default User;