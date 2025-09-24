const express = require('express');
const auth = require('../middleware/authmiddlewear');
const {
    signup,
    login,
    getMe,
    forgotPassword,
    resetPassword,
    verifyResetToken
} = require('../controllers/authcontroller');

const router = express.Router();

// Signup API
router.post('/signup', signup);

// Login API
router.post('/login', login);

// Get User Details API
router.get('/me', auth, getMe);

// Forgot Password API
router.post('/forgot-password', forgotPassword);

// Reset Password API
router.post('/reset-password', resetPassword);

// Verify Reset Token API
router.get('/verify-reset-token/:token', verifyResetToken);

module.exports = router;