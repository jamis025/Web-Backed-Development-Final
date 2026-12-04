import express from 'express';
import { requireRole } from '../middleware/authMiddleware.js';
import * as adminController from '../controllers/adminController.js';

const router = express.Router();

router.use(requireRole('employee', 'owner'));

router.get('/', adminController.getDashboard);
router.post('/vehicles/:id/edit', adminController.updateVehicleLimited);
router.post('/services/:id/status', adminController.updateServiceRequest);
router.post('/reviews/:id/delete', adminController.deleteReview);
router.post('/messages/:id/toggle', adminController.toggleMessage);

router.post('/vehicles/add', requireRole('owner'), adminController.createVehicle);
router.post('/vehicles/:id/delete', requireRole('owner'), adminController.deleteVehicle);
router.post('/categories/add', requireRole('owner'), adminController.createCategory);
router.post('/categories/:id/edit', requireRole('owner'), adminController.updateCategory);
router.post('/categories/:id/delete', requireRole('owner'), adminController.deleteCategory);
router.post('/users/:id/role', requireRole('owner'), adminController.changeUserRole);

export default router;
