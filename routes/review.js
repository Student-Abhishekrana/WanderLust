const express = require("express");
const router = express.Router({ mergeParams: true });
const Listing = require("../models/listing");
const { reviewSchema } = require("../joiSchema");

const wrapAsync = require("../utils/wrapAsync");
const Review = require("../models/review");
const ExpressError = require("../utils/ExpressError");

const {
  validationReview,
  isLoggedIn,
  isReviewAuthor,
} = require("../middleware");

const reviewController = require("../Controllers/reviews");
//Reviews
router.post(
  "/",
  isLoggedIn,
  validationReview,
  wrapAsync(reviewController.postReview)
);

//Delete Review route

router.delete(
  "/:reviewId",
  isLoggedIn,
  isReviewAuthor,
  wrapAsync(reviewController.destroyReview)
);

module.exports = router;
