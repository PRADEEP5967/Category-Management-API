import { Router } from 'express';
import { CategoryController } from '../controllers/CategoryController';

const router = Router();

// Create category
router.post('/', CategoryController.create);

// Get all categories
router.get('/', CategoryController.getAll);

// Get category by ID or name
router.get('/:identifier', CategoryController.getByIdOrName);

// Update category
router.put('/:id', CategoryController.update);

export default router;
