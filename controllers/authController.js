const User = require('../models/User');
const jwt = require('jsonwebtoken');

const generateToken = (user) => {
    return jwt.sign({ id: user._id, role: user.role }, 'your_jwt_secret', { expiresIn: '1h' });
};

exports.register = async (req, res) => {
    try {
        const { username, email, password, role } = req.body;
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: 'User Already Exists' });
        }
        const user = new User({ username, email, password, role });
        await user.save();
        // const token = generateToken(user);
        // res.status(201).json({ token });
        res.status(201).json({ user });
    } catch (err) {
        next(err);
    }
};

exports.login = async (req, res, next) => { 
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: 'Invalid Credentials' });
        }
        const isMatch = await user.comparePassword(password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Invalid Credentials' });
        }
        const token = generateToken(user);
        res.status(200).json({ token });
        res.status(200).json({ user, token });
    } catch (err) {
        next(err);
    }
};