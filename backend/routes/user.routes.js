import express from 'express';
import {registerUser, loginUser} from '../controllers/user.controller.js';
import { loginValidation, registerValidation } from '../validator/user.validator.js';
const router = express.Router();

router.post('/register', registerValidation, registerUser);
router.post('/login', loginValidation, loginUser);

export default router;