import jwt from 'jsonwebtoken';

const authMiddleware = (req, res, next) => {

    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({ error: 'Email and password are required' });
    }

    next();

    // const authHeader = req.headers.authorization;
    // if (!authHeader?.startsWith('Bearer ')) {
    //     return res.status(401).json({ error: 'Missing token' });
    // }

    // const token = authHeader.split(' ')[1];

    // try {
    //     const decoded = jwt.verify(token, process.env.JWT_SECRET);
    //     req.userId = decoded.userId;
    //     next();
    // } catch {
    //     res.status(403).json({ error: 'Invalid token' });
    // }
};

export default authMiddleware;
