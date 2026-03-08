const express = require('express');
const router = express.Router();
const User = require('../models/user.js');

// --- 1. INDEX ROUTE (AAU, I need a dedicated page to view all items) ---
router.get('/', async (req, res) => {
  try {
    const currentUser = await User.findById(req.session.user._id);
    res.render('foods/index.ejs', {
      pantry: currentUser.pantry,
    });
  } catch (error) {
    console.log(error);
    res.redirect('/');
  }
});

// --- 2. NEW ROUTE (AAU, I want to click an ‘Add New Item’ link) ---
router.get('/new', (req, res) => {
  res.render('foods/new.ejs');
});

// --- 3. CREATE ROUTE (AAU, submit form and receive confirmation) ---
router.post('/', async (req, res) => {
  try {
    const currentUser = await User.findById(req.session.user._id);
    currentUser.pantry.push(req.body); // foodSchema embed ho raha hai
    await currentUser.save();
    res.redirect(`/users/${currentUser._id}/foods`);
  } catch (error) {
    console.log(error);
    res.redirect('/');
  }
});

// --- 4. SHOW ROUTE (Specific item ki details dekhne ke liye) ---
router.get('/:foodId', async (req, res) => {
  try {
    const currentUser = await User.findById(req.session.user._id);
    const food = currentUser.pantry.id(req.params.foodId);
    res.render('foods/show.ejs', { food: food });
  } catch (error) {
    console.log(error);
    res.redirect('/');
  }
});

// --- 5. EDIT ROUTE (AAU, I need the ability to edit items) ---
router.get('/:foodId/edit', async (req, res) => {
  try {
    const currentUser = await User.findById(req.session.user._id);
    const food = currentUser.pantry.id(req.params.foodId);
    res.render('foods/edit.ejs', { food: food });
  } catch (error) {
    console.log(error);
    res.redirect('/');
  }
});

// --- 6. UPDATE ROUTE (Database mein changes save karne ke liye) ---
router.put('/:foodId', async (req, res) => {
  try {
    const currentUser = await User.findById(req.session.user._id);
    const food = currentUser.pantry.id(req.params.foodId);
    food.set(req.body); // .set() method sub-document update ke liye
    await currentUser.save();
    res.redirect(`/users/${currentUser._id}/foods`);
  } catch (error) {
    console.log(error);
    res.redirect('/');
  }
});

// --- 7. DELETE ROUTE (AAU, I need the ability to delete items) ---
router.delete('/:foodId', async (req, res) => {
  try {
    const currentUser = await User.findById(req.session.user._id);
    currentUser.pantry.id(req.params.foodId).deleteOne(); // .deleteOne() sub-document ke liye
    await currentUser.save();
    res.redirect(`/users/${currentUser._id}/foods`);
  } catch (error) {
    console.log(error);
    res.redirect('/');
  }
});

module.exports = router;