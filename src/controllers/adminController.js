import * as vehicleModel from '../models/vehicleModel.js';
import * as categoryModel from '../models/categoryModel.js';
import * as serviceModel from '../models/serviceModel.js';
import * as reviewModel from '../models/reviewModel.js';
import * as contactModel from '../models/contactModel.js';
import * as userModel from '../models/userModel.js';

export const getDashboard = async (req, res, next) => {
  try {
    const [vehicles, categories, serviceRequests, reviews, messages, users] = await Promise.all([
      vehicleModel.getAllVehiclesAdmin(),
      categoryModel.getAllCategories(),
      serviceModel.getAllServiceRequests(),
      reviewModel.getAllReviewsAdmin(),
      contactModel.getAllMessages(),
      req.session.user.role === 'owner' ? userModel.getAllUsers() : Promise.resolve([]),
    ]);

    res.render('admin/dashboard', {
      title: 'Staff Dashboard',
      vehicles,
      categories,
      serviceRequests,
      reviews,
      messages,
      users,
    });
  } catch (err) {
    next(err);
  }
};

export const updateVehicleLimited = async (req, res, next) => {
  try {
    const { price, description, isAvailable } = req.body;
    await vehicleModel.updateVehicleEmployee({
      vehicleId: req.params.id,
      price,
      description,
      isAvailable: isAvailable === 'on',
    });
    req.session.success = 'Vehicle updated.';
    res.redirect('/admin');
  } catch (err) {
    next(err);
  }
};

export const updateServiceRequest = async (req, res, next) => {
  try {
    const { status, employeeNotes } = req.body;
    await serviceModel.updateServiceStatus({
      requestId: req.params.id,
      status,
      employeeNotes,
      changedBy: req.session.user.user_id,
    });
    req.session.success = 'Service request status updated.';
    res.redirect('/admin');
  } catch (err) {
    next(err);
  }
};

export const deleteReview = async (req, res, next) => {
  try {
    await reviewModel.deleteReview(req.params.id);
    req.session.success = 'Review removed.';
    res.redirect('/admin');
  } catch (err) {
    next(err);
  }
};

export const toggleMessage = async (req, res, next) => {
  try {
    await contactModel.toggleMessageResolved(req.params.id);
    req.session.success = 'Message status updated.';
    res.redirect('/admin');
  } catch (err) {
    next(err);
  }
};

export const createVehicle = async (req, res, next) => {
  try {
    await vehicleModel.createVehicle(req.body);
    req.session.success = 'New vehicle added to inventory.';
    res.redirect('/admin');
  } catch (err) {
    next(err);
  }
};

export const deleteVehicle = async (req, res, next) => {
  try {
    await vehicleModel.deleteVehicle(req.params.id);
    req.session.success = 'Vehicle deleted.';
    res.redirect('/admin');
  } catch (err) {
    next(err);
  }
};

export const createCategory = async (req, res, next) => {
  try {
    await categoryModel.createCategory(req.body);
    req.session.success = 'Category added.';
    res.redirect('/admin');
  } catch (err) {
    next(err);
  }
};

export const updateCategory = async (req, res, next) => {
  try {
    await categoryModel.updateCategory({ categoryId: req.params.id, ...req.body });
    req.session.success = 'Category updated.';
    res.redirect('/admin');
  } catch (err) {
    next(err);
  }
};

export const deleteCategory = async (req, res, next) => {
  try {
    await categoryModel.deleteCategory(req.params.id);
    req.session.success = 'Category deleted.';
    res.redirect('/admin');
  } catch (err) {
    next(err);
  }
};

export const changeUserRole = async (req, res, next) => {
  try {
    await userModel.updateUserRole(req.params.id, req.body.role);
    req.session.success = 'User role updated.';
    res.redirect('/admin');
  } catch (err) {
    next(err);
  }
};
