import cardService from '../services/cardService.js';

const cardController = {
  async getCards(req, res) {
    try {
      const cards = await cardService.getAllCards(req.user.id);
      return res.status(200).json({ data: cards });
    } catch (error) {
      const status = error.statusCode || 500;
      return res.status(status).json({
        message: error.message || 'Failed to fetch cards',
      });
    }
  },

  async getCardById(req, res) {
    try {
      const card = await cardService.getCardById(req.params.id, req.user.id);
      return res.status(200).json({ data: card });
    } catch (error) {
      const status = error.statusCode || 500;
      return res.status(status).json({
        message: error.message || 'Failed to fetch card',
      });
    }
  },

  async createCard(req, res) {
    try {
      const created = await cardService.createCard(req.body, req.user.id);
      return res.status(201).json({
        message: 'Card created successfully',
        data: created,
      });
    } catch (error) {
      const status = error.statusCode || 500;
      return res.status(status).json({
        message: error.message || 'Failed to create card',
      });
    }
  },

  async updateCard(req, res) {
    try {
      const updated = await cardService.updateCard(
        req.params.id,
        req.body,
        req.user.id
      );
      return res.status(200).json({
        message: 'Card updated successfully',
        data: updated,
      });
    } catch (error) {
      const status = error.statusCode || 500;
      return res.status(status).json({
        message: error.message || 'Failed to update card',
      });
    }
  },

  async deleteCard(req, res) {
    try {
      const result = await cardService.deleteCard(req.params.id, req.user.id);
      return res.status(200).json(result);
    } catch (error) {
      const status = error.statusCode || 500;
      return res.status(status).json({
        message: error.message || 'Failed to delete card',
      });
    }
  },
};

export default cardController;