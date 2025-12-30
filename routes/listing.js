const express = require("express");
const router = express.Router();
const Listing = require("../models/listing");
const wrapAsync = require("../utils/wrapAsync");
const ExpressError = require("../utils/ExpressError");
const { isLoggedIn, isOwner, validationListing } = require("../middleware");

const listingController = require("../Controllers/listings");

const multer = require("multer");
const { storage } = require("../cloudConfict");
const upload = multer({ storage });
// const upload = multer({ dest: "uploads/" });

//compact form of "/" path

router
  .route("/")
  .get(wrapAsync(listingController.index))
  .post(
    isLoggedIn,upload.single("image"),
    validationListing,
    wrapAsync(listingController.createListing)
  );

  // .post(upload.single("listing[image]"), (req, res) => {
  //   res.send(req.file);
  // });

//New Route
router.get("/new", isLoggedIn, listingController.renderNewForm);

router
  .route("/:id")
  .get(wrapAsync(listingController.showListing))
  .put(
    isLoggedIn,
    isOwner,
    upload.single("image"),
    validationListing,
    wrapAsync(listingController.updateListing)
  )
  .delete(isLoggedIn, isOwner, wrapAsync(listingController.destroyListing));

//edit route
router.get(
  "/:id/edit",
  isLoggedIn,
  isOwner,
  wrapAsync(listingController.renderEditForm)
);

//Index Route
// router.get("/", wrapAsync(listingController.index));

//Show Routes
// router.get("/:id", wrapAsync(listingController.showListing));

//Create Route
// router.post(
//   "/",
//   validationListing,
//   isLoggedIn,
//   wrapAsync(listingController.createListing)
// );

//update Route
// router.put(
//   "/:id",
//   isLoggedIn,
//   isOwner,
//   validationListing,
//   wrapAsync(listingController.updateListing)
// );

//Delte Route
// router.delete(
//   "/:id",
//   isLoggedIn,
//   isOwner,
//   wrapAsync(listingController.destroyListing)
// );

module.exports = router;
