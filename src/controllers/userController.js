import * as reviewModel from '../models/reviewModel.js';
import * as serviceModel from '../models/serviceModel.js';

export const getDashboard = async (req, res, next) => {
  try {
    const serviceRequests = await serviceModel.getUserServiceRequests(req.session.user.user_id);
    res.render('user/dashboard', { title: 'My Account', serviceRequests });
  } catch (err) {
    next(err);
  }
};

export const postServiceRequest = async (req, res, next) => {
  try {
    const { vehicleInfo, serviceType, customerNotes } = req.body;
    await serviceModel.createServiceRequest({
      userId: req.session.user.user_id,
      vehicleInfo,
      serviceType,
      customerNotes,
    });
    req.session.success = 'Service request submitted.';
    res.redirect('/account');
  } catch (err) {
    next(err);
  }
};

export const postReview = async (req, res, next) => {
  try {
    const { vehicleId, rating, comment } = req.body;
    await reviewModel.createReview({
      vehicleId,
      userId: req.session.user.user_id,
      rating,
      comment,
    });
    req.session.success = 'Review added!';
    res.redirect(`/vehicles/${vehicleId}`);
  } catch (err) {
    next(err);
  }
};

export const editReview = async (req, res, next) => {
  try {
    const { vehicleId, rating, comment } = req.body;
    await reviewModel.updateReview({
      reviewId: req.params.id,
      userId: req.session.user.user_id,
      rating,
      comment,
    });
    req.session.success = 'Review updated.';
    res.redirect(`/vehicles/${vehicleId}`);
  } catch (err) {
    next(err);
  }
};

export const deleteOwnReview = async (req, res, next) => {
  try {
    await reviewModel.deleteReview(req.params.id, req.session.user.user_id);
    req.session.success = 'Review deleted.';
    res.redirect(`/vehicles/${req.body.vehicleId}`);
  } catch (err) {
    next(err);
  }
};
