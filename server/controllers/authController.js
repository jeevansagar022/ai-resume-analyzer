const authService = require('../services/authService');
const AppError = require('../utils/AppError');

// @desc    Register user
// @route   POST /api/auth/register
// @access  Public
const register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      throw new AppError('Please provide all required fields', 400);
    }

    const userData = await authService.registerUser({ name, email, password });

    res.status(201).json({
      success: true,
      data: {
        token: userData.token,
        user: {
          id: userData._id,
          name: userData.name,
          email: userData.email,
          role: userData.role,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      throw new AppError('Please provide an email and password', 400);
    }

    const userData = await authService.loginUser(email, password);

    res.status(200).json({
      success: true,
      data: {
        token: userData.token,
        user: {
          id: userData._id,
          name: userData.name,
          email: userData.email,
          role: userData.role,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get current logged in user
// @route   GET /api/auth/me
// @access  Private
const getMe = async (req, res, next) => {
  try {
    const user = await authService.getUserProfile(req.user.id);
    
    res.status(200).json({
      success: true,
      data: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  register,
  login,
  getMe,
};
