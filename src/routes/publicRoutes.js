import express from 'express';
import * as publicController from '../controllers/publicController.js';
import { contactRules, handleValidationErrors } from '../middleware/validationMiddleware.js';

const router = express.Router();

router.get('/', publicController.getHome);
router.get('/inventory', publicController.getInventory);
router.get('/vehicles/:id', publicController.getVehicleDetail);
router.get('/contact', publicController.getContact);
router.post('/contact', contactRules, handleValidationErrors('/contact'), publicController.postContact);

export default router;
