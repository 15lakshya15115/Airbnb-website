const Review = require("../models/review");
const Listing = require("../models/listing");

module.exports.create = async (req, res) => {
  let listing = await Listing.findById(req.params.id);
  let newrev = new Review(req.body.review);
  newrev.author = req.user._id;
  listing.review.push(newrev);
  await listing.save();
  await newrev.save();
  res.redirect(`/listing/${listing._id}`);
};
module.exports.delete = async (req, res) => {
  let { id, reviewid } = req.params;
  await Listing.findByIdAndUpdate(id, { $pull: { review: reviewid } });
  await Review.findByIdAndDelete(reviewid);
  res.redirect(`/listing/${id}`);
};
