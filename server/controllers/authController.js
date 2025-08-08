import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const generateToken = (email, username, userId) => {
    return jwt.sign({ email, username, userId }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

export const register = async (req, res) => {
    const { username, email, password } = req.body;
    try {
        const exists = await User.findOne({ email });
        if (exists) return res.status(400).json({ error: 'Email already registered' });

        const user = await User.create({ username, email, password });
        const token = generateToken(user.email, user.username, user._id);
        console.log("User Data Stored in DB")

        res.status(201).json({ userId: user._id, username: user.username, token });
    } catch (err) {
        res.status(500).json({ error: 'Registration failed' });
    }
};

export const login = async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        if (!(await user.comparePassword(password))) {
            return res.status(401).json({ error: 'Invalid Password' });
        }
        const token = generateToken(user.email, user.username, user._id);
        res.json({ userId: user._id, username: user.username, token });
    } catch (err) {
        res.status(500).json({ error: 'Login failed' });
    }
};

// Get profile of the authenticated user
export const getUserProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user.userId).select('-password');
        if (!user) return res.status(404).json({ error: 'User not found' });
        res.json(user);
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch user profile' });
    }
};

// Get a user by email from URL param
export const getUserByEmail = async (req, res) => {
    const { email } = req.params;
    try {
        const user = await User.findOne({ email }).select('-password');
        if (!user) return res.status(404).json({ error: 'User not found' });
        res.json(user);
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch user' });
    }
};

// Get all users
export const getAllUsers = async (req, res) => {
    try {
        const users = await User.find();
        res.json(users);
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch users' });
    }
};

// Search users by partial username
export const searchUsers = async (req, res) => {
    const { query } = req.query;
    try {
        if (!query) return res.json([]);  // Return an array
        const users = await User.find({
            username: { $regex: query, $options: 'i' }
        }).select('username email _id').limit(5);

        res.json(users); // ✅ This must be an array
    } catch (err) {
        res.status(500).json({ error: 'Search failed' });
    }
};
