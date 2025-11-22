import express from 'express';
import {
  getAllDishes,
  getDishById,
  togglePublishStatus,
  createDish,
  updateDish,
  deleteDish,
} from '../controllers/dishController.js';

const router = express.Router();

// GET all dishes
router.get('/', getAllDishes);

// GET single dish by ID
router.get('/:id', getDishById);

// POST create new dish
router.post('/', createDish);

// PATCH toggle publish status
router.patch('/:id/toggle', togglePublishStatus);

// PUT update dish
router.put('/:id', updateDish);

// DELETE dish
router.delete('/:id', deleteDish);

export default router;