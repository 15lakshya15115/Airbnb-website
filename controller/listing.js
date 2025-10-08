const Listing = require("../models/listing");
const mbxgeocoding = require("@mapbox/mapbox-sdk/services/geocoding");
const maptoken = process.env.MAP_TOKEN;
const geocodingclient = mbxgeocoding({ accessToken: maptoken });

module.exports.index = async (req, res) => {
  let allist = await Listing.find({});
  res.render("index.ejs", { allist });
};

module.exports.new = (req, res) => {
  res.render("new.ejs");
};
module.exports.detail = async (req, res) => {
  let { id } = req.params;
  let list = await Listing.findById(id)
    .populate({ path: "review", populate: { path: "author" } })
    .populate("owner");
  res.render("detail.ejs", { list });
};
module.exports.addlisting = async (req, res, next) => {
  let response = await geocodingclient
    .forwardGeocode({
      query: req.body.listing.location,
      limit: 1,
    })
    .send();
  let url = req.file.path;
  let filename = req.file.filename;
  let newlist = new Listing(req.body.listing);
  newlist.owner = req.user._id;
  newlist.image = { url, filename };
  newlist.geometry = response.body.features[0].geometry;
  let savelist=await newlist.save();
  console.log(savelist);
  
  res.redirect("/listing");
};
module.exports.edit = async (req, res) => {
  let { id } = req.params;
  let list = await Listing.findById(id);
  res.render("edit.ejs", { list });
};

module.exports.update = async (req, res) => {
  let { id } = req.params;
  let listing = await Listing.findByIdAndUpdate(id, { ...req.body.listing });
  if (typeof req.file !== "undefined") {
    let url = req.file.path;
    let filename = req.file.filename;
    listing.image = { url, filename };
    await listing.save();
  }
  res.redirect(`/listing/${id}`);
};
module.exports.delete = async (req, res) => {
  let { id } = req.params;
  await Listing.findByIdAndDelete(id);
  res.redirect("/listing");
};
