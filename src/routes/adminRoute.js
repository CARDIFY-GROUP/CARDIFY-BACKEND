import express from 'express';
import adminController from '../controllers/adminController.js';
import authMiddleware, {
  isAdmin,
} from '../middleware/authMiddleware.js';

const router = express.Router();

router.get(
  '/users',
  authMiddleware,
  isAdmin,
  (req, res) => adminController.getUsers(req, res)
);

export default router;
