const express = require("express");
const router = express.Router();
const Listing = require("../models/listing");
const wrapasync = require("../utils/wrapasync");
const Expresserror = require("../utils/express");
const { islogedin, isowner } = require("../middleware");
const listingfunction = require("../controller/listing");
const multer = require("multer");
const { storage } = require("../cloudconfig");
const upload = multer({ storage });

router
  .route("/")
  .get(wrapasync(listingfunction.index))
  .post(upload.single("listing[image]"), wrapasync(listingfunction.addlisting));

router.get("/new", islogedin, listingfunction.new);

router
  .route("/:id")
  .get(wrapasync(listingfunction.detail))
  .put(
    islogedin,
    isowner,
    upload.single("listing[image]"),
    wrapasync(listingfunction.update)
  )
  .delete(islogedin, isowner, wrapasync(listingfunction.delete));

router.get("/:id/edit", islogedin, isowner, wrapasync(listingfunction.edit));

module.exports = router;
