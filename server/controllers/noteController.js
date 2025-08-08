import Note from '../models/Note.js';
import User from '../models/User.js';

// GET all notes for a user by email
export const getNotes = async (req, res) => {
    try {
        const { email } = req.params;

        if (!email) {
            return res.status(400).json({ error: "Email is required" });
        }

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({ error: "User not found" });
        }

        const notes = await Note.find({ user: email });
        res.status(200).json(notes);
    } catch (error) {
        console.error("Error fetching notes:", error);
        res.status(500).json({ error: 'Internal Server Error: Cannot fetch notes' });
    }
};

// CREATE a new note for a user by email
export const createNote = async (req, res) => {
    try {
        const { email } = req.params;
        const { title, content } = req.body;

        if (!email || !title || !content) {
            return res.status(400).json({ error: "Email, title, and content are required" });
        }

        // const user = await User.findOne({ email });
        // if (!user) {
        //     return res.status(404).json({ error: "User not found" });
        // }

        const note = new Note({ title, content, user: email });
        await note.save();

        res.status(201).json(note);
    } catch (error) {
        console.error("Error creating note:", error);
        res.status(500).json({ error: "Internal Server Error: Could not create note" });
    }
};

// DELETE a note by ID and email
export const deleteNote = async (req, res) => {
    try {
        const { email, id } = req.params;

        if (!email || !id) {
            return res.status(400).json({ error: "Email and note ID are required" });
        }

        const note = await Note.findOneAndDelete({ _id: id, user: email });

        if (!note) {
            return res.status(404).json({ error: "Note not found or not authorized to delete" });
        }

        res.status(200).json({ message: 'Note deleted successfully' });
    } catch (error) {
        console.error("Error deleting note:", error);
        res.status(500).json({ error: 'Internal Server Error: Delete failed' });
    }
};

// UPDATE a note by ID and email
export const updateNote = async (req, res) => {
    try {
        const { email, id } = req.params;
        const { title, content } = req.body;

        if (!email || !id || !title || !content) {
            return res.status(400).json({ error: "Email, note ID, title, and content are required" });
        }

        const note = await Note.findOneAndUpdate(
            { _id: id, user: email },
            { title, content },
            { new: true }
        );

        if (!note) {
            return res.status(404).json({ error: 'Note not found or not authorized to update' });
        }

        res.status(200).json(note);
    } catch (error) {
        console.error("Error updating note:", error);
        res.status(500).json({ error: 'Internal Server Error: Update failed' });
    }
};


// Get the Note by email
export const getNoteByEmail = async (req, res) => {
    const { email } = req.params;  
    try {
        const user = await User.findOne({ email });
        if (!user) return res.status(404).json({ error: 'User not found' });

        const notes = await Note.find({ user: email });
        res.status(200).json(notes);
    } catch (error) {
        console.error("Error fetching notes:", error);
        res.status(500).json({ error: 'Internal Server Error: Cannot fetch notes' });
    }
};