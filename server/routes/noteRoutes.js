import express from 'express';
import { createNote, deleteNote, getNoteByEmail, getNotes, updateNote } from '../controllers/noteController.js';
import noteMiddleware from '../middlewares/noteMiddleware.js';

const router = express.Router();

// Only apply middleware where body is expected
router.get('/get/:email', getNotes);
router.post('/create/:email', noteMiddleware, createNote);
router.put('/put/:email/:id', noteMiddleware, updateNote);
router.delete('/delete/:email/:id', deleteNote);

router.get('/user/:email', getNoteByEmail);

export default router;
