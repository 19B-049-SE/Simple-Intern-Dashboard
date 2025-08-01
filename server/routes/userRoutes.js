const express = require('express');
const router = express.Router();
const User = require('../models/User');

// Get all users (for leaderboard)
router.get('/', async (req, res) => {
  try {
    const users = await User.find().select('-password');
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// User login
router.post('/login', async (req, res) => {
  const { username, password } = req.body;
  
  try {
    const user = await User.findOne({ username });
    if (!user) return res.status(404).json({ message: 'User not found' });
    
    // Skip password check for dummy auth
    res.json({
      id: user._id,
      name: user.name,
      referralCode: user.referralCode,
      donationsRaised: user.donationsRaised,
      rewards: user.rewards
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// User signup
router.post('/signup', async (req, res) => {
  const { username, password, name } = req.body;
  
  try {
    const existingUser = await User.findOne({ username });
    if (existingUser) return res.status(400).json({ message: 'Username exists' });
    
    const referralCode = `${name.toLowerCase().replace(/\s/g, '')}2025`;
    const newUser = new User({
      username,
      password, // In real app, hash this
      name,
      referralCode,
      donationsRaised: Math.floor(Math.random() * 1000), // Random donation amount
      rewards: ['Welcome Badge']
    });
    
    await newUser.save();
    res.status(201).json({
      id: newUser._id,
      name: newUser.name,
      referralCode: newUser.referralCode,
      donationsRaised: newUser.donationsRaised,
      rewards: newUser.rewards
    });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;