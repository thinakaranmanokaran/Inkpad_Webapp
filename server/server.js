import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import noteRoutes from './routes/noteRoutes.js';
import messageRoutes from './routes/messageRoutes.js';
import http from 'http';
import { Server } from 'socket.io';
import Message from './models/Message.js'; // adjust if needed

dotenv.config();
const app = express();
const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: "http://localhost:5173", // your frontend dev server
        methods: ["GET", "POST"],
        credentials: true
    }
});

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/notes', noteRoutes);
app.use('/api/messages', messageRoutes);

// Connect DB and start server
connectDB().then(() => {
    const PORT = process.env.PORT || 5000;
    server.listen(PORT, () => console.log(`🚀 Server running at http://localhost:${PORT}`));
});

// SOCKET.IO logic
io.on("connection", (socket) => {
    console.log(`🟢 User connected: ${socket.id}`);

    socket.on("join", (userId) => {
        socket.join(userId);
        console.log(`User ${userId} joined their room`);
    });

    socket.on("typing", ({ sender, receiver }) => {
        if (receiver) {
            io.to(receiver).emit("typing", { sender });
        }
    });

    socket.on("stopTyping", ({ sender, receiver }) => {
        if (receiver) {
            io.to(receiver).emit("stopTyping", { sender });
        }
    });

    socket.on("receiveMessage", (msg) => {
        setMessages(prev => {
            // Avoid duplicates by checking timestamp + content + sender
            const alreadyExists = prev.some(m =>
                m.sender === msg.sender &&
                m.receiver === msg.receiver &&
                m.content === msg.content &&
                Math.abs(new Date(m.createdAt) - new Date(msg.createdAt)) < 1000
            );
            return alreadyExists ? prev : [...prev, msg];
        });
        scrollToBottom();
    });


    socket.on("sendMessage", async (data) => {
        try {
            const { sender, receiver, content } = data;

            // Save to DB
            const newMessage = await Message.create({ sender, receiver, content });

            // Send only to sender and receiver rooms
            io.to(sender).to(receiver).emit("receiveMessage", newMessage);
        } catch (error) {
            console.error("Error saving and emitting message:", error);
        }
    });

    socket.on("disconnect", () => {
        console.log(`🔴 User disconnected: ${socket.id}`);
    });
});
