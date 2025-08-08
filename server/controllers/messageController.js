import Message from '../models/Message.js';

// Save a new message
export const sendMessage = async (req, res) => {
    const { sender, receiver, content } = req.body;

    try {
        const message = await Message.create({ sender, receiver, content });
        res.status(201).json(message);
    } catch (error) {
        res.status(500).json({ message: 'Failed to send message', error });
    }
};

// Get messages between two users
export const getMessages = async (req, res) => {
    const { user1, user2 } = req.params;

    try {
        const messages = await Message.find({
            $or: [
                { sender: user1, receiver: user2 },
                { sender: user2, receiver: user1 }
            ]
        }).sort({ createdAt: 1 });

        res.status(200).json(messages);
    } catch (error) {
        res.status(500).json({ message: 'Failed to retrieve messages', error });
    }
};
