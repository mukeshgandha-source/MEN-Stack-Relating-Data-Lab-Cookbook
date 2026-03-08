const mongoose = require('mongoose');

// 1. Food Schema define karo (Embedded Schema)
const foodSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
});

// 2. User Schema mein pantry array add karo
const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
  },
  password: {
    type: String,
    required: true,
  },
  // 'pantry' ek array hai jo foodSchema use karega
  pantry: [foodSchema], 
});

const User = mongoose.model('User', userSchema);

module.exports = User;