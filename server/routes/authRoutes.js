import express from 'express';
import { getAllUsers, getUserByEmail, login, register, searchUsers } from '../controllers/authController.js';
import authMiddleware from '../middlewares/authMiddleware.js';

const router = express.Router();

router.post('/register', authMiddleware, register);
router.post('/login', authMiddleware, login);
router.get('/all/', getAllUsers);
router.get('/user/:email', getUserByEmail);
router.get('/search', searchUsers);

export default router;
