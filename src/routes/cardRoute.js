import express from 'express';
import cardController from '../controllers/cardController.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(authMiddleware);

router.get('/cards', (req, res) => cardController.getCards(req, res));
router.get('/cards/:id', (req, res) => cardController.getCardById(req, res));
router.post('/cards', (req, res) => cardController.createCard(req, res));
router.put('/cards/:id', (req, res) => cardController.updateCard(req, res));
router.delete('/cards/:id', (req, res) => cardController.deleteCard(req, res));

export default router;