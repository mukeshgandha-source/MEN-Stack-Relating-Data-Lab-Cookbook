const isSignedIn = (req, res, next) => {
  if (req.session.user) return next(); // Agar login hai toh jaane do
  res.redirect('/auth/sign-in'); // Nahi toh login page bhejo
};
module.exports = isSignedIn;