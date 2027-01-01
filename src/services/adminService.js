import adminModel from '../models/adminModel.js';

const adminService = {
  async getAllUsers() {
    return adminModel.findAllUsers();
  },
};

export default adminService;
