import { Router } from 'express';
import {
  getLoginPage,
  postLogin,
  getRegisterPage,
  postRegister,
  postLogout
} from '../controllers/authController.js';
import { validateRegistration, validateLogin } from '../middleware/validationMiddleware.js';
import { isGuest, isAuthenticated } from '../middleware/authMiddleware.js';

const router = Router();

router.get('/register', isGuest, getRegisterPage);
router.post('/register', isGuest, validateRegistration, postRegister);

router.get('/login', isGuest, getLoginPage);
router.post('/login', isGuest, validateLogin, postLogin);

router.post('/logout', isAuthenticated, postLogout);

export default router;
