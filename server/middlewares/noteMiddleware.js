const noteMiddleware = (req, res, next) => {
    if (!req.body) {
        return res.status(400).json({ error: "Request body is missing." });
    }

    const { title, content } = req.body;

    if (!title || !content) {
        return res.status(400).json({ error: "Title and content are required fields." });
    }

    next();
};

export default noteMiddleware;
