import cardModel from '../models/cardModel.js';

const normalizeCardPayload = (payload = {}) => ({
  ...payload,
  template: payload.template ?? payload.tamplate ?? payload.title ?? null,
  fullname: payload.fullname ?? payload.full_name,
  job: payload.job ?? payload.job_title ?? null,
  phone_number:
    payload.phone_number ?? payload['phone number'] ?? payload.phone ?? null,
  short_description:
    payload.short_description ?? payload['short description'] ?? null,
  social_media_link:
    payload.social_media_link ?? payload['social media link'] ?? null,
  qr_code: payload.qr_code ?? payload['QR code'] ?? null,
});

const cardService = {
  async getAllCards(userId) {
    return cardModel.findAll(userId);
  },

  async getCardById(id, userId) {
    if (!id) {
      const error = new Error('Card ID is required');
      error.statusCode = 400;
      throw error;
    }

    const card = await cardModel.findById(id, userId);
    if (!card) {
      const error = new Error('Card not found');
      error.statusCode = 404;
      throw error;
    }

    return card;
  },

  async createCard(payload, userId) {
    const normalizedPayload = normalizeCardPayload(payload);
    const { fullname } = normalizedPayload;

    if (!fullname || !fullname.trim()) {
      const error = new Error('fullname is required');
      error.statusCode = 400;
      throw error;
    }

    return cardModel.create({
      ...normalizedPayload,
      user_id: userId,
      fullname: fullname.trim(),
    });
  },

  async updateCard(id, payload, userId) {
    if (!id) {
      const error = new Error('Card ID is required');
      error.statusCode = 400;
      throw error;
    }

    const normalizedPayload = normalizeCardPayload(payload);
    const { fullname } = normalizedPayload;

    if (!fullname || !fullname.trim()) {
      const error = new Error('fullname is required');
      error.statusCode = 400;
      throw error;
    }

    const updated = await cardModel.update(id, {
      ...normalizedPayload,
      user_id: userId,
      fullname: fullname.trim(),
    });

    if (!updated) {
      const error = new Error('Card not found');
      error.statusCode = 404;
      throw error;
    }

    return updated;
  },

  async deleteCard(id, userId) {
    if (!id) {
      const error = new Error('Card ID is required');
      error.statusCode = 400;
      throw error;
    }

    const deleted = await cardModel.remove(id, userId);
    if (!deleted) {
      const error = new Error('Card not found');
      error.statusCode = 404;
      throw error;
    }

    return { message: 'Card deleted successfully' };
  },
};

export default cardService;