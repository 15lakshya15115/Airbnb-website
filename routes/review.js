const express = require("express");
const router = express.Router({ mergeParams: true });
const Review = require("../models/review");
const Listing = require("../models/listing");
const wrapasync = require("../utils/wrapasync");
const Expresserror = require("../utils/express");
const { islogedin, isreview } = require("../middleware");
const reviewlist = require("../controller/reviews");

router.post("/", islogedin, wrapasync(reviewlist.create));
router.delete("/:reviewid", islogedin, isreview, wrapasync(reviewlist.delete));
module.exports = router;
