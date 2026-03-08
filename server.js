const dotenv = require('dotenv');
dotenv.config();
const express = require('express');
const app = express();
const mongoose = require('mongoose');
const methodOverride = require('method-override');
const morgan = require('morgan');
const session = require('express-session');

// --- 1. MIDDLEWARE & CONTROLLER IMPORTS ---
const isSignedIn = require('./middleware/is-signed-in.js');
const passUserToView = require('./middleware/pass-user-to-view.js');
const authController = require('./controllers/auth.js');
const foodsController = require('./controllers/foods.js');
const usersController = require('./controllers/users.js');

const port = process.env.PORT ? process.env.PORT : '3000';

mongoose.connect(process.env.MONGODB_URI);

mongoose.connection.on('connected', () => {
  console.log(`Connected to MongoDB ${mongoose.connection.name}.`);
});

// --- 2. STANDARD MIDDLEWARE ---
app.use(express.urlencoded({ extended: false }));
app.use(methodOverride('_method'));
app.use(morgan('dev'));

// Session hamesha custom middleware se upar hona chahiye
app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: true,
  })
);

// --- 3. CUSTOM MIDDLEWARE ---
app.use(passUserToView); // Ye line ab user variable ko sabhi routes ke liye set karegi

// --- 4. PUBLIC ROUTES ---
app.get('/', (req, res) => {
  res.render('index.ejs');
});

app.use('/auth', authController);

// Community route: Isse isSignedIn se upar rakho taaki log bina login ke bhi dekh sakein
app.use('/users', usersController);

// --- 5. PROTECTED ROUTES ---
app.use(isSignedIn); // Iske niche wale routes ke liye login zaroori hai
app.use('/users/:userId/foods', foodsController);

app.listen(port, () => {
  console.log(`The express app is ready on port ${port}!`);
});