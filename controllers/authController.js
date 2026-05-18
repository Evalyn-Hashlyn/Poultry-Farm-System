const User = require('../models/User');
const jwt2 = require('jsonwebtoken');
const bcrypt2 = require('bcryptjs');

exports.register = async (req, res) => {
    try {
        const { username, password, role } = req.body;
        if(role === 'admin'){ 
            return res.status(400).json({ message: 'Admin creation restricted' });}

        const exists = await User.findOne({ username });
        if (exists) return res.status(400).json({ message: 'User exists' });

        const user = new User({ username, password, role });
        await user.save();

        res.json({ message: 'User created' });
    } catch (err) {
        res.status(500).json(err);
    }
};

exports.login = async (req, res) => {
    try {
        const { username, password } = req.body;
        const user = await User.findOne({ username });
        if (!user) return res.status(400).json({ message: 'User not found' });

        const valid = await bcrypt2.compare(password, user.password);
        if (!valid) return res.status(400).json({ message: 'Invalid password' });

        const token = jwt2.sign(
            { id: user._id, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: '1d' }
        );

        res.json({ token });
    } catch (err) {
        res.status(500).json(err);
    }
};


