const User = require("../models/user");

module.exports.rendersignup = (req, res) => {
  res.render("signup.ejs");
};

module.exports.signup = async (req, res) => {
  try {
    let { username, email, password } = req.body;
    const newuser = new User({ email, username });
    const registeruser = await User.register(newuser, password);
    console.log(registeruser);
    req.login(registeruser, (err) => {
      if (err) {
        return next(err);
      }
      req.flash("success", "Welcome to airbnb");
      res.redirect("/listing");
    });
  } catch (error) {
    req.flash("error", "User already exist");
    res.redirect("/signup");
  }
};
module.exports.renderlogin = (req, res) => {
  res.render("login.ejs");
};

module.exports.login = async (req, res) => {
  req.flash("success", "Welcome");
  let redirectUrl = res.locals.redirectUrl || "/listing";
  res.redirect(redirectUrl);
};
module.exports.logout = (req, res, next) => {
  req.logout((err) => {
    if (err) {
      return next(err);
    }
    req.flash("success", "You are loged out");
    res.redirect("/listing");
  });
};
