const Listing = require("./models/listing");
const Review = require("./models/review");
const ExpressError = require("./utils/ExpressError");
const listingSchema = require("./joiSchema");
const { reviewSchema } = require("./joiSchema");

module.exports.isLoggedIn = (req, res, next) => {

  // console.log(req.originalUrl);
  // console.log(req.user);

  if (!req.isAuthenticated()) {

    //if user is not logged in
    
    req.session.redirectUrl = req.originalUrl; //save the current path
    req.flash("error", "you must be logged in to create listing");
    return res.redirect("/login");
  }
  next();
};

module.exports.saveRedirectUrl = (req, res, next) => {
  if (req.session.redirectUrl) {
    res.locals.redirectUrl = req.session.redirectUrl;
  } else {
    res.locals.redirectUrl = "/listings"; //fallback if no redirect url exists
  }
  next();
};

module.exports.isOwner = async (req, res, next) => {
  let { id } = req.params;
  let listing = await Listing.findById(id).populate("Owner");
  if (!listing.Owner.equals(res.locals.currUser._id)) {
    req.flash("error", "you are not the Owner of this listing");
    return res.redirect(`/listings/${id}`);
  }
  next();
};

//validate Listing

module.exports.validationListing = (req, res, next) => {
  let { error } = listingSchema.validate(req.body);
  if (error) {
    let errMsg = error.details.map((el) => el.message).join(",");
    throw new ExpressError(400, errMsg);
  } else {
    next();
  }
};

//validation reviews

module.exports.validationReview = (req, res, next) => {
  let { error } = reviewSchema.validate(req.body);
  if (error) {
    let errMsg = error.details.map((el) => el.message).join(",");
    throw new ExpressError(400, errMsg);
  } else {
    next();
  }
};

module.exports.isReviewAuthor = async (req, res, next) => {
  let { id, reviewId } = req.params;
  let review = await Review.findById(reviewId);
  if (!review.author.equals(res.locals.currUser._id)) {
    req.flash("error", "you are not the author of this review");
    return res.redirect(`/listings/${id}`);
  }
  next();
};
