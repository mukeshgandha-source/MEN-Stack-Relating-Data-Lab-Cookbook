const express = require('express');
const router = express.Router();
const User = require('../models/user.js');
const bcrypt = require('bcrypt');

// --- 1. SIGN UP ROUTES ---

// Page dikhane ke liye
router.get('/sign-up', (req, res) => {
  res.render('auth/sign-up.ejs');
});

// Account banane ke liye
router.post('/sign-up', async (req, res) => {
  try {
    const userInDatabase = await User.findOne({ username: req.body.username });
    if (userInDatabase) {
      return res.send('Username already taken.');
    }

    // Password ko secure karo
    req.body.password = bcrypt.hashSync(req.body.password, 10);
    
    // User create karo
    const user = await User.create(req.body);
    
    // Login session set karo
    req.session.user = {
      username: user.username,
      _id: user._id,
    };

    res.redirect('/');
  } catch (error) {
    console.log(error);
    res.redirect('/');
  }
});

// --- 2. SIGN IN ROUTES ---

// Login page dikhane ke liye
router.get('/sign-in', (req, res) => {
  res.render('auth/sign-in.ejs');
});

// Login check karne ke liye
router.post('/sign-in', async (req, res) => {
  try {
    const userInDatabase = await User.findOne({ username: req.body.username });
    if (!userInDatabase) {
      return res.send('Login failed. Please try again.');
    }

    const validPassword = bcrypt.compareSync(req.body.password, userInDatabase.password);
    if (!validPassword) {
      return res.send('Login failed. Please try again.');
    }

    req.session.user = {
      username: userInDatabase.username,
      _id: userInDatabase._id,
    };

    res.redirect('/');
  } catch (error) {
    console.log(error);
    res.redirect('/');
  }
});

// --- 3. SIGN OUT ---
router.get('/sign-out', (req, res) => {
  req.session.destroy();
  res.redirect('/');
});

module.exports = router;