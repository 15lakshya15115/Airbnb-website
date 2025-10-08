const express = require("express");
const router = express.Router();
const User = require("../models/user");
const wrapasync = require("../utils/wrapasync");
const passport = require("passport");
const { saveRedirectUrl } = require("../middleware.js");
const revirwlist = require("../controller/user.js");

router
  .route("/signup")
  .get(revirwlist.rendersignup)
  .post(wrapasync(revirwlist.signup));

router
  .route("/login")
  .get(revirwlist.renderlogin)
  .post(
    saveRedirectUrl,
    passport.authenticate("local", {
      failureRedirect: "/login",
      failureFlash: true,
    }),
    revirwlist.login
  );

router.get("/logout", revirwlist.logout);

module.exports = router;
