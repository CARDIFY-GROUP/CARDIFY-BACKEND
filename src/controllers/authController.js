import authService from '../services/authService.js';

const authController = {
  async register(req, res) {
    try {
      const { user, accessToken } = await authService.register(req.body);
      return res.status(201).json({
        message: 'User registered successfully',
        data: user,
        accessToken,
      });
    } catch (error) {
      const status = error.statusCode || 500;
      return res.status(status).json({
        message: error.message || 'Registration failed',
      });
    }
  },

  async login(req, res) {
    try {
      const { user, accessToken } = await authService.login(req.body);
      return res.status(200).json({
        message: 'Login successful',
        data: user,
        accessToken,
      });
    } catch (error) {
      const status = error.statusCode || 500;
      return res.status(status).json({
        message: error.message || 'Login failed',
      });
    }
  },

  async logout(req, res) {
    try {
      const result = await authService.logout();
      return res.status(200).json(result);
    } catch (error) {
      const status = error.statusCode || 500;
      return res.status(status).json({
        message: error.message || 'Logout failed',
      });
    }
  },
};

export default authController;