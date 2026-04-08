import Business from "../models/business.js";
import Review from "../models/review.js";
import User from "../models/user.js";
import { fetchReviews } from "../utils/fetchReviews.js";
import mongoose from "mongoose";


export const create = async (req, res) => {
    
    const { businessId, name, address, rating, ratingUserCount } = req.body;
    
    try {
        let business = await Business.findOne({ businessId });

        if (business) {
            return res.status(400).json({
                message: "Business with this ID already exists."
            })
        } 

        const user = await User.findOne({ _id: req.user._id });

        business = await Business.create({
            businessId,
            name,
            address,
            rating,
            ratingUserCount
        });

        user.business = business._id;
        await user.save();

        await fetchReviews(businessId);

        res.status(200).json({ ...business, message: "Business registered successfully, first reviews are added!" });
        
    } catch (err) {
        console.log(err)
        res.status(500).json({ 
            message: "Something went wrong. Server issue."
        })
    }
}

export const getReviews = async (req, res) => {
    try {
        const businessId = req.params.id;

        const business = await Business.findById({ _id: businessId });

        if (!business) {
            return res.status(404).json({
                message: "Business not found."
            })
        }

        const reviews = await Review.find({ business: businessId });
        
        if (!reviews) {
            return res.status(404).json({
                message: "Business does not have saved reviews."
            })
        }

        res.status(200).json({
            business,
            reviews
        })

    } catch (err) {
        console.log(err)
        res.status(500).json({
            message: 'Something went wrong. Server issue.'
        })
    }


}