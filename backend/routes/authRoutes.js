const express = require('express');
const router = express.Router();
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const SECRET = "mysecretkey";

router.post('/register', async (req, res) => {
    const { username, email, password } = req.body;

    // FIX 1: added salt rounds (10)
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
        username,
        email,
        password: hashedPassword
    });

    // FIX 2: save newUser instead of user
    await newUser.save();

    res.json({ message: "User Registered" });
});

router.post('/login', async (req, res) => {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
        return res.status(400).json({ message: "Please Register" });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
        return res.json({ message: "Invalid Password" });
    }

    const token = jwt.sign(
        { id: user._id },
        SECRET,
        { expiresIn: '1h' }
    );

    res.json({ token });
});

module.exports = router;