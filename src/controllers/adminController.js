import adminService from '../services/adminService.js';

const adminController = {
  async getUsers(req, res) {
    try {
      const users = await adminService.getAllUsers();
      return res.status(200).json({ data: users });
    } catch (error) {
      const status = error.statusCode || 500;
      return res.status(status).json({
        message: error.message || 'Failed to fetch users',
      });
    }
  },
};

export default adminController;
