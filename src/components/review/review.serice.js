import ReviewModel from './Review.model.js'
import * as factory from '../handlers/handel.factory.js'


//to add new Reviews
export const createReview = factory.createOne(ReviewModel)


// to get all Reviews
export const getallReview=factory.getall(ReviewModel)

// to get specific Reviews
export const getReview=factory.getbyid(ReviewModel)

// to update specific Reviews
export const updateReviews=factory.Updateone(ReviewModel)



// to delete specific Reviews
export const deleteReview=factory.deleteone(ReviewModel)
