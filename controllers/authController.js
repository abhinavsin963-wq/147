const jwt = require('jsonwebtoken');

exports.login = (req, res) => {
    const { username, password } = req.body;

    const ADMIN_USERNAME = process.env.ADMIN_USERNAME || 'admin123';
    const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin963';

    if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
        const token = jwt.sign(
            { username: username },
            process.env.JWT_SECRET || 'abhinav_secret_key_123',
            { expiresIn: '1h' }
        );
        res.status(200).json({
            token: token,
            expiresIn: 3600,
            username: username
        });
    } else {
        res.status(401).json({
            message: 'Invalid credentials'
        });
    }
};
