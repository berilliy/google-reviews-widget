import dotenv from 'dotenv'
import Business from '../models/business.js'
import Review from '../models/review.js'

dotenv.config()

export async function fetchReviews(businessId) {
    const response = await fetch(`https://places.googleapis.com/v1/places/${businessId}?fields=id,reviews&key=${process.env.GOOGLE_MAPS_API}&languageCode=en`)
    const data = await response.json()
    const reviews = data.reviews

    let business = await Business.findOne({ businessId });

    if(!business) {
      return res.status(404).json({ ...business, message: "Business not found." });
    }

    reviews.forEach( async (rev) => {
      try {
        const { rating, publishTime, relativePublishTimeDescription, googleMapsUri} = rev
        let review = await Review.findOne({ googleLink: googleMapsUri })

        if (review) {
            return
        }

        review = await Review.create({
          business: business._id,
          rating,
          text: rev.text.text,
          authorName: rev.authorAttribution.displayName,
          authorAvatar: rev.authorAttribution.photoUri,
          publishTime,
          relativePublishTime: relativePublishTimeDescription,
          googleLink: googleMapsUri
        });

        console.log(review)

        return 
      } catch (err) {
        console.log(err)
      }
    });

    return
}

export const ensureAuthenticated = (req, res, next) => {
    if (req.isAuthenticated()) {
      return next();
    }
    res.status(400).json({ message: "Unauthorized. Please log in." });
  };