import * as vehicleModel from '../models/vehicleModel.js';
import * as categoryModel from '../models/categoryModel.js';
import * as reviewModel from '../models/reviewModel.js';
import * as contactModel from '../models/contactModel.js';

export const getHome = async (req, res, next) => {
  try {
    const [featuredVehicles, categories] = await Promise.all([
      vehicleModel.getFeaturedVehicles(),
      categoryModel.getAllCategories(),
    ]);
    res.render('public/home', { title: 'Home', featuredVehicles, categories });
  } catch (err) {
    next(err);
  }
};

export const getInventory = async (req, res, next) => {
  try {
    const { category, maxPrice, search } = req.query;
    const [vehicles, categories] = await Promise.all([
      vehicleModel.getFilteredVehicles({ categoryId: category, maxPrice, search }),
      categoryModel.getAllCategories(),
    ]);
    res.render('public/inventory', {
      title: 'Inventory',
      vehicles,
      categories,
      filters: { category, maxPrice, search },
    });
  } catch (err) {
    next(err);
  }
};

export const getVehicleDetail = async (req, res, next) => {
  try {
    const vehicle = await vehicleModel.getVehicleById(req.params.id);
    if (!vehicle) {
      const err = new Error('Vehicle not found.');
      err.status = 404;
      return next(err);
    }
    const reviews = await reviewModel.getReviewsByVehicle(req.params.id);
    res.render('public/vehicle-detail', {
      title: `${vehicle.year} ${vehicle.make} ${vehicle.model}`,
      vehicle,
      reviews,
    });
  } catch (err) {
    next(err);
  }
};

export const getContact = (req, res) => {
  res.render('public/contact', { title: 'Contact Us' });
};

export const postContact = async (req, res, next) => {
  try {
    const { senderName, senderEmail, subject, message } = req.body;
    await contactModel.createMessage({ senderName, senderEmail, subject, message });
    req.session.success = 'Message sent! Our team will respond shortly.';
    res.redirect('/contact');
  } catch (err) {
    next(err);
  }
};
