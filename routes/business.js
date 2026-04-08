import express from 'express'
import * as BusinessController from '../controllers/businessController.js';
import { ensureAuthenticated } from '../utils/fetchReviews.js';

const router = express.Router();

router.post('/create', ensureAuthenticated, BusinessController.create)

router.get('/get/:id', BusinessController.getReviews)

export default router