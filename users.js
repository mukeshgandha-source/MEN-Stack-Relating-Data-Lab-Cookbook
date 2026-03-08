const express = require('express');
const router = express.Router();
const User = require('../models/user.js');

// 1. Community Index - Saare users ki list dikhane ke liye
router.get('/', async (req, res) => {
  try {
    const allUsers = await User.find({});
    res.render('users/index.ejs', { allUsers });
  } catch (error) {
    console.log(error);
    res.redirect('/');
  }
});

// 2. User Show - Kisi dusre user ki pantry dekhne ke liye (Read-only)
router.get('/:userId', async (req, res) => {
  try {
    const foundUser = await User.findById(req.params.userId);
    res.render('users/show.ejs', { foundUser });
  } catch (error) {
    console.log(error);
    res.redirect('/users');
  }
});

module.exports = router;