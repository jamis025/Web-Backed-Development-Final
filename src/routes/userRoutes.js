import express from 'express';
import { isAuthenticated } from '../middleware/authMiddleware.js';
import * as userController from '../controllers/userController.js';
import { reviewRules, serviceRules, handleValidationErrors } from '../middleware/validationMiddleware.js';

const router = express.Router();

router.use(isAuthenticated);

router.get('/', userController.getDashboard);
router.post('/services', serviceRules, handleValidationErrors('/account'), userController.postServiceRequest);
router.post('/reviews', reviewRules, handleValidationErrors('/inventory'), userController.postReview);
router.post('/reviews/:id/edit', reviewRules, handleValidationErrors('/inventory'), userController.editReview);
router.post('/reviews/:id/delete', userController.deleteOwnReview);

export default router;
