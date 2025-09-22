const express = require('express');
const authController = require('../controllers/auth.controllers');
const validator = require('../middlewares/register.validator.middelware');


const router = express.Router();

// User Routes
router.post (
    '/user/register',
    validator.registerRules,
    validator.validateRequest,
    authController.registerUser
);
router.post ('/user/login', authController.loginUser);
router.get ('/user/logout', authController.logoutUser);


// Authority Routes
router.post (
    '/authority/register',
    validator.registerRules,
    validator.validateRequest,
    authController.registerAuthority
    );
router.post ('/authority/login', authController.loginAuthority);
router.get ('/authority/logout', authController.logoutAuthority);






module.exports = router;