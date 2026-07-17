const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');

const usersPath = path.join(__dirname, '../data/users.json');

// Helper function to read users
const readUsers = () => {
  try {
    const data = fs.readFileSync(usersPath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
};

// Helper function to write users
const writeUsers = (users) => {
  fs.writeFileSync(usersPath, JSON.stringify(users, null, 2));
};

// Signup route
router.post('/signup', async (req, res) => {
  try {
    const { user_id, password, name } = req.body;

    if (!user_id || !password || !name) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    const users = readUsers();

    // Check if user already exists
    const existingUser = users.find(u => u.user_id === user_id);
    if (existingUser) {
      return res.status(400).json({ error: 'User ID already exists' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create new user
    const newUser = {
      user_id,
      password: hashedPassword,
      name,
      created_at: new Date().toISOString()
    };

    users.push(newUser);
    writeUsers(users);

    res.status(201).json({ message: 'User created successfully', user: { user_id, name } });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Signin route
router.post('/signin', async (req, res) => {
  try {
    const { user_id, password } = req.body;

    if (!user_id || !password) {
      return res.status(400).json({ error: 'User ID and password are required' });
    }

    const users = readUsers();
    const user = users.find(u => u.user_id === user_id);

    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Check password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    res.status(200).json({ 
      message: 'Login successful', 
      user: { user_id: user.user_id, name: user.name } 
    });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
